import { inputBaseClasses } from "@/shared/ui/components/inputs/input-styles";
import { twMerge } from "tailwind-merge";
import { NumericFormat } from "react-number-format";

interface IntegerInputProps {
  id?: string;
  value?: number;
  onChange: (value?: number | null) => void;
  name?: string;
  form?: string;
  placeholder?: string;
  allowNegative?: boolean;
  disabled?: boolean;
  min?: number;
  max?: number;
  className?: string;
}

export function IntegerInput({
  id,
  value,
  onChange,
  allowNegative = false,
  name,
  form,
  placeholder,
  disabled,
  min,
  max,
  className,
}: IntegerInputProps) {
  return (
    <NumericFormat
      id={id}
      value={value ?? ""}
      name={name}
      form={form}
      placeholder={placeholder}
      disabled={disabled}
      className={twMerge(inputBaseClasses, className)}
      allowNegative={allowNegative}
      decimalScale={0}
      onValueChange={({ floatValue }) => onChange(floatValue ?? null)}
      isAllowed={(values) => {
        const { floatValue } = values;
        if (!values.value || floatValue === undefined) return true;
        if (!Number.isSafeInteger(floatValue)) {
          return false;
        }
        if (min !== undefined && floatValue < min) {
          return false;
        }
        if (max !== undefined && floatValue > max) {
          return false;
        }
        return true;
      }}
    />
  );
}
