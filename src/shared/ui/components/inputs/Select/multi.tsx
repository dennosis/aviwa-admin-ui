import type { SelectOption } from "@/shared/ui/components/inputs/Select/option-list";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";
import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import { Check, X } from "lucide-react";
import { type PropsWithChildren, useState } from "react";
import type { Primitive } from "react-hook-form";
import {
  type MenuListProps,
  type MultiValueProps,
  type OptionProps,
  components,
} from "react-select";

const VISIBLE_MULTI_VALUES = 2;

interface MultiSelectProps<TItem> {
  value: (TItem | Primitive)[];
  disabled?: boolean;
  onChange: (value: TItem[]) => void;
}

export function MultiSelect<TItem>({
  value = [],
  disabled,
  onChange,
  children,
}: PropsWithChildren<MultiSelectProps<TItem>>) {
  const [focused, setFocused] = useState(false);

  const handleChange = useStableCallback((newValues: unknown) => {
    const options = (
      Array.isArray(newValues) ? newValues : []
    ) as SelectOption<TItem>[];
    onChange(options.map((option) => option.value));
  });

  const handleFocus = useStableCallback(() => setFocused(true));
  const handleBlur = useStableCallback(() => setFocused(false));

  return (
    <SelectProperties
      value={value}
      isMulti
      isDisabled={disabled}
      isClearable={false}
      hideSelectedOptions={false}
      closeMenuOnSelect={false}
      blurInputOnSelect={false}
      backspaceRemovesValue={false}
      placeholder={focused ? "" : undefined}
      controlShouldRenderValue={!focused}
      onFocus={handleFocus}
      onBlur={handleBlur}
      components={{
        MenuList: SelectMenuList,
        Option: SelectOptionItem,
        MultiValue: SelectMultiValue,
      }}
      onChange={handleChange}
    >
      {children}
    </SelectProperties>
  );
}

function SelectMenuList(props: MenuListProps<unknown, boolean>) {
  const { hasValue, clearValue, children } = props;

  return (
    <components.MenuList {...props}>
      {children}
      {hasValue && (
        <div className="border-input-border flex items-center justify-end border-t px-2 py-1.5">
          <button
            type="button"
            onClick={() => clearValue()}
            className="text-input-muted inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors hover:bg-white/10 hover:text-slate-50"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpar</span>
          </button>
        </div>
      )}
    </components.MenuList>
  );
}

function SelectOptionItem(props: OptionProps<unknown, boolean>) {
  const { children, isSelected } = props;

  return (
    <components.Option {...props}>
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border transition-colors ${
            isSelected
              ? "border-primary bg-primary text-primary-text"
              : "border-input-border bg-input-bg text-transparent"
          }`}
        >
          <Check className="h-3 w-3 stroke-[2.5]" />
        </span>
        <span className="min-w-0 flex-1 truncate">{children}</span>
      </div>
    </components.Option>
  );
}

function SelectMultiValue(props: MultiValueProps<unknown, boolean>) {
  const { index, getValue } = props;
  const total = getValue().length;

  if (index < VISIBLE_MULTI_VALUES) {
    return <components.MultiValue {...props} />;
  }

  if (index === VISIBLE_MULTI_VALUES && total > VISIBLE_MULTI_VALUES) {
    const remaining = total - VISIBLE_MULTI_VALUES;
    return (
      <span className="inline-flex items-center rounded bg-white/10 px-1.5 py-0.5 text-xs font-medium text-slate-100">
        +{remaining}
      </span>
    );
  }

  return null;
}
