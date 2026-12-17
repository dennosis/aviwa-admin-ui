import { useDebounceValue } from "@/shared/ui/hooks/debounce-value.hook";
import { twMerge } from "tailwind-merge";
import { X } from "lucide-react";
import {
  type PropsWithChildren,
  useContext,
  useLayoutEffect,
  useState,
} from "react";
import { ModalContext, TriggerContext, useModal } from "./modal.context";

// --- MAPEAMENTOS UTILITÁRIOS COM TAILWIND ---
const sizeClasses: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

const alignClasses: Record<string, string> = {
  start: "items-start pt-12",
  center: "items-center",
  end: "items-end pb-12",
};

export type ModalSize = keyof typeof sizeClasses;
export type ModalAlign = keyof typeof alignClasses;

// --- COMPONENTE PAI: Modal ---
interface ModalProps {
  visible?: boolean;
  onClose?: () => void;
}

export function Modal({
  visible: controlledVisibility,
  onClose,
  children,
}: PropsWithChildren<ModalProps>) {
  const [visible, setVisible] = useState(false);

  return (
    <TriggerContext.Provider value={() => setVisible(true)}>
      <ModalContext.Provider
        value={{
          visible:
            controlledVisibility === undefined ? visible : controlledVisibility,
          close: () => {
            setVisible(false);
            onClose?.();
          },
        }}
      >
        {children}
      </ModalContext.Provider>
    </TriggerContext.Provider>
  );
}

// --- SUBCOMPONENTE: Trigger ---
function ModalTrigger({ children }: PropsWithChildren) {
  const open = useContext(TriggerContext);
  return (
    <div onClick={open} className="contents">
      {children}
    </div>
  );
}
Modal.Trigger = ModalTrigger;

// --- SUBCOMPONENTE: Portal ---
export function ModalPortal({ children }: PropsWithChildren) {
  const { visible } = useModal();
  const mounted = useDebounceValue(visible, 150);

  return <>{mounted || visible ? children : null}</>;
}
Modal.Portal = ModalPortal;

// --- SUBCOMPONENTE: Content ---
interface ModalContentProps {
  className?: string;
  size?: ModalSize;
  align?: ModalAlign;
}

function ModalContent({
  className,
  size = "md",
  align = "center",
  children,
}: PropsWithChildren<ModalContentProps>) {
  const { visible } = useModal();
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !visible) return null;

  return (
    <div
      className={twMerge(
        "fixed inset-0 z-50 flex justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm transition-opacity",
        alignClasses[align],
        className,
      )}
    >
      <div
        className={twMerge(
          "border-input-border bg-input-bg flex w-full flex-col overflow-hidden rounded-xl border text-slate-50 shadow-2xl",
          sizeClasses[size],
        )}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}
Modal.Content = ModalContent;

// --- SUBCOMPONENTE: Header ---
interface ModalHeaderProps {
  closeButton?: boolean;
}

function ModalHeader({
  closeButton = true,
  children,
}: PropsWithChildren<ModalHeaderProps>) {
  const { close } = useModal();
  return (
    <div className="border-input-border flex items-center justify-between border-b px-6 py-4">
      <div className="flex-1">{children}</div>
      {closeButton && (
        <button
          type="button"
          onClick={close}
          className="text-input-muted cursor-pointer rounded-lg border-none bg-transparent p-1 transition-colors hover:bg-white/10 hover:text-slate-50"
          aria-label="Fechar"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
Modal.Header = ModalHeader;

// --- SUBCOMPONENTE: Title ---
function ModalTitle({ children }: PropsWithChildren) {
  return <h6 className="text-lg font-semibold text-slate-50">{children}</h6>;
}
Modal.Title = ModalTitle;

// --- SUBCOMPONENTE: Body ---
function ModalBody({ children }: PropsWithChildren) {
  return (
    <div className="flex-1 overflow-y-auto p-6 text-slate-200">{children}</div>
  );
}
Modal.Body = ModalBody;

// --- SUBCOMPONENTE: Footer ---
function ModalFooter({ children }: PropsWithChildren) {
  return (
    <div className="border-input-border flex items-center justify-end gap-3 border-t bg-black/20 px-6 py-4">
      {children}
    </div>
  );
}
Modal.Footer = ModalFooter;
