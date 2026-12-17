import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { TagInput } from "@/shared/ui/components/inputs/TagInput";

interface FormTagInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string[]>,
> extends FormBaseInputProps<TForm, TName> {
  disabled?: boolean;
  placeholder?: string;
}

export function FormTagInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string[]>,
>({ disabled, placeholder, ...inputProps }: FormTagInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, value, formId, onChange }) => (
        <TagInput
          id={id}
          form={formId}
          disabled={disabled}
          placeholder={placeholder ?? inputProps.label}
          value={(value as string[]) ?? []}
          onChange={onChange}
        />
      )}
    </FormInput>
  );
}
