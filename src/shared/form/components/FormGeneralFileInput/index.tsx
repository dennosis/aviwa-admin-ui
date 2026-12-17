import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import {
  GeneralFileInput,
  type GeneralFileInputProps,
} from "@/shared/ui/components/inputs/GeneralFileInput";
import type { GeneralFile } from "@/shared/ui/models/general-file";

interface FormGeneralFileInputProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<
    TForm,
    GeneralFile | GeneralFile[] | null | undefined
  >,
>
  extends
    FormBaseInputProps<TForm, TName>,
    Omit<GeneralFileInputProps, "value" | "onChange" | "disabled"> {
  disabled?: boolean;
}

export function FormGeneralFileInput<
  TForm extends FieldValues,
  TName extends FieldPathByValue<
    TForm,
    GeneralFile | GeneralFile[] | null | undefined
  >,
>({
  formats,
  maxCount,
  maxSize,
  multiple,
  confirmActions,
  disabled,
  children,
  ...inputProps
}: FormGeneralFileInputProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ value, onChange }) => (
        <GeneralFileInput
          formats={formats}
          maxCount={maxCount}
          maxSize={maxSize}
          multiple={multiple}
          confirmActions={confirmActions}
          disabled={disabled}
          value={value as GeneralFile | GeneralFile[] | undefined}
          onChange={onChange}
        >
          {children}
        </GeneralFileInput>
      )}
    </FormInput>
  );
}
