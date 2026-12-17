import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ApplicationException } from "@/infra/exceptions/application.exception";
import { AdminLayout } from "@/shared/components/layouts/AdminLayout";
import { Form } from "@/shared/form/components/Form";
import { FormCheckboxInput } from "@/shared/form/components/FormCheckboxInput";
import { FormDateInput } from "@/shared/form/components/FormDateInput";
import { FormDecimalInput } from "@/shared/form/components/FormDecimalInput";
import { FormEmailInput } from "@/shared/form/components/FormEmailInput";
import { FormGeneralFileInput } from "@/shared/form/components/FormGeneralFileInput";
import { FormImageInput } from "@/shared/form/components/FormImageInput";
import { FormIntegerInput } from "@/shared/form/components/FormIntegerInput";
import { FormMultiSelect } from "@/shared/form/components/FormMultiSelect";
import { FormPhoneInput } from "@/shared/form/components/FormPhoneInput";
import { FormRadioInput } from "@/shared/form/components/FormRadioInput";
import { FormResetButton } from "@/shared/form/components/FormResetButton";
import { FormSelect } from "@/shared/form/components/FormSelect";
import { FormTagInput } from "@/shared/form/components/FormTagInput";
import { FormTextInput } from "@/shared/form/components/FormTextInput";
import { FormToggleInput } from "@/shared/form/components/FormToggleInput";
import { Button } from "@/shared/ui/components/inputs/Button";
import { Modal, ModalPortal } from "@/shared/ui/components/modal/Modal";
import { ModalCancelButton } from "@/shared/ui/components/modal/ModalCancelButton";
import { NotificationModalProvider } from "@/shared/ui/components/modal/NotificationModalProvider";
import { useNotificationModal } from "@/shared/ui/components/modal/NotificationModalProvider/notification.context";
import type { GeneralFile } from "@/shared/ui/models/general-file";
import type { ImageFile } from "@/shared/ui/models/image-file";

const OPTIONS = ["option1", "option2", "option3", "option4"];

interface DesignSystemForm {
  text: string;
  textarea: string;
  email: string;
  phone: string;
  integer: number;
  decimal: number;
  date: Date | null;
  datetime: Date | null;
  checkbox: boolean;
  toggle: boolean;
  radio: string;
  select: string | null;
  multiSelect: string[];
  tags: string[];
  files: GeneralFile[];
  images: ImageFile[];
}

const defaultValues: Partial<DesignSystemForm> = {
  text: "",
  textarea: "",
  email: "",
  phone: "",
  integer: 42,
  decimal: 33,
  date: null,
  datetime: null,
  checkbox: false,
  toggle: false,
  radio: "option1",
  select: null,
  multiSelect: [],
  tags: [],
};

function ModalExamples() {
  const { showConfirmationModal, showErrorModal } = useNotificationModal();
  const [controlledOpen, setControlledOpen] = useState(false);

  return (
    <section className="space-y-4">
      <h2>Modais</h2>
      <div className="flex flex-wrap gap-2">
        <Modal>
          <Modal.Trigger>
            <Button type="button">Modal simples</Button>
          </Modal.Trigger>
          <ModalPortal>
            <Modal.Content size="md">
              <Modal.Header>
                <Modal.Title>Título do modal</Modal.Title>
              </Modal.Header>
              <Modal.Body>Conteúdo de exemplo do modal.</Modal.Body>
              <Modal.Footer>
                <ModalCancelButton />
              </Modal.Footer>
            </Modal.Content>
          </ModalPortal>
        </Modal>

        <Button type="button" onClick={() => setControlledOpen(true)}>
          Modal controlado (lg)
        </Button>
        <Modal
          visible={controlledOpen}
          onClose={() => setControlledOpen(false)}
        >
          <ModalPortal>
            <Modal.Content size="lg" align="start">
              <Modal.Header>
                <Modal.Title>Modal controlado</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                Aberto via estado externo, tamanho lg, alinhado ao topo.
              </Modal.Body>
              <Modal.Footer>
                <ModalCancelButton />
              </Modal.Footer>
            </Modal.Content>
          </ModalPortal>
        </Modal>

        <Button
          type="button"
          onClick={() =>
            showConfirmationModal({
              title: "Confirmar ação",
              content: "Tem certeza que deseja continuar?",
              textConfirmButton: "Confirmar",
              onSucess: () => console.log("confirmado"),
              onCancel: () => console.log("cancelado"),
            })
          }
        >
          Modal de confirmação
        </Button>

        <Button
          type="button"
          onClick={() =>
            showErrorModal(
              new ApplicationException(
                "Não foi possível salvar",
                "Ocorreu um erro ao salvar os dados. Tente novamente.",
              ),
            )
          }
        >
          Modal de erro
        </Button>
      </div>
    </section>
  );
}

