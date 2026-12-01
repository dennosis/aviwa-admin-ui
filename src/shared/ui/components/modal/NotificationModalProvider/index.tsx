import { ConfirmationModal } from "@/shared/ui/components/modal/ConfirmationModal";
import { ErrorModal } from "@/shared/ui/components/modal/ErrorModal";
import type { ApplicationException } from "@/infra/exceptions/application.exception";
import { omit } from "lodash";
import { type PropsWithChildren, useState } from "react";
import { v4 } from "uuid";
import {
  ErrorContext,
  type ConfirmationValueProps,
} from "./notification.context";

export function NotificationModalProvider({ children }: PropsWithChildren) {
  const [confirmationValues, setConfirmationValues] = useState<
    Record<string, ConfirmationValueProps>
  >({});

  const showConfirmationModal = (
    value: ConfirmationValueProps,
    key?: string,
  ) => {
    const uniqueKey = key ?? v4();
    setConfirmationValues({
      [uniqueKey]: value,
      ...confirmationValues,
    });
  };

  const closeConfirmationModal = (key: string) => {
    setConfirmationValues(omit(confirmationValues, key));
  };

  const [errors, setErrors] = useState<Record<string, ApplicationException>>(
    {},
  );

  const showErrorModal = (error: ApplicationException, key?: string) => {
    const uniqueKey = key ?? v4();
    setErrors({
      [uniqueKey]: error,
      ...errors,
    });
  };

  const closeErrorModal = (key: string) => {
    setErrors(omit(errors, key));
  };

  return (
    <ErrorContext.Provider
      value={{
        showErrorModal,
        showConfirmationModal,
      }}
    >
      {children}
      {Object.keys(confirmationValues).map((key) => {
        return (
          <ConfirmationModal
            key={key}
            value={confirmationValues[key]}
            onModalClose={() => closeConfirmationModal(key)}
          />
        );
      })}
      {Object.keys(errors).map((key) => {
        return (
          <ErrorModal
            key={key}
            error={errors[key]}
            onClose={() => closeErrorModal(key)}
          />
        );
      })}
    </ErrorContext.Provider>
  );
}
