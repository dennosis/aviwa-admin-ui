import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { PhoneInput } from "@/shared/ui/components/PhoneInput";
import type { FieldPath, FieldPathByValue } from "react-hook-form";

interface FormPhoneInputProps<
  TForm,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  placeholder?: string;
  disabled?: boolean;
}

export function FormPhoneInput<
  TForm = never,
  TName extends FieldPathByValue<TForm, string> = never,
>({ placeholder, disabled, ...inputProps }: FormPhoneInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange }) => (
        <PhoneInput
          id={id}
          name={name}
          form={formId}
          placeholder={placeholder || inputProps.label}
          disabled={disabled}
          value={value as string}
          onChange={onChange}
        />
      )}
    </FormInput>
  );
}

FormPhoneInput.PATTERN = /\d{10,11}/;
