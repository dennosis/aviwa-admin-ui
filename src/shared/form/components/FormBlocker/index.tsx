import { useFormState } from "react-hook-form";
import { useBlocker } from "react-router";
import { FormExitModal } from "@/shared/form/components/FormExitModal";
import { IGNORE_BLOCKER } from "./constants";

const shouldIgnoreBlocker = (state: unknown): boolean =>
  typeof state === "object" && state !== null && IGNORE_BLOCKER in state;

export function FormBlocker() {
  const { isDirty } = useFormState();

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty &&
      currentLocation.pathname !== nextLocation.pathname &&
      !shouldIgnoreBlocker(nextLocation.state),
  );

  return (
    <FormExitModal
      visible={blocker.state === "blocked"}
      onConfirm={() => blocker.proceed?.()}
      onCancel={() => blocker.reset?.()}
    />
  );
}
