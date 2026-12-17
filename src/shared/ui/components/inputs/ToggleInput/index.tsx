import { twMerge } from "tailwind-merge";
import type { InputHTMLAttributes, ReactNode, Ref } from "react";

interface ToggleInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "checked" | "onChange" | "value" | "defaultValue" | "children"
> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  invalid?: boolean;
  inputRef?: Ref<HTMLInputElement>;
}

export function ToggleInput({
  checked,
  onChange,
  label,
  invalid,
  inputRef,
  className,
  style,
  disabled,
  ...inputProps
}: ToggleInputProps) {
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
        role="switch"
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span
        aria-hidden="true"
        className={twMerge(
          "relative inline-block h-5 w-9 shrink-0 rounded-full border border-input-border bg-input-bg transition-colors duration-200",
          "after:absolute after:top-0.5 after:left-0.5 after:size-3.5 after:rounded-full after:bg-input-muted after:transition-all after:duration-200 after:content-['']",
          "peer-checked:border-primary peer-checked:bg-primary peer-checked:after:translate-x-4 peer-checked:after:bg-white",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary",
          invalid && "border-danger",
        )}
      />
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}
