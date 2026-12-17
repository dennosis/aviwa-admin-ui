import { inputBaseClasses } from "@/shared/ui/components/inputs/input-styles";
import { twMerge } from "tailwind-merge";
import type { ChangeEvent, FocusEvent, Ref } from "react";

interface TextInputProps {
  id?: string;
  value?: string | null;
  onChange: (value: string) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  name?: string;
  form?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  maxLength?: number;
  multiline?: boolean;
  rows?: number;
  autoComplete?: string;
  className?: string;
  style?: React.CSSProperties;
  inputRef?: Ref<HTMLInputElement | HTMLTextAreaElement>;
  "data-testid"?: string;
}

export function TextInput({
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
  multiline = false,
  rows,
  autoComplete,
  className,
  style,
  inputRef,
  "data-testid": testId,
}: TextInputProps) {
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => onChange(event.target.value);

  const commonProps = {
    id,
    name,
    form,
    placeholder,
    disabled,
    readOnly,
    maxLength,
    autoComplete,
    className: twMerge(inputBaseClasses, className),
    style,
    value: value ?? "",
    onChange: handleChange,
    onBlur,
    "data-testid": testId,
  };

  if (multiline) {
    return (
      <textarea
        {...commonProps}
        rows={rows}
        ref={inputRef as Ref<HTMLTextAreaElement>}
      />
    );
  }

  return (
    <input
      {...commonProps}
      type="text"
      ref={inputRef as Ref<HTMLInputElement>}
    />
  );
}
