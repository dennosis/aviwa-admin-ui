import type { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";
import { Scrollable } from "../Scrollable";

export function SectionBody({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <Scrollable
      {...props}
      className={twMerge(
        "shrink-0 grow gap-4 px-4 max-md:overflow-visible md:last:pb-4",
        className,
      )}
    />
  );
}
