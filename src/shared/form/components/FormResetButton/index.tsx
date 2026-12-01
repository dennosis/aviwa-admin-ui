import { useFormConfig } from "@/shared/form/components/Form";
import { CButton } from "@coreui/react";
import type { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";

type FormResetButtonProps = Omit<
  ComponentProps<typeof CButton>,
  "onClick" | "type"
>;

export function FormResetButton({
  children = "Limpar",
  ...props
}: FormResetButtonProps) {
  const { reset } = useFormContext();
  const { formId } = useFormConfig();

  return (
    <CButton
      color="secondary"
      form={formId}
      {...props}
      type="reset"
      onClick={(event) => {
        event.preventDefault();
        reset();
      }}
    >
      {children}
    </CButton>
  );
}
