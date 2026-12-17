import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import { EmailInput } from "@/shared/ui/components/inputs/EmailInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";

interface FormEmailInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string | null | undefined>,
> extends FormBaseInputProps<TForm, TName> {
  placeholder?: string;
  disabled?: boolean;
  testId?: string;
  maxLength?: number;
}

export function FormEmailInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string | null | undefined>,
>({
  placeholder,
  disabled,
  testId,
  maxLength,
  ...inputProps
}: FormEmailInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange, onBlur, ref }) => (
        <EmailInput
          id={id}
          name={name}
          form={formId}
          placeholder={placeholder || inputProps.label}
          maxLength={maxLength}
          disabled={disabled}
          value={(value as string) ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          inputRef={ref}
          data-testid={testId}
        />
      )}
    </FormInput>
  );
}
