import { inputBaseClasses } from "@/shared/ui/components/inputs/input-styles";
import { twMerge } from "tailwind-merge";
import type { ChangeEvent, FocusEvent, Ref } from "react";

interface EmailInputProps {
  id?: string;
  value?: string | null;
  onChange: (value: string) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  name?: string;
  form?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  maxLength?: number;
  autoComplete?: string;
  className?: string;
  style?: React.CSSProperties;
  inputRef?: Ref<HTMLInputElement>;
  "data-testid"?: string;
}

export function EmailInput({
  id,
  value,
  onChange,
  onBlur,
  name,
  form,
  placeholder,
  disabled,
  readOnly,
  maxLength,
  autoComplete = "email",
  className,
  style,
  inputRef,
  "data-testid": testId,
}: EmailInputProps) {
  return (
    <input
      id={id}
      name={name}
      form={form}
      type="email"
      inputMode="email"
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      maxLength={maxLength}
      autoComplete={autoComplete}
      className={twMerge(inputBaseClasses, className)}
      style={style}
      value={value ?? ""}
      onChange={(event: ChangeEvent<HTMLInputElement>) =>
        onChange(event.target.value)
      }
      onBlur={onBlur}
      ref={inputRef}
      data-testid={testId}
    />
  );
}
