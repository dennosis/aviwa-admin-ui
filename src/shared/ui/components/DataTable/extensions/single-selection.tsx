import type { JSXElementConstructor } from "react";
import type { DataTableProps } from "..";
import { withMultipleSelection } from "./multiple-selection";

interface DataTableSingleSelectionProps<T> {
  /** A linha selecionada. */
  value: T | null | undefined;
  /** Chamado quando a seleção é alterada. */
  onSelectionChange: (row: T) => void;
  /** Filtra as linhas selecionáveis. */
  filterSelection?: (row: T) => boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const withSingleSelection = <P extends DataTableProps<any>>(
  TableComponent: JSXElementConstructor<P>,
) => {
  const Table = withMultipleSelection(TableComponent);
  return function DataTableSelect<T>({
    value,
    onSelectionChange,
    ...props
  }: DataTableSingleSelectionProps<T> & P) {
    return (
      <Table
        {...(props as unknown as P)}
        value={value ? [value] : []}
        onSelectionChange={(rows: T[]) =>
          onSelectionChange(rows[rows.length - 1])
        }
        hideCheckbox
      />
    );
  };
};
