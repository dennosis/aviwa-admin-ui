import type { ReactNode } from "react";

import { twMerge } from "tailwind-merge";

interface InputLabelProps {
  htmlFor?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function InputLabel({
  htmlFor,
  required,
  className,
  children,
}: InputLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={twMerge("mb-2 inline-block text-sm font-medium", className)}
    >
      {children} {required && "*"}
    </label>
  );
}
