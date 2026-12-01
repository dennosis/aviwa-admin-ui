import { FormInput } from "@/shared/form/components/FormInput";
import type { FormBaseInputProps } from "@/shared/form/models/props";
import { SelectProperties } from "@/shared/ui/components/Select/properties";
import { Select } from "@/shared/ui/components/Select/select";
import SelectInput from "@components/SelectInput";
import { identity } from "lodash";
import type { ReactNode } from "react";
import type { FieldPath, FieldPathValue } from "react-hook-form";

type FormSelectProps<
  TForm,
  TName extends FieldPath<TForm>,
> = FormBaseInputProps<TForm, TName> & {
  items?: FieldPathValue<TForm, TName>[];
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  optionLabel?: (item: FieldPathValue<TForm, TName>) => string;
  trackBy?: (item: unknown) => FieldPathValue<TForm, TName>;
  children?: ReactNode;
};

const EMPTY_ITEM = Symbol("empty-item");
const EMPTY_LABEL = "\u2007";

export function FormSelect<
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
}: FormSelectProps<TForm, TName>) {
  return (
    <FormInput<TForm, TName> {...inputProps} disabled={disabled}>
      {({ id, value, formId, onChange, name }) => {
        if (children) {
          return (
            <SelectProperties form={formId} inputId={id} name={name}>
              <Select
                value={value}
                onChange={(value) => {
                  onChange(value && trackBy(value));
                }}
                disabled={disabled}
              >
                {children}
              </Select>
            </SelectProperties>
          );
        }

        const selectItems =
          items?.length > 0 ? [EMPTY_ITEM as typeof EMPTY_ITEM, ...items] : [];

        return (
          <SelectInput
            inputId={id}
            sortedBy=""
            form={formId}
            value={value !== null ? value : undefined}
            onChange={onChange}
            items={selectItems}
            isLoading={loading}
            isDisabled={disabled}
            placeholder={placeholder || "Selecionar"}
            valueMapper={(item) => (item === EMPTY_ITEM ? null : item)}
            labelMapper={(item) => {
              if (item === EMPTY_ITEM) {
                return EMPTY_LABEL;
              }
              return optionLabel ? optionLabel(item) : (item as string);
            }}
          />
        );
      }}
    </FormInput>
  );
}
