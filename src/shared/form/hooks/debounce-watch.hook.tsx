import clone from "lodash/cloneDeep";
import isEqual from "lodash/isEqual";
import { useEffect, useRef, useState } from "react";
import {
  type FieldPath,
  type FieldPathValue,
  type FieldValues,
  useFormContext,
} from "react-hook-form";

export function useDebounceWatch<
  TForm extends FieldValues,
  TName extends FieldPath<TForm> = FieldPath<TForm>,
>(field: TName, delay = 1000) {
  const { watch, getValues } = useFormContext<TForm>();

  const [value, setValue] = useState<FieldPathValue<TForm, TName>>(() =>
    clone(getValues(field)),
  );
  const [isDebouncing, setIsDebouncing] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const committedRef = useRef(value);

  useEffect(() => {
    const { unsubscribe } = watch(() => {
      const next = clone(getValues(field));

      clearTimeout(timerRef.current);

      if (isEqual(next, committedRef.current)) {
        setIsDebouncing(false);
        return;
      }

      setIsDebouncing(true);
      timerRef.current = setTimeout(() => {
        committedRef.current = next;
        setValue(next);
        setIsDebouncing(false);
      }, delay);
    });

    return () => {
      unsubscribe();
      clearTimeout(timerRef.current);
    };
  }, [watch, getValues, field, delay]);

  return { value, isDebouncing };
}
