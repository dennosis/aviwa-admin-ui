import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { getRule } from "@/shared/form/utils/validation";
import { IntegerInput } from "@/shared/ui/components/IntegerInput";
import type { FieldPath, FieldPathByValue } from "react-hook-form";

interface FormIntegerInputProps<
  TForm,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  placeholder?: string;
  disabled?: boolean;
}

export function FormIntegerInput<
  TForm = never,
  TName extends FieldPathByValue<TForm, number> = never,
>({
  placeholder,
  disabled,
  ...inputProps
}: FormIntegerInputProps<TForm, TName>) {
  const max = getRule(inputProps.rules, "max") as number;
  const min = getRule(inputProps.rules, "min") as number;

  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange }) => (
        <IntegerInput
          id={id}
          name={name}
          form={formId}
          placeholder={placeholder || inputProps.label}
          min={min}
          max={max}
          disabled={disabled}
          value={value as number}
          onChange={onChange}
        />
      )}
    </FormInput>
  );
}
