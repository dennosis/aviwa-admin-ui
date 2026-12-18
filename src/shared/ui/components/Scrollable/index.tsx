import type { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

/** Container com rolagem própria, que pode encolher dentro de layouts flex. */
export function Scrollable({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={twMerge(
        "flex min-h-0 [scrollbar-gutter:stable] flex-col overflow-auto",
        className,
      )}
    />
  );
}
