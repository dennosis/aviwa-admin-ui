import type { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

interface PageSectionProps extends HTMLAttributes<HTMLDivElement> {
  expand?: boolean;
}

export function PageSection({ className, expand, ...props }: PageSectionProps) {
  return (
    <div
      {...props}
      data-responsive-layout="true"
      className={twMerge(
        "border-input-border bg-input-bg flex min-h-0 flex-col gap-4 overflow-y-auto rounded-lg border max-md:last:grow",
        expand && "grow",
        className,
      )}
    />
  );
}
