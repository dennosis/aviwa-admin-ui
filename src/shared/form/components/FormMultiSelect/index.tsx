import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { MultiSelect } from "@/shared/ui/components/Select/multi";
import { SelectProperties } from "@/shared/ui/components/Select/properties";
import SelectInput from "@components/SelectInput";
import { identity } from "lodash";
import type { ReactNode } from "react";
import type { FieldPath, FieldPathValue } from "react-hook-form";

type UnwrapArray<A> = A extends unknown[] ? UnwrapArray<A[number]> : A;

type OptionLabelCallback<T> = (item: UnwrapArray<T>) => string;

type FormMultiSelectProps<
  TForm,
  TName extends FieldPath<TForm>,
> = FormBaseInputProps<TForm, TName> & {
  items?: FieldPathValue<TForm, TName>;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  optionLabel?: OptionLabelCallback<FieldPathValue<TForm, TName>>;
  trackBy?: (item: unknown) => unknown;
  children?: ReactNode;
};
export function FormMultiSelect<
  TForm = never,
  TName extends FieldPath<TForm> = FieldPath<TForm>,
>({
  items,
  placeholder,
  optionLabel,
  disabled,
  loading,
  trackBy = identity,
  children,
  ...inputProps
}: FormMultiSelectProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, value, formId, onChange }) => {
        if (children) {
          return (
            <SelectProperties form={formId} inputId={id}>
              <MultiSelect
                disabled={disabled}
                value={value as any}
                onChange={(values) => onChange(values.map(trackBy))}
              >
                {children}
              </MultiSelect>
            </SelectProperties>
          );
        }
        return (
          <SelectInput<any>
            isMulti
            inputId={id}
            sortedBy=""
            form={formId}
            value={(value as any) ?? []}
            onChange={onChange}
            items={items as any[]}
            isDisabled={disabled}
            isLoading={loading}
            placeholder={placeholder || "Selecione..."}
            labelMapper={optionLabel}
          />
        );
      }}
    </FormInput>
  );
}
