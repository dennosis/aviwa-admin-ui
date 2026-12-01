import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import { useRef, useState } from "react";

export function useDebounce<T>(
  providedCallback: (value: T) => void,
  delayMs = 1000,
) {
  const callback = useStableCallback(providedCallback);
  const timerRef = useRef<number | null>(null);
  const [debouncing, setDebouncing] = useState(false);
  const debouncedValueRef = useRef<T>();

  const reset = (value: T) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setDebouncing(false);

    if (value !== debouncedValueRef.current) {
      debouncedValueRef.current = value;
      callback(value);
    }
  };

  const setDebounced = (value: T) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (value === debouncedValueRef.current) {
      setDebouncing(false);
      return;
    }

    setDebouncing(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      reset(value);
    }, delayMs);
  };

  return {
    emit: useStableCallback(setDebounced),
    reset: useStableCallback(reset),
    debouncing,
  };
}