function ActivityIndicatorExample() {
  const mutation = useMutation({
    mutationFn: () => new Promise((resolve) => setTimeout(resolve, 3000)),
  });

  return (
    <section className="space-y-4">
      <h2>Global Activity Indicator</h2>
      <p className="text-sm">
        Ativo enquanto houver queries/mutations em andamento (3s neste exemplo).
      </p>
      <Button
        type="button"
        disabled={mutation.isPending}
        onClick={() => mutation.mutate()}
      >
        Simular carregamento
      </Button>
    </section>
  );
}

export function DesignSystemPage() {
  const [submitted, setSubmitted] = useState<unknown>(null);

  return (
    <AdminLayout>
      <NotificationModalProvider>
        <h1>Design System</h1>
        <Form<DesignSystemForm>
          className="space-y-4"
          defaultValues={defaultValues as DesignSystemForm}
          onSubmit={(values) => {
            console.log(values);
            setSubmitted(values);
          }}
          onInvalid={(errors) => console.log("invalid", errors)}
        >
          <section className="space-y-4">
            <h2>Texto</h2>
            <FormTextInput<DesignSystemForm, "text">
              name="text"
              label="Texto"
              rules={{ required: "Campo obrigatório" }}
            />
            <FormTextInput<DesignSystemForm, "textarea">
              name="textarea"
              label="Texto longo"
              type="textarea"
              maxLength={200}
            />
            <FormEmailInput<DesignSystemForm, "email">
              name="email"
              label="E-mail"
              rules={{ required: "Campo obrigatório" }}
            />
            <FormPhoneInput<DesignSystemForm, "phone">
              name="phone"
              label="Telefone"
            />
            <FormIntegerInput<DesignSystemForm, "integer">
              name="integer"
              label="Inteiro"
            />
            <FormDecimalInput<DesignSystemForm, "decimal">
              name="decimal"
              label="Decimal"
              precision={2}
            />
            <FormTagInput<DesignSystemForm, "tags"> name="tags" label="Tags" />
          </section>

          <section className="space-y-4">
            <h2>Data</h2>
            <FormDateInput<DesignSystemForm, "date"> name="date" label="Data" />
            <FormDateInput<DesignSystemForm, "datetime">
              name="datetime"
              label="Data e hora"
              mode="datetime"
            />
          </section>

          <section className="space-y-4">
            <h2>Seleção</h2>
            <FormCheckboxInput<DesignSystemForm, "checkbox">
              name="checkbox"
              label="Checkbox"
              trueAs={true}
              falseAs={false}
            />
            <FormToggleInput<DesignSystemForm, "toggle">
              name="toggle"
              label="Toggle"
              trueAs={true}
              falseAs={false}
            />
            <FormRadioInput<DesignSystemForm, "radio", string>
              name="radio"
              label="Radio"
              items={OPTIONS}
              trackBy={(item) => item}
            >
              {(item) => item}
            </FormRadioInput>
            <FormSelect<DesignSystemForm, "select", string>
              name="select"
              label="Select"
              items={OPTIONS}
              rules={{ required: "Campo obrigatório" }}
            />
            <FormMultiSelect<DesignSystemForm, "multiSelect", string>
              name="multiSelect"
              label="Multi Select"
              items={OPTIONS}
            />
          </section>

          <section className="space-y-4">
            <h2>Arquivos</h2>
            <FormGeneralFileInput<DesignSystemForm, "files">
              name="files"
              label="Arquivos"
              multiple
            />
            <FormImageInput<DesignSystemForm, "images">
              name="images"
              label="Imagens"
              multiple
            />
          </section>

          <div className="flex gap-2">
            <Button type="submit">Enviar</Button>
            <FormResetButton />
          </div>
        </Form>

        <ModalExamples />
        <ActivityIndicatorExample />

        {submitted !== null && (
          <pre className="mt-4 text-sm">
            {JSON.stringify(submitted, null, 2)}
          </pre>
        )}
      </NotificationModalProvider>
    </AdminLayout>
  );
}
