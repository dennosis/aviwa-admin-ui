import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import { IntegerInput } from "@/shared/ui/components/inputs/IntegerInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { getRule } from "@/shared/form/utils/validation";

interface FormIntegerInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, number>,
> extends FormBaseInputProps<TForm, TName> {
  disabled?: boolean;
  placeholder?: string;
}

export function FormIntegerInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, number>,
>({
  disabled,
  placeholder,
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
          disabled={disabled}
          value={value as number}
          onChange={onChange}
          placeholder={placeholder ?? inputProps.label}
          min={min}
          max={max}
        />
      )}
    </FormInput>
  );
}
