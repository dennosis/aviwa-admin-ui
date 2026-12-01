import { createPortal } from "react-dom";
import { Modal, ModalPortal } from "@/shared/ui/components/modal/Modal";
import { ModalCancelButton } from "@/shared/ui/components/modal/ModalCancelButton";
import type { ConfirmationValueProps } from "@/shared/ui/components/modal/NotificationModalProvider/notification.context";
import { ButtonRow, Spacer } from "@/shared/ui/components/ButtonRow";

interface ConfirmationModalProps {
  value: ConfirmationValueProps;
  onModalClose: () => void;
}

//TODO: revisar
export function ConfirmationModal({
  value,
  onModalClose,
}: ConfirmationModalProps) {
  const zIndex = 10000;
  const title = value?.title ?? "Suas alterações não foram salvas";
  const description =
    value?.content ??
    "Você realizou alterações que ainda não foram salvas, se sair agora você irá perdê-las.";
  const textConfirmButton = value?.textConfirmButton ?? "Sair";

  const onClose = () => {
    onModalClose();
    value?.onCancel?.();
  };

  return (
    <Modal visible={!!value} onClose={onClose}>
      <ModalPortal>
        {createPortal(
          <div className={`modal-backdrop fade show z-[${zIndex}]`} />,
          document.body,
        )}

        <Modal.Content size="sm" align="center" className={`z-[${zIndex}]`}>
          <Modal.Header>
            <span className="text-base leading-5.5 font-semibold">{title}</span>
          </Modal.Header>
          <Modal.Body>
            <span className="text-[13px] leading-5 font-normal text-[#A4A4A4]">
              {description}
            </span>
          </Modal.Body>
          <Modal.Footer>
            <ButtonRow>
              {!value?.hiddenCancelButton && <ModalCancelButton />}
              <Spacer />
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onModalClose();
                  value.onSucess();
                }}
              >
                {textConfirmButton}
              </button>
            </ButtonRow>
          </Modal.Footer>
        </Modal.Content>
      </ModalPortal>
    </Modal>
  );
}
