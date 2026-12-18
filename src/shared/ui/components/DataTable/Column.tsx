import type { HTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { useColumnState, useTableState } from "./context";

type CellProps = HTMLAttributes<HTMLTableCellElement>;
type Field = string | symbol;

export interface ColumnProps<T> {
  /** O campo associado à coluna. */
  field: Field;
  /** O conteúdo do cabeçalho da coluna. */
  header?: ReactNode;
  /** Propriedades adicionais para o cabeçalho da coluna. */
  headerProps?: CellProps;
  /** Retorna as propriedades adicionais para a célula da coluna. */
  bodyProps?: (row: T) => CellProps;
  /** Renderiza o conteúdo da célula; por padrão exibe `row[field]`. */
  children?: (row: T) => ReactNode;
}

export function Column<T = unknown>({
  field,
  header,
  headerProps,
  bodyProps,
  children,
}: ColumnProps<T>) {
  const context = useColumnState();

  if (context.section === "header") {
    return (
      <HeaderCell {...headerProps} field={field}>
        {header}
      </HeaderCell>
    );
  }

  const row = context.row as T;
  return (
    <BodyCell<T> {...bodyProps?.(row)} field={field} row={row}>
      {children}
    </BodyCell>
  );
}

function HeaderCell({
  field,
  children,
  className,
  ...props
}: { field: Field } & CellProps) {
  const { renderHeaderColumn } = useTableState();
  return (
    <th
      {...props}
      className={twMerge(
        "bg-input-disabled text-input-muted px-4 text-left align-middle text-[13px] leading-5 font-medium tracking-wide whitespace-nowrap select-none first:rounded-tl last:rounded-tr",
        className,
      )}
    >
      {renderHeaderColumn ? renderHeaderColumn({ field, children }) : children}
    </th>
  );
}

function BodyCell<T>({
  field,
  row,
  children,
  className,
  ...props
}: {
  field: Field;
  row: T;
  children?: (row: T) => ReactNode;
} & Omit<CellProps, "children">) {
  const { renderBodyColumn } = useTableState();
  const content =
    typeof children === "function"
      ? children(row)
      : ((row as Record<Field, ReactNode>)[field] ?? null);

  return (
    <td
      {...props}
      className={twMerge(
        "px-4 align-middle text-[13px] leading-5 tracking-wide whitespace-nowrap",
        className,
      )}
    >
      {renderBodyColumn
        ? renderBodyColumn({ field, row, children: content })
        : content}
    </td>
  );
}
