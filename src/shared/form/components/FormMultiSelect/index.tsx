import type { ReactNode } from "react";
import type { FieldPathByValue, FieldValues } from "react-hook-form";

import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { MultiSelect } from "@/shared/ui/components/inputs/Select/multi";
import {
  OptionList,
  type TrackBy,
} from "@/shared/ui/components/inputs/Select/option-list";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";

interface FormMultiSelectProps<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, unknown[] | null | undefined>,
  TItem,
> extends FormBaseInputProps<TForm, TName> {
  items?: TItem[];
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  optionLabel?: (item: TItem) => string;
  trackBy?: TrackBy<TItem>;
  children?: ReactNode;
}

export function FormMultiSelect<
  TForm extends FieldValues,
  TName extends FieldPathByValue<TForm, unknown[] | null | undefined>,
  TItem = unknown,
>({
  items,
  placeholder,
  optionLabel,
  disabled,
  loading,
  trackBy = (item) => item as ReturnType<TrackBy<TItem>>,
  children,
  ...inputProps
}: FormMultiSelectProps<TForm, TName, TItem>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, name, value, formId, onChange }) => (
        <SelectProperties
          form={formId}
          inputId={id}
          name={name}
          isLoading={loading}
          placeholder={placeholder ?? "Selecione..."}
        >
          <MultiSelect<TItem>
            disabled={disabled}
            value={(value as TItem[] | null | undefined) ?? []}
            onChange={(values) => onChange(values.map(trackBy))}
          >
            {children ?? (
              <OptionList
                items={items ?? []}
                trackBy={trackBy}
                getOptionLabel={optionLabel}
              />
            )}
          </MultiSelect>
        </SelectProperties>
      )}
    </FormInput>
  );
}
