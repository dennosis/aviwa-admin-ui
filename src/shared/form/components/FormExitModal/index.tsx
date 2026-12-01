import GenericConfirmationModal from '@components/GenericConfirmationModal';

interface FormExitModalProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function FormExitModal({
  visible,
  onConfirm,
  onCancel,
}: FormExitModalProps) {
  return (
    <GenericConfirmationModal
      visible={visible}
      onClose={onCancel}
      title={'Suas alterações não foram salvas'}
      description={
        'Você realizou alterações que ainda não foram salvas, se sair agora você irá perdê-las.'
      }
      actionString={'Sair'}
      onConfirm={onConfirm}
    />
  );
}
