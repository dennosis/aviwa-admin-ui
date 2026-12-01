import type { FormBaseInputProps } from "@/shared/form/models/props";
import type { ReactElement } from "react";
import type { FieldPath, FieldPathByValue, FieldValues } from "react-hook-form";

type ForwardedProps<TValue, TExtraProps> = FormBaseInputProps<
  Record<string, TValue>,
  FieldPath<Record<string, TValue>>
> &
  TExtraProps;

type ForwardFn<TValue, TExtraProps> = (
  props: ForwardedProps<TValue, TExtraProps>,
) => ReactElement;

export function forwardFormInput<
  TValue = unknown,
  TExtraProps extends object = object,
>(forwardFn: ForwardFn<TValue, TExtraProps>) {
  return function ForwardedFormInput<
    TForm extends FieldValues,
    TName extends FieldPathByValue<TForm, TValue>,
  >(props: FormBaseInputProps<TForm, TName> & TExtraProps) {
    return forwardFn(props as unknown as ForwardedProps<TValue, TExtraProps>);
  };
}
