import type { ButtonHTMLAttributes, Ref } from "react";

import { twMerge } from "tailwind-merge";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "small" | "medium" | "large";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  buttonRef?: Ref<HTMLButtonElement>;
}

const variantMap: Record<ButtonVariant, string> = {
  primary:
    "border-primary bg-primary text-primary-text hover:border-primary-hover hover:bg-primary-hover",
  secondary:
    "border-secondary bg-secondary text-secondary-text hover:border-secondary-hover hover:bg-secondary-hover",
};

const sizeMap: Record<ButtonSize, string> = {
  small: "px-2 py-1 text-sm",
  medium: "px-3 py-1.5 text-base",
  large: "px-4 py-2 text-lg",
};

export function Button({
  variant = "primary",
  size = "medium",
  type = "button",
  buttonRef,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      ref={buttonRef}
      type={type}
      className={twMerge(
        "focus-visible:border-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border font-medium transition-[background-color,border-color,box-shadow] duration-200 focus:outline-0 focus-visible:shadow-[0_0_0_0.25rem_color-mix(in_srgb,var(--color-primary)_25%,transparent)] disabled:cursor-not-allowed disabled:opacity-65",
        variantMap[variant],
        sizeMap[size],
        className,
      )}
    />
  );
}
