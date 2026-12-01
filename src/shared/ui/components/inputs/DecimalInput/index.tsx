import clsx from "clsx";
import type { InputHTMLAttributes, Ref } from "react";
import { NumericFormat } from "react-number-format";

import styles from "./styles.module.scss";

interface DecimalInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "type" | "min" | "max"
> {
  value?: number | null;
  onChange: (value?: number) => void;
  precision?: number;
  allowNegative?: boolean;
  invalid?: boolean;
  min?: number;
  max?: number;
  inputRef?: Ref<HTMLInputElement>;
}

export function DecimalInput({
  value,
  onChange,
  precision = 2,
  allowNegative = false,
  invalid,
  min,
  max,
  inputRef,
  className,
  ...inputProps
}: DecimalInputProps) {
  return (
    <NumericFormat
      {...inputProps}
      getInputRef={inputRef}
      className={clsx(styles.input, invalid && styles.invalid, className)}
      aria-invalid={invalid || undefined}
      value={value ?? ""}
      inputMode="decimal"
      allowNegative={allowNegative && (min === undefined || min < 0)}
      decimalSeparator=","
      allowedDecimalSeparators={[",", "."]}
      decimalScale={precision}
      onValueChange={({ floatValue }) => onChange(floatValue)}
      isAllowed={({ floatValue }) =>
        floatValue === undefined || max === undefined || floatValue <= max
      }
    />
  );
}
