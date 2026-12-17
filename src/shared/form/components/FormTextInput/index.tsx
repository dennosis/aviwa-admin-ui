import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import { TextInput } from "@/shared/ui/components/inputs/TextInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";

interface FormTextInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string | null | undefined>,
> extends FormBaseInputProps<TForm, TName> {
  type?: "input" | "textarea";
  placeholder?: string;
  disabled?: boolean;
  testId?: string;
  maxLength?: number;
}

export function FormTextInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, string | null | undefined>,
>({
  type = "input",
  placeholder,
  disabled,
  testId,
  maxLength,
  ...inputProps
}: FormTextInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange, onBlur, ref }) => (
        <TextInput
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
          multiline={type === "textarea"}
          data-testid={testId}
        />
      )}
    </FormInput>
  );
}
