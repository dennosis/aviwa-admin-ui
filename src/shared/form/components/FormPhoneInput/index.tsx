import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import { PhoneInput } from "@/shared/ui/components/inputs/PhoneInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";

interface FormPhoneInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string>,
> extends FormBaseInputProps<TForm, TName> {
  placeholder?: string;
  disabled?: boolean;
}

export function FormPhoneInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string>,
>({ placeholder, disabled, ...inputProps }: FormPhoneInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange }) => (
        <PhoneInput
          id={id}
          name={name}
          form={formId}
          placeholder={placeholder ?? inputProps.label}
          disabled={disabled}
          value={value as string}
          onChange={onChange}
        />
      )}
    </FormInput>
  );
}
