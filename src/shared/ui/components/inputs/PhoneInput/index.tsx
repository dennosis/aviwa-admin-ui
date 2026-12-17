import { inputBaseClasses } from "@/shared/ui/components/inputs/input-styles";
import { twMerge } from "tailwind-merge";
import { PatternFormat } from "react-number-format";

interface PhoneInputProps {
  id?: string;
  value: string;
  onChange: (value?: string | null) => void;
  name?: string;
  form?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function PhoneInput({
  id,
  value,
  name,
  form,
  placeholder,
  disabled,
  className,
  onChange,
}: PhoneInputProps) {
  return (
    <PatternFormat
      id={id}
      value={value ?? ""}
      name={name}
      form={form}
      placeholder={placeholder}
      disabled={disabled}
      className={twMerge(inputBaseClasses, className)}
      format="(##) #####-####"
      onValueChange={({ value: unmaskedValue }) =>
        onChange(unmaskedValue || null)
      }
    />
  );
}
