import { type ReactElement, useEffect, useRef } from "react";
import {
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
  useController,
  useFormContext,
} from "react-hook-form";

import { useFormConfig } from "@/shared/form/components/Form/form-config.context";
import { useUniqueId } from "@/shared/form/hooks/unique-id.hook";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { getRule } from "@/shared/form/utils/validation";
import { InputLabel } from "@/shared/ui/components/inputs/InputLabel";
import { classes } from "@/shared/ui/utils/classes";
import styles from "./styles.module.scss";

interface FormInputProps<
  TForm extends FieldValues,
  TName extends FieldPath<TForm>,
> extends FormBaseInputProps<TForm, TName> {
  id?: string;
  className?: string;
  children: (
    props: ControllerRenderProps<TForm, TName> & {
      id: string;
      required: boolean;
      formId?: string;
    },
  ) => ReactElement;
}

export function FormInput<
  TForm extends FieldValues,
  TName extends FieldPath<TForm>,
>({
  id: providedId,
  label,
  name,
  className,
  defaultValue,
  disabled,
  rules,
  shouldUnregister,
  onChange,
  children,
}: FormInputProps<TForm, TName>) {
  const { getValues } = useFormContext<TForm>();
  const generatedId = useUniqueId();
  const id = providedId || generatedId;
  const formId = useFormConfig()?.formId;

  const newRules = {
    ...rules,
    ...(disabled && { required: false }),
  };

  const { field } = useController({
    name,
    defaultValue,
    rules: newRules,
    shouldUnregister,
  });
  const { onChange: setFieldValue } = field;
  const disabledValueRef = useRef(field.value);
  useEffect(() => {
    if (disabled) {
      setFieldValue(undefined);
    } else if (disabledValueRef.current) {
      setFieldValue(disabledValueRef.current);
    }
  }, [disabled, setFieldValue]);

  if (!disabled || field.value !== undefined) {
    disabledValueRef.current = field.value;
  }
  const required = !!getRule(newRules, "required");

  return (
    <FormInputContainer
      label={label}
      htmlFor={id}
      required={required}
      className={className}
    >
      {children({
        ...field,
        onChange: (valueOrEvent) => {
          field.onChange(valueOrEvent);
          onChange?.(getValues(name));
        },
        id,
        required,
        value: !disabled ? field.value : disabledValueRef.current,
        formId,
        disabled,
      })}
    </FormInputContainer>
  );
}

interface FormInputContainerProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  className?: string;
  children: ReactElement;
}

export function FormInputContainer({
  label,
  htmlFor,
  className,
  required,
  children,
}: FormInputContainerProps) {
  return (
    <div className={classes(styles.inputContainer, className)}>
      {label && (
        <InputLabel
          htmlFor={htmlFor}
          required={required}
          className={styles.label}
        >
          {label}
        </InputLabel>
      )}
      {children}
    </div>
  );
}
