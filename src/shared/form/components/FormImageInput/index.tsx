import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import {
  ImageInput,
  type ImageInputProps,
} from "@/shared/ui/components/inputs/ImageInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import type { ImageFile } from "@/shared/ui/models/image-file";

interface FormImageInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<
    TForm,
    ImageFile | ImageFile[] | null | undefined
  >,
>
  extends
    FormBaseInputProps<TForm, TName>,
    Omit<ImageInputProps, "value" | "onChange" | "disabled"> {
  disabled?: boolean;
}

export function FormImageInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<
    TForm,
    ImageFile | ImageFile[] | null | undefined
  >,
>({
  disabled,
  formats,
  maxCount,
  maxSize,
  confirmActions,
  children,
  multiple,
  ...inputProps
}: FormImageInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ value, onChange }) => (
        <ImageInput
          formats={formats}
          maxCount={maxCount}
          maxSize={maxSize}
          value={value as ImageFile | ImageFile[] | undefined}
          onChange={onChange}
          disabled={disabled}
          confirmActions={confirmActions}
          multiple={multiple}
        >
          {children}
        </ImageInput>
      )}
    </FormInput>
  );
}
