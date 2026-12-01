import { type MutableRefObject, type Ref, useCallback } from "react";

export function useForkedRef<T>(...refs: Ref<T>[]) {
  return useCallback(
    (node: T | null) => {
      for (const ref of refs) {
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as MutableRefObject<T | null>).current = node;
        }
      }
    },
    [...refs],
  );
}
