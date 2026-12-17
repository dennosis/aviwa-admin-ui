import { inputCheckClasses } from "@/shared/ui/components/inputs/input-styles";
import { twMerge } from "tailwind-merge";
import type { InputHTMLAttributes, ReactNode, Ref } from "react";

interface CheckboxInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "checked" | "onChange" | "value" | "defaultValue" | "children"
> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  invalid?: boolean;
  inputRef?: Ref<HTMLInputElement>;
}

export function CheckboxInput({
  checked,
  onChange,
  label,
  invalid,
  inputRef,
  className,
  style,
  disabled,
  ...inputProps
}: CheckboxInputProps) {
  return (
    <label
      className={twMerge(
        "inline-flex cursor-pointer items-center gap-2",
        disabled && "cursor-not-allowed opacity-65",
        className,
      )}
      style={style}
    >
      <input
        {...inputProps}
        ref={inputRef}
        type="checkbox"
        className={inputCheckClasses}
        checked={checked}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}
