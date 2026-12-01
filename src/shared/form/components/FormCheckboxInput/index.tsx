import type { CSSProperties } from "react";
import type { FieldPath, FieldPathValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import { CheckboxInput } from "@/shared/ui/components/inputs/CheckboxInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";

interface FormCheckboxInputProps<
  TForm extends FieldValues,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  trueAs: FieldPathValue<TForm, TName>;
  falseAs: FieldPathValue<TForm, TName>;
  disabled?: boolean;
  style?: CSSProperties;
}

export function FormCheckboxInput<
  TForm extends FieldValues,
  TName extends FieldPath<TForm>,
>({
  label,
  trueAs,
  falseAs,
  disabled,
  style,
  ...inputProps
}: FormCheckboxInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange, onBlur, ref }) => (
        <CheckboxInput
          id={id}
          name={name}
          form={formId}
          label={label}
          style={style}
          disabled={disabled}
          checked={value === trueAs}
          onChange={(checked) => onChange(checked ? trueAs : falseAs)}
          onBlur={onBlur}
          inputRef={ref}
        />
      )}
    </FormInput>
  );
}
