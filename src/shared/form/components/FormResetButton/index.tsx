import { useFormConfig } from "@/shared/form/components/Form/form-config.context";
import type { ComponentProps } from "react";
import { useFormContext } from "react-hook-form";

type FormResetButtonProps = Omit<ComponentProps<"button">, "onClick" | "type">;

export function FormResetButton({
  children = "Limpar",
  ...props
}: FormResetButtonProps) {
  const { reset } = useFormContext();
  const { formId } = useFormConfig();

  return (
    <button
      form={formId}
      {...props}
      type="reset"
      onClick={(event) => {
        event.preventDefault();
        reset();
      }}
    >
      {children}
    </button>
  );
}
