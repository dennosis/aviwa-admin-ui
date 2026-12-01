import { type ReactNode, createContext, useContext } from "react";
import type { ApplicationException } from "@/infra/exceptions/application.exception";

export interface ConfirmationValueProps {
  title?: string;
  content?: ReactNode;
  textConfirmButton?: string;
  hiddenCancelButton?: boolean;
  onSucess: () => void;
  onCancel?: () => void;
}

export interface NotificationContextProps {
  showConfirmationModal: (value: ConfirmationValueProps, key?: string) => void;
  showErrorModal: (error: ApplicationException, key?: string) => void;
}

export const ErrorContext = createContext<NotificationContextProps>(
  {} as NotificationContextProps,
);

export const useNotificationModal = () => useContext(ErrorContext);
