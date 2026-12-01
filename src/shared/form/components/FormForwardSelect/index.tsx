import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import type { ComponentType } from "react";
import type { FieldPath } from "react-hook-form";

type FormForwardSelectProps<
  TForm,
  TName extends FieldPath<TForm>,
> = FormBaseInputProps<TForm, TName> & {
  component: ComponentType<any>;
  disabled?: boolean;
  isMulti?: boolean;
  [key: string]: any;
};

export function FormForwardSelect<
  TForm = never,
  TName extends FieldPath<TForm> = never,
>({
  component: Component,
  disabled,
  isMulti,
  name,
  defaultValue,
  label,
  rules,
  shouldUnregister,
  onChange,
  ...inputProps
}: FormForwardSelectProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName>
      name={name}
      defaultValue={defaultValue}
      label={label}
      rules={rules}
      shouldUnregister={shouldUnregister}
      disabled={disabled}
      onChange={onChange}
    >
      {({ id, value, onChange, onBlur }) => (
        <Component
          {...inputProps}
          isMulti={isMulti}
          inputId={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          isDisabled={disabled}
        />
      )}
    </FormInput>
  );
}
