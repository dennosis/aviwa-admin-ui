import { Modal, ModalPortal } from "@/shared/ui/components/modal/Modal";
import type { ApplicationException } from "@/infra/exceptions/application.exception";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/shared/ui/components/inputs/Button";

interface DocumentationErrorModalProps {
  onClose: () => void;
  error?: ApplicationException;
}

export function ErrorModal({ onClose, error }: DocumentationErrorModalProps) {
  const componentTitle = error?.message ?? "Erro interno";
  const componentDescription =
    error?.description ?? "Erro de causa desconhecida";

  return (
    <Modal visible={!!error} onClose={onClose}>
      <ModalPortal>
        <Modal.Content size="sm" align="center" className="z-10000">
          <Modal.Header>
            <span className="text-base leading-5.5 font-semibold text-slate-50">
              {componentTitle}
            </span>
          </Modal.Header>

          <Modal.Body>
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="bg-danger/20 text-danger flex items-center justify-center rounded-md p-2">
                <TriangleAlert size={24} />
              </div>
              <span className="text-input-muted text-[13px] leading-5 font-normal">
                {componentDescription}
              </span>
            </div>
          </Modal.Body>

          <Modal.Footer>
            <Button
              className="w-full"
              data-testid="close-button"
              onClick={onClose}
            >
              Fechar
            </Button>
          </Modal.Footer>
        </Modal.Content>
      </ModalPortal>
    </Modal>
  );
}
