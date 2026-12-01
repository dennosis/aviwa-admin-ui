import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import {
  FileInput,
  type FileInputProps,
} from "@/shared/ui/components/inputs/FileInput";
import type { FieldPath } from "react-hook-form";

interface FormFileInputProps<TForm, TName extends FieldPath<TForm>>
  extends
    FormBaseInputProps<TForm, TName>,
    Omit<FileInputProps, "onChange" | "disabled"> {}

export function FormFileInput<
  TForm = never,
  TName extends FieldPath<TForm> = never,
>({
  formats,
  maxCount,
  maxSize,
  confirmActions,
  children,
  ...inputProps
}: FormFileInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps}>
      {({ value, onChange, disabled }) => (
        <FileInput
          formats={formats}
          maxCount={maxCount}
          maxSize={maxSize}
          value={value as File | File[]}
          onChange={onChange}
          disabled={disabled}
          confirmActions={confirmActions}
          children={children}
        />
      )}
    </FormInput>
  );
}
