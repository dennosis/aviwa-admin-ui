import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import {
  ImageInput,
  type ImageInputProps,
} from "@/shared/ui/components/ImageInput";
import type { ImageFile } from "@/shared/ui/models/image-file";
import type { FieldPath } from "react-hook-form";

interface FormImageInputProps<TForm, TName extends FieldPath<TForm>>
  extends
    FormBaseInputProps<TForm, TName>,
    Omit<ImageInputProps, "onChange" | "disabled"> {}

export function FormImageInput<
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
}: FormImageInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps}>
      {({ value, onChange, disabled }) => (
        <ImageInput
          formats={formats}
          maxCount={maxCount}
          maxSize={maxSize}
          value={value as ImageFile | ImageFile[]}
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
