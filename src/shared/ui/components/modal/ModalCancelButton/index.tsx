import { useModal } from "@/shared/ui/components/modal/Modal/modal.context";
import { Button } from "@/shared/ui/components/inputs/Button";
import type { PropsWithChildren } from "react";

interface ModalCancelButtonProps {
  variant?: "primary" | "secondary";
}

export function ModalCancelButton({
  variant = "secondary",
  children = "Cancelar",
}: PropsWithChildren<ModalCancelButtonProps>) {
  const { close } = useModal();

  return (
    <Button variant={variant} onClick={close}>
      {children}
    </Button>
  );
}
