import { createPortal } from "react-dom";
import { Modal, ModalPortal } from "@/shared/ui/components/modal/Modal";
import type { ApplicationException } from "@/infra/exceptions/application.exception";
import { TriangleAlert } from "lucide-react";

interface DocumentationErrorModalProps {
  onClose: () => void;
  error?: ApplicationException;
}

export function ErrorModal({ onClose, error }: DocumentationErrorModalProps) {
  const zIndex = 10000;
  const componentTitle = error?.message ?? "Erro interno";
  const componentDescription =
    error?.description ?? "Erro de causa desconhecida";

  return (
    <Modal visible={!!error} onClose={onClose}>
      <ModalPortal>
        {createPortal(
          <div className={`modal-backdrop fade show z-[${zIndex}]`} />,
          document.body,
        )}

        <Modal.Content size="sm" align="center" className={`z-[${zIndex}]`}>
          <Modal.Header>
            <span className="font-['IBM_Plex_Sans',sans-serif] text-[16px] leading-5.5 font-medium">
              {componentTitle}
            </span>
          </Modal.Header>

          <Modal.Body>
            <div className="flex items-center justify-center">
              <div className="flex items-center justify-center rounded-sm bg-[#E5737380] px-1 pt-1.25 pb-[5.18px]">
                <TriangleAlert size={1} color="currentColor" />;
              </div>
            </div>
            <span className="font-['IBM_Plex_Sans',sans-serif] text-[13px] leading-5 font-normal text-[#7A7A7A]">
              {componentDescription}
            </span>
          </Modal.Body>

          <Modal.Footer>
            <button
              type="button"
              className="btn btn-primary w-full"
              data-testid="close-button"
              onClick={onClose}
            >
              Fechar
            </button>
          </Modal.Footer>
        </Modal.Content>
      </ModalPortal>
    </Modal>
  );
}
