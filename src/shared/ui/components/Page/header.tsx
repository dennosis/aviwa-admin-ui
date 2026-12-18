import type { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export function SectionHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      role="heading"
      aria-level={2}
      className={twMerge(
        "border-input-border bg-input-disabled text-input-muted sticky top-0 z-1 flex w-full items-center border-b px-4 py-2 text-base font-medium",
        className,
      )}
    />
  );
}
