import clsx from "clsx";
import type { InputHTMLAttributes, ReactNode, Ref } from "react";

import styles from "./styles.module.scss";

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
      className={clsx(
        styles.check,
        disabled && styles.disabled,
        invalid && styles.invalid,
        className,
      )}
      style={style}
    >
      <input
        {...inputProps}
        ref={inputRef}
        type="checkbox"
        className={styles.input}
        checked={checked}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}
