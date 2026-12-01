import { useDebounce } from "@/shared/ui/hooks/debounce.hook";
import { useEffect, useState } from "react";

export function useDebounceValue<T>(value: T, delayMs = 1000): T {
  const [currentValue, setCurrentValue] = useState(value);

  const { emit } = useDebounce(setCurrentValue, delayMs);

  useEffect(() => {
    emit(value);
  }, [value, emit]);

  return currentValue;
}
