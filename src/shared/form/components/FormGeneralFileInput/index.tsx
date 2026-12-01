import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import {
  GeneralFileInput,
  type GeneralFileInputProps,
} from "@/shared/ui/components/GeneralFileInput";
import type { GeneralFile } from "@/shared/ui/models/general-file";
import type { FieldPath } from "react-hook-form";

interface FormGeneralFileInputProps<TForm, TName extends FieldPath<TForm>>
  extends
    FormBaseInputProps<TForm, TName>,
    Omit<GeneralFileInputProps, "onChange" | "disabled"> {}

export function FormGeneralFileInput<
  TForm = never,
  TName extends FieldPath<TForm> = never,
>({
  formats,
  maxCount,
  maxSize,
  confirmActions,
  children,
  multiple,
  ...inputProps
}: FormGeneralFileInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps}>
      {({ value, onChange, disabled }) => (
        <GeneralFileInput
          formats={formats}
          maxCount={maxCount}
          maxSize={maxSize}
          value={value as GeneralFile | GeneralFile[]}
          onChange={onChange}
          disabled={disabled}
          confirmActions={confirmActions}
          children={children}
          multiple={multiple}
        />
      )}
    </FormInput>
  );
}
