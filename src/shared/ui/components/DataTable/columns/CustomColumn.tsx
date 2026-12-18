import type { ColumnProps } from "../Column";

export type CustomColumnProps<T, V> = Omit<ColumnProps<T>, "children"> & {
  children?: (row: T) => V;
};
