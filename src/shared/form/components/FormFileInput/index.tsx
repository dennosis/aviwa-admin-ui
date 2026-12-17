import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import {
  FileInput,
  type FileInputProps,
} from "@/shared/ui/components/inputs/FileInput";

interface FormFileInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, File | File[] | null | undefined>,
>
  extends
    FormBaseInputProps<TForm, TName>,
    Omit<FileInputProps, "value" | "onChange" | "disabled"> {
  disabled?: boolean;
}

export function FormFileInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, File | File[] | null | undefined>,
>({
  formats,
  maxCount,
  maxSize,
  multiple,
  confirmActions,
  disabled,
  children,
  ...inputProps
}: FormFileInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ value, onChange }) => (
        <FileInput
          formats={formats}
          maxCount={maxCount}
          maxSize={maxSize}
          multiple={multiple}
          confirmActions={confirmActions}
          disabled={disabled}
          value={value as File | File[] | undefined}
          onChange={onChange}
        >
          {children}
        </FileInput>
      )}
    </FormInput>
  );
}
