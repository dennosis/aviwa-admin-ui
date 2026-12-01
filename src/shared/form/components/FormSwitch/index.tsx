import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { type LabelPosition, Switch } from "@/shared/ui/components/Switch";
import type { FieldPath, FieldPathValue } from "react-hook-form";

interface FormSwitchProps<
  TForm,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  trueAs: FieldPathValue<TForm, TName>;
  falseAs: FieldPathValue<TForm, TName>;
  labelPosition?: LabelPosition;
}

export function FormSwitch<
  TForm = never,
  TName extends FieldPath<TForm> = never,
>({
  label,
  trueAs,
  falseAs,
  labelPosition,
  ...inputProps
}: FormSwitchProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps}>
      {({ id, name, value, formId, onChange, onBlur, disabled, ref }) => (
        <Switch
          id={id}
          name={name}
          form={formId}
          label={label}
          value={value === trueAs}
          onBlur={onBlur}
          disabled={disabled}
          onChange={(checked) => onChange(checked ? trueAs : falseAs)}
          labelPosition={labelPosition}
          ref={ref}
        />
      )}
    </FormInput>
  );
}
