import { createContext, useContext } from "react";

export interface FormConfig {
  formId: string;
  requireDirtyFields?: boolean;
}

export const FormConfigContext = createContext<FormConfig | null>(null);

export function useFormConfig() {
  const ctx = useContext(FormConfigContext);
  if (!ctx) throw new Error("useFormConfig must be used within <Form>");
  return ctx;
}
