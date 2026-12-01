import { createContext, useContext } from "react";

export interface ModalContextValue {
  visible: boolean;
  close: () => void;
}

export const ModalContext = createContext<ModalContextValue>(
  {} as ModalContextValue,
);
export const TriggerContext = createContext(() => {});

export const useModal = () => useContext(ModalContext);
