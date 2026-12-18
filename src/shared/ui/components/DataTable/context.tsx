import { createContext, useContext } from "react";
import type { DataTableProps } from ".";

export type TableState<T = unknown> = Pick<
  DataTableProps<T>,
  "data" | "keyProvider" | "renderHeaderColumn" | "renderBodyColumn"
>;

export type ColumnState<T = unknown> =
  { section: "header" } | { section: "body"; row: T };

export const TableStateContext = createContext<TableState | null>(null);
export const ColumnContext = createContext<ColumnState | null>(null);

function useRequiredContext<T>(context: React.Context<T | null>, name: string) {
  const value = useContext(context);
  if (!value) throw new Error(`${name} deve ser usado dentro de <DataTable>.`);
  return value;
}

export const useTableState = () =>
  useRequiredContext(TableStateContext, "useTableState");

export const useColumnState = () =>
  useRequiredContext(ColumnContext, "useColumnState");
