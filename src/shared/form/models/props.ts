import type {
  FieldPath,
  FieldPathValue,
  FieldValues,
  UseControllerProps,
} from "react-hook-form";

export type InputRules<
  TForm extends FieldValues,
  TName extends FieldPath<TForm> = FieldPath<TForm>,
> = Pick<
  NonNullable<UseControllerProps<TForm, TName>["rules"]>,
  | "max"
  | "maxLength"
  | "min"
  | "minLength"
  | "pattern"
  | "required"
  | "validate"
>;

export interface FormBaseInputProps<
  TForm extends FieldValues,
  TName extends FieldPath<TForm> = FieldPath<TForm>,
> {
  name: TName;
  label?: string;
  rules?: InputRules<TForm, TName>;
  shouldUnregister?: boolean;
  defaultValue?: FieldPathValue<TForm, TName>;
  disabled?: boolean;
  onChange?: (value: FieldPathValue<TForm, TName>) => void;
}
