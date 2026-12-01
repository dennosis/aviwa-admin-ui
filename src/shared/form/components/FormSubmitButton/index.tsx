import { useFormConfig } from "@/shared/form/components/Form";
import { CButton } from "@coreui/react";
import type { ComponentProps } from "react";
import { useFormState } from "react-hook-form";

type FormSubmitButtonProps = Omit<ComponentProps<typeof CButton>, "type"> & {
  autoDisable?: boolean;
};

export function FormSubmitButton({
  children = "Salvar",
  autoDisable = true,
  ...props
}: FormSubmitButtonProps) {
  const { requireDirtyFields, formId } = useFormConfig();
  const { isValid, isDirty } = useFormState();
  const disabled =
    props.disabled ||
    (autoDisable && (!isValid || (requireDirtyFields && !isDirty)));
  return (
    <CButton {...props} type="submit" disabled={disabled} form={formId}>
      {children}
    </CButton>
  );
}
