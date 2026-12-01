import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { TagInput } from "@/shared/ui/components/TagInput";
import type { FieldPath, FieldPathByValue } from "react-hook-form";

interface FormTagInputProps<
  TForm,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  placeholder?: string;
}

export function FormTagInput<
  TForm = never,
  TName extends FieldPathByValue<TForm, string[]> = FieldPathByValue<
    TForm,
    string[]
  >,
>({ placeholder, ...inputProps }: FormTagInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps}>
      {({ id, value, formId, onChange }) => (
        <TagInput
          id={id}
          form={formId}
          placeholder={placeholder || inputProps.label}
          value={(value as string[]) ?? []}
          onChange={onChange}
        />
      )}
    </FormInput>
  );
}
