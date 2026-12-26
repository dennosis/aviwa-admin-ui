import { useSelectProperties } from "@/shared/ui/components/inputs/Select/properties";
import { getTailwindSelectClassNames } from "@/shared/ui/components/inputs/Select/select-styles";
import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import { wrapArray } from "@/shared/ui/utils/array";
import { useMemo, useState } from "react";
import type { Primitive } from "react-hook-form";
import ReactSelect, { type GroupBase } from "react-select";

export type TrackBy<TItem> = (item: TItem) => Primitive;

export interface OptionListProps<TItem> {
  items: TItem[];
  trackBy: TrackBy<TItem>;
  getOptionLabel?: (item: TItem) => string;
  children?: (item: TItem) => string;
  orderBy?: (item: TItem) => string | number;
  selectedOnListTop?: boolean;
}

export interface SelectOption<TItem> {
  value: TItem;
}

function isObjectValue<TItem>(
  valueOrId: TItem | Primitive,
): valueOrId is TItem {
  return typeof valueOrId === "object" && valueOrId !== null;
}

function resolveSelectedItems<TItem>(
  items: TItem[],
  rawValue: unknown,
  trackBy: TrackBy<TItem>,
): TItem[] {
  const valueOrIds = wrapArray<TItem | Primitive>(
    rawValue as TItem | Primitive | (TItem | Primitive)[] | undefined,
  ).filter(
    (entry): entry is TItem | Primitive =>
      entry !== undefined && entry !== null,
  );

  const itemsByKey = new Map<Primitive, TItem>();
  for (const item of items) {
    itemsByKey.set(trackBy(item), item);
  }

  const resolved: TItem[] = [];
  for (const entry of valueOrIds) {
    if (isObjectValue(entry)) {
      const key = trackBy(entry);
      resolved.push(itemsByKey.get(key) ?? entry);
    } else {
      const matched = itemsByKey.get(entry);
      if (matched !== undefined) {
        resolved.push(matched);
      }
    }
  }

  return resolved;
}

function compareByKey<TItem>(
  a: TItem,
  b: TItem,
  getOrder: (item: TItem) => string | number,
): number {
  const orderA = getOrder(a);
  const orderB = getOrder(b);

  if (typeof orderA === "number" && typeof orderB === "number") {
    return orderA - orderB;
  }

  return String(orderA).localeCompare(String(orderB), undefined, {
    sensitivity: "base",
  });
}

export function OptionList<TItem>({
  items,
  trackBy,
  getOptionLabel,
  children,
  orderBy,
  selectedOnListTop = true,
}: OptionListProps<TItem>) {
  const selectProperties = useSelectProperties();
  const [focused, setFocused] = useState(false);

  const stableTrackBy = useStableCallback(trackBy);
  const resolveLabel =
    getOptionLabel ?? children ?? ((item: TItem) => String(item));
  const stableGetLabel = useStableCallback(resolveLabel);
  const stableGetOrder = useStableCallback(orderBy ?? stableGetLabel);

  const isMulti = Boolean(selectProperties.isMulti);

  const { visibleOptions, selectedOptions } = useMemo(() => {
    const selectedItems = resolveSelectedItems(
      items,
      selectProperties.value,
      stableTrackBy,
    );

    const sortedSelected = [...selectedItems].sort((a, b) =>
      compareByKey(a, b, stableGetOrder),
    );
    const sortedAll = [...items].sort((a, b) =>
      compareByKey(a, b, stableGetOrder),
    );

    const selectedKeys = new Set(
      sortedSelected.map((item) => stableTrackBy(item)),
    );

    const combinedItems = selectedOnListTop
      ? [
          ...sortedSelected,
          ...sortedAll.filter((item) => !selectedKeys.has(stableTrackBy(item))),
        ]
      : sortedAll;

    return {
      visibleOptions: combinedItems.map((value) => ({ value })),
      selectedOptions: sortedSelected.map((value) => ({ value })),
    };
  }, [
    items,
    selectProperties.value,
    selectedOnListTop,
    stableGetOrder,
    stableTrackBy,
  ]);

  const handleFocus = useStableCallback(
    (event: React.FocusEvent<HTMLInputElement>) => {
      setFocused(true);
      selectProperties.onFocus?.(event);
    },
  );

  const handleBlur = useStableCallback(
    (event: React.FocusEvent<HTMLInputElement>) => {
      setFocused(false);
      selectProperties.onBlur?.(event);
    },
  );

  const selectClassNames = useMemo(
    () =>
      getTailwindSelectClassNames<
        SelectOption<TItem>,
        boolean,
        GroupBase<SelectOption<TItem>>
      >(isMulti),
    [isMulti],
  );

  return (
    <ReactSelect<SelectOption<TItem>, boolean, GroupBase<SelectOption<TItem>>>
      {...(selectProperties as Record<string, unknown>)}
      unstyled
      classNames={selectClassNames}
      // O z-index: 1 do react-select prevalece sobre as classes do Tailwind,
      // o que deixaria o menu atrás dos modais.
      styles={{ menuPortal: (base) => ({ ...base, zIndex: 10000 }) }}
      isSearchable={selectProperties.isSearchable ?? false}
      menuPortalTarget={
        selectProperties.menuPortalTarget ??
        (typeof document !== "undefined" ? document.body : undefined)
      }
      menuPlacement={selectProperties.menuPlacement ?? "auto"}
      placeholder={selectProperties.placeholder ?? "Selecionar"}
      loadingMessage={
        selectProperties.loadingMessage ?? (() => "Carregando...")
      }
      noOptionsMessage={
        selectProperties.noOptionsMessage ?? (() => "Nenhuma opção encontrada")
      }
      openMenuOnFocus={selectProperties.openMenuOnFocus ?? true}
      openMenuOnClick={selectProperties.openMenuOnClick ?? true}
      tabSelectsValue={selectProperties.tabSelectsValue ?? true}
      isLoading={focused && Boolean(selectProperties.isLoading)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      options={visibleOptions}
      value={isMulti ? selectedOptions : (selectedOptions[0] ?? null)}
      getOptionLabel={(option) => stableGetLabel(option.value)}
      getOptionValue={(option) => String(stableTrackBy(option.value))}
    />
  );
}
