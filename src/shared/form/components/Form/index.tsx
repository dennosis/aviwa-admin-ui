import {
  type FormEvent,
  type FormHTMLAttributes,
  type ForwardedRef,
  type ReactNode,
  type Ref,
  forwardRef,
  useId,
  useImperativeHandle,
  useMemo,
} from "react";
import { createPortal } from "react-dom";
import {
  type DefaultValues,
  type FieldValues,
  FormProvider,
  type Path,
  type PathValue,
  type SubmitErrorHandler,
  type SubmitHandler,
  type UseFormProps,
  type UseFormReturn,
  useForm,
} from "react-hook-form";
import { useDeepCompareEffect } from "@/shared/form/hooks/deep-compare-memoize.hook";
import { usePageExitConfirmation } from "@/shared/form/hooks/page-exit-confirmation.hook";
import { ignoreEmptyFields } from "@/shared/form/utils/fields";
import { FormConfigContext } from "./form-config.context";

export type FormRef<T extends FieldValues> = UseFormReturn<T>;

type FormProps<T extends FieldValues> = Pick<
  FormHTMLAttributes<HTMLFormElement>,
  "style" | "className"
> & {
  onSubmit: SubmitHandler<Partial<T>>;
  onInvalid?: SubmitErrorHandler<T>;
  form?: UseFormProps<T>;
  restoredValues?: Partial<T>;
  defaultValues?: DefaultValues<T>;
  requireDirtyFields?: boolean;
  confirmExit?: boolean;
  formInHtmlBody?: boolean;
  children: ReactNode;
};

function FormComponent<T extends FieldValues>(
  {
    form: formConfig,
    requireDirtyFields,
    onSubmit,
    onInvalid,
    restoredValues,
    defaultValues,
    confirmExit,
    formInHtmlBody,
    className,
    ...props
  }: FormProps<T>,
  ref: ForwardedRef<FormRef<T>>,
) {
  const formId = useId();

  const form = useForm<T>({
    shouldUnregister: true,
    defaultValues,
    values: defaultValues as T | undefined,
    resetOptions: { keepDirtyValues: true },
    ...formConfig,
  });
  useImperativeHandle(ref, () => form, [form]);

  const { isDirty } = form.formState;

  const config = useMemo(
    () => ({ formId, requireDirtyFields }),
    [formId, requireDirtyFields],
  );

  usePageExitConfirmation(isDirty && !!confirmExit);

  useDeepCompareEffect(() => {
    if (!restoredValues || isDirty) return;

    for (const [key, value] of Object.entries(restoredValues)) {
      form.setValue(key as Path<T>, value as PathValue<T, Path<T>>, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  }, [restoredValues]);

  const handleSubmit = form.handleSubmit((values) => {
    if (requireDirtyFields && !isDirty) return;
    onSubmit(ignoreEmptyFields(values));
  }, onInvalid);

  const onFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.stopPropagation();
    return handleSubmit(event);
  };

  return (
    <FormProvider {...form}>
      <FormConfigContext.Provider value={config}>
        {formInHtmlBody ? (
          <>
            <div className={className} {...props} />
            {createPortal(
              <form id={formId} hidden onSubmit={onFormSubmit} />,
              document.body,
            )}
          </>
        ) : (
          <form
            {...props}
            id={formId}
            className={className}
            onSubmit={onFormSubmit}
          />
        )}
      </FormConfigContext.Provider>
    </FormProvider>
  );
}

export const Form = forwardRef(FormComponent) as <T extends FieldValues>(
  props: FormProps<T> & { ref?: Ref<FormRef<T>> },
) => ReturnType<typeof FormComponent>;
