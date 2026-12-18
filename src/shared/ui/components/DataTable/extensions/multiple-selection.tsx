import { CheckboxInput } from "@/shared/ui/components/inputs/CheckboxInput";
import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import type { JSXElementConstructor } from "react";
import { useEffect, useLayoutEffect, useMemo } from "react";
import { Column, type DataTableProps } from "..";

interface DataTableSelectionProps<T> {
  /** As linhas selecionadas. */
  value: T[];
  /** Chamado quando ocorre uma alteração na seleção. */
  onSelectionChange: (rows: T[]) => void;
  /** Filtra as linhas selecionáveis. */
  filterSelection?: (row: T) => boolean;
  hideCheckbox?: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const withMultipleSelection = <P extends DataTableProps<any>>(
  TableComponent: JSXElementConstructor<P>,
) =>
  function DataTableSelect<T>({
    value: selectedRows,
    filterSelection,
    onSelectionChange: providedOnSelectionChange,
    data,
    keyProvider,
    hideCheckbox,
    children,
    rowProps,
    ...props
  }: DataTableSelectionProps<T> &
    Omit<P, "data" | "keyProvider" | "rowProps"> &
    Pick<DataTableProps<T>, "data" | "keyProvider" | "rowProps">) {
    const field = useMemo(() => Symbol("selection"), []);
    const onSelectionChange = useStableCallback(providedOnSelectionChange);

    const selectableKeys = useMemo(
      () =>
        new Set(
          (filterSelection ? data.filter(filterSelection) : data).map(
            keyProvider,
          ),
        ),
      [data, filterSelection, keyProvider],
    );
    const selectedKeys = useMemo(
      () => new Set(selectedRows.map(keyProvider)),
      [selectedRows, keyProvider],
    );

    const isSelectable = (row: T) => selectableKeys.has(keyProvider(row));
    const isSelected = (row: T) => selectedKeys.has(keyProvider(row));

    const selectableRows = data.filter(isSelectable);
    const allSelected =
      selectableRows.length > 0 &&
      selectedRows.length === selectableRows.length;

    const toggleAll = () =>
      onSelectionChange(allSelected ? [] : selectableRows);

    const toggle = (row: T) => {
      if (!isSelectable(row)) return;
      const key = keyProvider(row);
      onSelectionChange(
        isSelected(row)
          ? selectedRows.filter((selected) => keyProvider(selected) !== key)
          : [...selectedRows, row],
      );
    };

    const hasSelectedItems = selectedRows.length > 0;
    useLayoutEffect(() => {
      if (hasSelectedItems) {
        document
          .querySelector("tr[data-selected]")
          ?.scrollIntoView({ block: "nearest" });
      }
    }, [hasSelectedItems]);

    // Mantém os objetos selecionados sincronizados com os dados atuais.
    useEffect(() => {
      if (!selectedRows.length) return;
      const updated = syncSelection(data, selectedRows, keyProvider);
      if (updated !== selectedRows) onSelectionChange(updated);
    }, [selectedRows, data, keyProvider, onSelectionChange]);

    return (
      <TableComponent
        {...({ ...props, data, keyProvider } as unknown as P)}
        rowProps={(row: T) => {
          const base = rowProps?.(row);
          return {
            ...base,
            ...(isSelectable(row) && { "data-selectable": "" }),
            ...(isSelected(row) && { "data-selected": "" }),
            onClick: (event: React.MouseEvent<HTMLTableRowElement>) => {
              base?.onClick?.(event);
              toggle(row);
            },
          };
        }}
      >
        {!hideCheckbox && (
          <Column<T>
            field={field}
            header={
              <CheckboxInput
                aria-label="Selecionar todos"
                checked={allSelected}
                onChange={toggleAll}
                disabled={!selectableRows.length}
              />
            }
            headerProps={{ className: "w-12" }}
          >
            {(row) => (
              <CheckboxInput
                aria-label="Selecionar linha"
                checked={isSelected(row)}
                // O clique é tratado pela linha.
                onChange={() => {}}
                disabled={!isSelectable(row)}
              />
            )}
          </Column>
        )}
        {children}
      </TableComponent>
    );
  };

/**
 * Substitui os itens selecionados pelas versões mais recentes em `data`,
 * descartando os que não existem mais. Retorna `selected` se nada mudou.
 */
function syncSelection<T>(
  data: T[],
  selected: T[],
  keyProvider: (value: T) => string | number,
): T[] {
  const byKey = new Map(data.map((row) => [keyProvider(row), row]));
  const synced = selected.flatMap((item) => {
    const current = byKey.get(keyProvider(item));
    return current ? [current] : [];
  });
  const unchanged =
    synced.length === selected.length &&
    synced.every((item, index) => item === selected[index]);
  return unchanged ? selected : synced;
}
