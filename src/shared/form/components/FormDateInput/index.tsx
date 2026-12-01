import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import {
  DateInput,
  type DateInputMode,
} from "@/shared/ui/components/inputs/DateInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";

interface FormDateInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, Date | null | undefined>,
> extends FormBaseInputProps<TForm, TName> {
  mode?: DateInputMode;
  disabled?: boolean;
  testId?: string;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
}

export function FormDateInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, Date | null | undefined>,
>({
  mode = "date",
  disabled,
  testId,
  placeholder,
  minDate,
  maxDate,
  ...inputProps
}: FormDateInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange, onBlur, ref }) => (
        <DateInput
          id={id}
          name={name}
          form={formId}
          mode={mode}
          disabled={disabled}
          value={value as Date | null | undefined}
          onChange={onChange}
          onBlur={onBlur}
          inputRef={ref}
          data-testid={testId}
          placeholder={placeholder ?? "DD/MM/YYYY"}
          minDate={minDate}
          maxDate={maxDate}
        />
      )}
    </FormInput>
  );
}
