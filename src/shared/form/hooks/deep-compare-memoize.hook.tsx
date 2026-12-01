import isEqual from "lodash/isEqual";
import {
  type DependencyList,
  type EffectCallback,
  useEffect,
  useRef,
} from "react";

export function useDeepCompareMemoize<T>(value: T): T {
  const ref = useRef(value);

  if (!isEqual(ref.current, value)) {
    ref.current = value;
  }

  return ref.current;
}

export function useDeepCompareEffect(
  callback: EffectCallback,
  dependencies: DependencyList,
): void {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(callback, useDeepCompareMemoize(dependencies));
}
