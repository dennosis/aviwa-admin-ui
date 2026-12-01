import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { getRule } from "@/shared/form/utils/validation";
import { CFormInput, CFormTextarea } from "@coreui/react";
import type { CSSProperties } from "react";
import type { FieldPath } from "react-hook-form";

interface FormTextInputProps<
  TForm,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  type?: "input" | "textarea";
  placeholder?: string;
  disabled?: boolean;
  style?: CSSProperties;
  className?: string;
  "data-testid"?: string;
}

export function FormTextInput<
  TForm = never,
  TName extends FieldPath<TForm> = FieldPath<TForm>,
>({
  type = "input",
  placeholder,
  disabled,
  style,
  className,
  "data-testid": testId,
  ...inputProps
}: FormTextInputProps<TForm, TName>) {
  const Input = type === "input" ? CFormInput : CFormTextarea;

  const maxLength = getRule(inputProps.rules, "maxLength");

  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange, onBlur, ref }) => (
        <Input
          id={id}
          name={name}
          form={formId}
          type="text"
          placeholder={placeholder || inputProps.label}
          maxLength={maxLength}
          disabled={disabled}
          style={style}
          value={(value as string) ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          className={className}
          ref={ref}
          data-testid={testId}
        />
      )}
    </FormInput>
  );
}
