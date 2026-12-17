import type { CSSProperties } from "react";
import type { FieldPath, FieldPathValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import { ToggleInput } from "@/shared/ui/components/inputs/ToggleInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";

interface FormToggleInputProps<
  TForm extends FieldValues,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  trueAs: FieldPathValue<TForm, TName>;
  falseAs: FieldPathValue<TForm, TName>;
  disabled?: boolean;
  style?: CSSProperties;
}

export function FormToggleInput<
  TForm extends FieldValues,
  TName extends FieldPath<TForm>,
>({
  label,
  trueAs,
  falseAs,
  disabled,
  style,
  ...inputProps
}: FormToggleInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange, onBlur, ref }) => (
        <ToggleInput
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
