import { useModal } from "@/shared/ui/components/modal/Modal/modal.context";
import type { PropsWithChildren } from "react";

interface ModalCancelButtonProps {
  color?: "primary" | "secondary";
}

export function ModalCancelButton({
  color = "secondary",
  children = "Cancelar",
}: PropsWithChildren<ModalCancelButtonProps>) {
  const { close } = useModal();

  return (
    <button color={color} onClick={close} className="bg-primary btn-base">
      {children}
    </button>
  );
}
