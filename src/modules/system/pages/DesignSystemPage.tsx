import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ApplicationException } from "@/infra/exceptions/application.exception";
import { AdminLayout } from "@/shared/components/layouts/AdminLayout";
import { FormPage } from "@/shared/components/layouts/FormPage";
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
import { BooleanColumn } from "@/shared/ui/components/DataTable/columns/BooleanColumn";
import {
  Column,
  DataTable,
  DataTableScroll,
} from "@/shared/ui/components/DataTable";
import { withLocalSorting } from "@/shared/ui/components/DataTable/extensions/sortable-local";
import { withMultipleSelection } from "@/shared/ui/components/DataTable/extensions/multiple-selection";
import { withSingleSelection } from "@/shared/ui/components/DataTable/extensions/single-selection";
import { InfiniteScroll } from "@/shared/ui/components/InfiniteScroll";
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

interface Person {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
}

const ROLES = ["Admin", "Editor", "Leitor"];

const makePeople = (start: number, count: number): Person[] =>
  Array.from({ length: count }, (_, i) => {
    const id = start + i;
    return {
      id,
      name: `Pessoa ${id}`,
      email: `pessoa${id}@exemplo.com`,
      role: ROLES[id % ROLES.length],
      active: id % 3 !== 0,
    };
  });

const PEOPLE = makePeople(1, 8);

const personKey = (person: Person) => person.id;

const SortableTable = withLocalSorting<Person>(DataTable);
const SelectableTable = withMultipleSelection(DataTable<Person>);
const SingleSelectTable = withSingleSelection(DataTable<Person>);

const statusBadge = (active: boolean) => (
  <span
    className={
      active
        ? "bg-primary/25 rounded-full px-2 py-0.5 text-xs"
        : "bg-input-disabled text-input-muted rounded-full px-2 py-0.5 text-xs"
    }
  >
    {active ? "Ativo" : "Inativo"}
  </span>
);

function TableExamples() {
  const [multiple, setMultiple] = useState<Person[]>([]);
  const [single, setSingle] = useState<Person | null>(null);
  const [infinite, setInfinite] = useState(() => makePeople(1, 20));
  const [loading, setLoading] = useState(false);

  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setInfinite((current) => [
        ...current,
        ...makePeople(current.length + 1, 20),
      ]);
      setLoading(false);
    }, 800);
  };

  return (
    <section className="space-y-6">
      <h2>Tabelas</h2>

      <div className="space-y-2">
        <h3>Básica</h3>
        <DataTableScroll>
          <DataTable data={PEOPLE} keyProvider={personKey}>
            <Column<Person> field="name" header="Nome" />
            <Column<Person> field="email" header="E-mail" />
            <BooleanColumn<Person>
              field="active"
              header="Status"
              truthy={statusBadge(true)}
              falsy={statusBadge(false)}
            />
          </DataTable>
        </DataTableScroll>
      </div>

      <div className="space-y-2">
        <h3>Ordenação local (clique nos cabeçalhos)</h3>
        <DataTableScroll>
          <SortableTable
            data={PEOPLE}
            keyProvider={personKey}
            orderableFields={["name", "role"]}
          >
            <Column<Person> field="name" header="Nome" />
            <Column<Person> field="role" header="Perfil" />
            <Column<Person> field="email" header="E-mail" />
          </SortableTable>
        </DataTableScroll>
      </div>

      <div className="space-y-2">
        <h3>Seleção única</h3>
        <DataTableScroll>
          <SingleSelectTable
            data={PEOPLE}
            keyProvider={personKey}
            value={single}
            onSelectionChange={setSingle}
          >
            <Column<Person> field="name" header="Nome" />
            <Column<Person> field="role" header="Perfil" />
          </SingleSelectTable>
        </DataTableScroll>
        <p className="text-sm">Selecionado: {single?.name ?? "nenhum"}</p>
      </div>

      <div className="space-y-2">
        <h3>Seleção múltipla (somente ativos selecionáveis)</h3>
        <DataTableScroll>
          <SelectableTable
            data={PEOPLE}
            keyProvider={personKey}
            value={multiple}
            onSelectionChange={setMultiple}
            filterSelection={(person) => person.active}
          >
            <Column<Person> field="name" header="Nome" />
            <Column<Person> field="role" header="Perfil" />
            <BooleanColumn<Person>
              field="active"
              header="Status"
              truthy={statusBadge(true)}
              falsy={statusBadge(false)}
            />
          </SelectableTable>
        </DataTableScroll>
        <p className="text-sm">Selecionados: {multiple.length}</p>
      </div>

      <div className="space-y-2">
        <h3>Scroll infinito</h3>
        <DataTableScroll className="h-64">
          <InfiniteScroll disabled={loading} next={loadMore}>
            <DataTable data={infinite} keyProvider={personKey}>
              <Column<Person> field="id" header="#" />
              <Column<Person> field="name" header="Nome" />
              <Column<Person> field="email" header="E-mail" />
            </DataTable>
          </InfiniteScroll>
        </DataTableScroll>
        <p className="text-sm">
          {infinite.length} linhas {loading && "— carregando..."}
        </p>
      </div>
    </section>
  );
}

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
        <FormPage>
          <Form<DesignSystemForm>
            defaultValues={defaultValues as DesignSystemForm}
            onSubmit={(values) => {
              console.log(values);
              setSubmitted(values);
            }}
            onInvalid={(errors) => console.log("invalid", errors)}
          >
            <FormPage.Header>Design System</FormPage.Header>
            <FormPage.Body>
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
                <FormTagInput<DesignSystemForm, "tags">
                  name="tags"
                  label="Tags"
                />
              </section>

              <section className="space-y-4">
                <h2>Data</h2>
                <FormDateInput<DesignSystemForm, "date">
                  name="date"
                  label="Data"
                />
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
            </FormPage.Body>
            <FormPage.Actions>
              <Button type="submit">Enviar</Button>
              <FormResetButton />
            </FormPage.Actions>
          </Form>
        </FormPage>

        <TableExamples />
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
