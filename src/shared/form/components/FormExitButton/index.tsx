import { FormExitModal } from "@/shared/form/components/FormExitModal";
import { CButton } from "@coreui/react";
import {
  type ComponentProps,
  type MutableRefObject,
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useFormContext } from "react-hook-form";

interface FormExitButtonProps extends Omit<
  ComponentProps<typeof CButton>,
  "onClick"
> {
  onExit: () => void;
  disableConfirmation?: boolean;
}
export interface FormExitButtonRef {
  exit: () => void;
}

export const FormExitButton = forwardRef(
  (
    {
      onExit,
      children = "Voltar",
      disableConfirmation,
      ...props
    }: FormExitButtonProps,
    ref?: MutableRefObject<HTMLButtonElement>,
  ) => {
    const {
      formState: { isDirty },
    } = useFormContext();
    const [modalVisible, setModalVisible] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);

    const exit = (): void => {
      if (disableConfirmation || !isDirty) {
        onExit();
      } else {
        setModalVisible(true);
      }
    };

    useImperativeHandle(ref, () => buttonRef.current);

    return (
      <>
        <CButton
          ref={buttonRef}
          type="button"
          color="secondary"
          {...props}
          onClick={exit}
        >
          {children}
        </CButton>
        <FormExitModal
          visible={modalVisible}
          onCancel={() => setModalVisible(false)}
          onConfirm={() => {
            setModalVisible(false);
            onExit();
          }}
        />
      </>
    );
  },
);
