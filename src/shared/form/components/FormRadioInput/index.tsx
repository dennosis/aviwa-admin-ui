import type { FieldPathByValue, FieldValues } from "react-hook-form";
import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import {
  RadioInput,
  type RadioInputProps,
} from "@/shared/ui/components/inputs/RadioInput";

interface FormRadioInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, any>, // eslint-disable-line @typescript-eslint/no-explicit-any
  TItem,
> extends FormBaseInputProps<TForm, TName> {
  items: RadioInputProps<TItem>["items"];
  trackBy: RadioInputProps<TItem>["trackBy"];
  children?: RadioInputProps<TItem>["children"];
  style?: RadioInputProps<TItem>["style"];
  className?: RadioInputProps<TItem>["className"];
  disabled?: boolean;
  testId?: string;
}

export function FormRadioInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, any>, // eslint-disable-line @typescript-eslint/no-explicit-any
  TItem,
>({
  items,
  trackBy,
  children,
  style,
  className,
  disabled,
  testId,
  ...inputProps
}: FormRadioInputProps<TForm, TName, TItem>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ name, value, formId, onChange }) => (
        <RadioInput<TItem>
          items={items}
          name={name}
          value={value as string}
          form={formId}
          onChange={(item) => onChange(trackBy(item))}
          trackBy={trackBy}
          children={children!}
          disabled={disabled}
          style={style}
          className={className}
          data-testid={testId}
        />
      )}
    </FormInput>
  );
}
