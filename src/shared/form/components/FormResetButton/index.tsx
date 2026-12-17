import { useFormConfig } from "@/shared/form/components/Form/form-config.context";
import { Button } from "@/shared/ui/components/inputs/Button";
import type { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";

type FormResetButtonProps = Omit<
  ComponentProps<typeof Button>,
  "onClick" | "type"
>;

export function FormResetButton({
  children = "Limpar",
  ...props
}: FormResetButtonProps) {
  const { reset } = useFormContext();
  const { formId } = useFormConfig();

  return (
    <Button
      variant="secondary"
      form={formId}
      {...props}
      type="reset"
      onClick={(event) => {
        event.preventDefault();
        reset();
      }}
    >
      {children}
    </Button>
  );
}
