import { Modal, ModalPortal } from "@/shared/ui/components/modal/Modal";
import { ModalCancelButton } from "@/shared/ui/components/modal/ModalCancelButton";
import type { ConfirmationValueProps } from "@/shared/ui/components/modal/NotificationModalProvider/notification.context";
import { ButtonRow, Spacer } from "@/shared/ui/components/ButtonRow";
import { Button } from "@/shared/ui/components/inputs/Button";

interface ConfirmationModalProps {
  value: ConfirmationValueProps;
  onModalClose: () => void;
}

//TODO: revisar
export function ConfirmationModal({
  value,
  onModalClose,
}: ConfirmationModalProps) {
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
        <Modal.Content size="sm" align="center" className="z-10000">
          <Modal.Header>
            <span className="text-base leading-5.5 font-semibold text-slate-50">
              {title}
            </span>
          </Modal.Header>
          <Modal.Body>
            <span className="text-input-muted text-[13px] leading-5 font-normal">
              {description}
            </span>
          </Modal.Body>
          <Modal.Footer>
            <ButtonRow>
              {!value?.hiddenCancelButton && <ModalCancelButton />}
              <Spacer />
              <Button
                onClick={() => {
                  onModalClose();
                  value.onSucess();
                }}
              >
                {textConfirmButton}
              </Button>
            </ButtonRow>
          </Modal.Footer>
        </Modal.Content>
      </ModalPortal>
    </Modal>
  );
}
