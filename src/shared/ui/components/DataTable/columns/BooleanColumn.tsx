import type { ReactNode } from "react";
import { Column } from "../Column";
import type { CustomColumnProps } from "./CustomColumn";

interface BooleanColumnProps<T> extends CustomColumnProps<T, boolean> {
  truthy: ReactNode;
  falsy: ReactNode;
}

export function BooleanColumn<T>({
  truthy,
  falsy,
  field,
  children,
  ...props
}: BooleanColumnProps<T>) {
  return (
    <Column<T> field={field} {...props}>
      {(row) => {
        const value =
          typeof children === "function"
            ? children(row)
            : (row as Record<string | symbol, unknown>)[field];
        return value ? truthy : falsy;
      }}
    </Column>
  );
}
