import type { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export function SectionFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={twMerge(
        "border-input-border bg-input-bg mt-auto border-t px-4 py-3 md:sticky md:bottom-0",
        className,
      )}
    />
  );
}
