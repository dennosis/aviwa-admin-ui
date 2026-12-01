import type { FieldPathByValue, FieldValues } from "react-hook-form";
import { FormInput } from "@/shared/form/components/FormInput";
import { DecimalInput } from "@/shared/ui/components/inputs/DecimalInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { getRule } from "@/shared/form/utils/validation";

interface FormDecimalInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, number | null | undefined>,
> extends FormBaseInputProps<TForm, TName> {
  precision: number;
  placeholder?: string;
  disabled?: boolean;
}

export function FormDecimalInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, number | null | undefined>,
>({
  precision,
  placeholder,
  disabled,
  ...inputProps
}: FormDecimalInputProps<TForm, TName>) {
  const max = getRule(inputProps.rules, "max") as number | undefined;
  const min = getRule(inputProps.rules, "min") as number | undefined;

  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange, onBlur, ref }) => (
        <DecimalInput
          id={id}
          name={name}
          form={formId}
          precision={precision}
          placeholder={placeholder ?? inputProps.label}
          min={min}
          max={max}
          disabled={disabled}
          value={value as number | null | undefined}
          onChange={onChange}
          onBlur={onBlur}
          inputRef={ref}
        />
      )}
    </FormInput>
  );
}
