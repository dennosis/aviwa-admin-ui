import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import {
  RadioInput,
  type RadioInputProps,
} from "@/shared/ui/components/RadioInput";
import type { FieldPath } from "react-hook-form";

interface FormRadioInputProps<TForm, TName extends FieldPath<TForm>, TItem>
  extends
    FormBaseInputProps<TForm, TName>,
    Omit<
      RadioInputProps<TItem>,
      "defaultValue" | "onChange" | "name" | "value"
    > {}

export function FormRadioInput<
  TForm = never,
  TName extends FieldPath<TForm> = never,
  TItem = any,
>({
  items,
  trackBy,
  children,
  style,
  className,
  "data-testid": testId,
  ...inputProps
}: FormRadioInputProps<TForm, TName, TItem>) {
  return (
    <FormInput<TForm, TName> {...inputProps}>
      {({ name, value, formId, onChange, disabled }) => (
        <RadioInput<TItem>
          items={items}
          name={name}
          value={value as string}
          form={formId}
          onChange={(item) => onChange(trackBy(item))}
          trackBy={trackBy}
          children={children}
          disabled={disabled}
          style={style}
          className={className}
          data-testid={testId}
        />
      )}
    </FormInput>
  );
}
