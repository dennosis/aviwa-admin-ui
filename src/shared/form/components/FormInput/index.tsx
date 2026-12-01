import { CFormLabel } from "@coreui/react";
import { type ReactElement, useEffect, useRef } from "react";
import {
  type ControllerRenderProps,
  type FieldPath,
  useController,
  useFormContext,
} from "react-hook-form";

import { useFormConfig } from "@/shared/form/components/Form";
import { useUniqueId } from "@/shared/form/hooks/unique-id.hook";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { getRule } from "@/shared/form/utils/validation";
import { classes } from "@/shared/ui/utils/string";
import styles from "./styles.module.scss";

type FormInputProps<TForm, TName extends FieldPath<TForm>> = FormBaseInputProps<
  TForm,
  TName
> & {
  id?: string;
  name: TName;
  disabled?: boolean;
  className?: string;
  children: (
    props: ControllerRenderProps<TForm, TName> & {
      id: string;
      required: boolean;
      formId?: string;
    },
  ) => ReactElement;
};

export function FormInput<
  TForm = never,
  TName extends FieldPath<TForm> = never,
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
  const disabledValueRef = useRef(field.value);
  useEffect(() => {
    if (disabled) {
      field.onChange(undefined);
    } else if (disabledValueRef.current) {
      field.onChange(disabledValueRef.current);
    }
  }, [disabled]);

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
        <CFormLabel htmlFor={htmlFor} className={styles.label}>
          {label} {required && "*"}
        </CFormLabel>
      )}
      {children}
    </div>
  );
}
