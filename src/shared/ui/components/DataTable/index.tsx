import type { HTMLAttributes, ReactNode, TableHTMLAttributes } from "react";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { ColumnContext, TableStateContext } from "./context";

export { Column } from "./Column";

export interface DataTableProps<
  T,
> extends TableHTMLAttributes<HTMLTableElement> {
  /** Os dados a serem exibidos na tabela. */
  data: T[];
  /** Retorna uma chave única para cada linha da tabela. */
  keyProvider: (row: T) => string | number;
  /** Propriedades adicionais para o elemento <thead>. */
  headProps?: HTMLAttributes<HTMLTableSectionElement>;
  /** Propriedades adicionais para o elemento <tbody>. */
  bodyProps?: HTMLAttributes<HTMLTableSectionElement>;
  /** Retorna propriedades adicionais para o <tr> da linha correspondente. */
  rowProps?: (row: T) => HTMLAttributes<HTMLTableRowElement>;
  /** Renderiza o conteúdo de uma coluna de cabeçalho. */
  renderHeaderColumn?: (props: {
    field: string | symbol;
    children: ReactNode;
  }) => ReactNode;
  /** Renderiza o conteúdo de uma coluna de corpo. */
  renderBodyColumn?: (props: {
    field: string | symbol;
    row: T;
    children: ReactNode;
  }) => ReactNode;
  /** Lista de elementos <Column> definindo as colunas da tabela. */
  children: ReactNode;
}

export function DataTableScroll({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={twMerge(
        "relative h-full scrollbar-gutter-stable overflow-auto",
        className,
      )}
    />
  );
}

export function DataTable<T>({
  data,
  keyProvider,
  headProps,
  bodyProps,
  rowProps: rowPropsProvider,
  renderHeaderColumn,
  renderBodyColumn,
  children,
  className,
  ...props
}: DataTableProps<T>) {
  const state = useMemo(
    () =>
      ({
        data,
        keyProvider,
        renderHeaderColumn,
        renderBodyColumn,
      }) as unknown as React.ContextType<typeof TableStateContext>,
    [data, keyProvider, renderHeaderColumn, renderBodyColumn],
  );

  return (
    <TableStateContext.Provider value={state}>
      <table
        {...props}
        className={twMerge("w-full border-collapse text-left", className)}
      >
        <thead
          {...headProps}
          className={twMerge("sticky top-0 z-1", headProps?.className)}
        >
          <tr className="h-8">
            <ColumnContext.Provider value={{ section: "header" }}>
              {children}
            </ColumnContext.Provider>
          </tr>
        </thead>
        <tbody {...bodyProps} className={bodyProps?.className}>
          {data.map((row) => {
            const { className: rowClassName, ...rest } =
              rowPropsProvider?.(row) ?? {};
            return (
              <ColumnContext.Provider
                key={keyProvider(row)}
                value={{ section: "body", row }}
              >
                <tr
                  {...rest}
                  className={twMerge(
                    "group border-input-border hover:bg-input-disabled h-9 border-b transition-colors",
                    "data-selected:bg-primary/25 data-selected:hover:bg-primary/35 data-selectable:cursor-pointer",
                    rowClassName,
                  )}
                >
                  {children}
                </tr>
              </ColumnContext.Provider>
            );
          })}
        </tbody>
      </table>
    </TableStateContext.Provider>
  );
}
