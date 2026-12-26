import { errorMessage } from "@/infra/http/errorMessage";
import { useSaveCollection } from "@/modules/collection/hooks/collection.hook";
import type {
  Collection,
  CollectionInput,
} from "@/modules/collection/models/collection";
import { Form } from "@/shared/form/components/Form";
import { FormTextInput } from "@/shared/form/components/FormTextInput";
import { requiredText } from "@/shared/form/utils/validation";
import { Button } from "@/shared/ui/components/inputs/Button";
import { Modal } from "@/shared/ui/components/modal/Modal";
import { ModalCancelButton } from "@/shared/ui/components/modal/ModalCancelButton";
import { errorToast, successToast } from "@/shared/ui/utils/toast";

interface CollectionFormModalProps {
  visible: boolean;
  /** Coleção em edição; omitida na criação. */
  collection?: Collection;
  onClose: () => void;
}

export function CollectionFormModal({
  visible,
  collection,
  onClose,
}: CollectionFormModalProps) {
  return (
    <Modal visible={visible} onClose={onClose}>
      <Modal.Portal>
        <Modal.Content size="lg">
          <Modal.Header>
            <Modal.Title>
              {collection ? "Editar coleção" : "Nova coleção"}
            </Modal.Title>
          </Modal.Header>
          <CollectionForm collection={collection} onSaved={onClose} />
        </Modal.Content>
      </Modal.Portal>
    </Modal>
  );
}

interface CollectionFormProps {
  collection?: Collection;
  onSaved: () => void;
}

function CollectionForm({ collection, onSaved }: CollectionFormProps) {
  const { mutate: save, isPending } = useSaveCollection(collection?.id);

  const handleSubmit = (values: Partial<CollectionInput>) => {
    // Os campos obrigatórios já foram validados.
    const input = values as CollectionInput;
    save(
      {
        name: input.name.trim(),
        description: input.description.trim(),
      },
      {
        onSuccess: () => {
          successToast(
            collection
              ? "Coleção atualizada com sucesso."
              : "Coleção criada com sucesso.",
          );
          onSaved();
        },
        onError: (error) =>
          errorToast(errorMessage("Não foi possível salvar a coleção.", error)),
      },
    );
  };

  return (
    <Form<CollectionInput>
      className="contents"
      defaultValues={{
        name: collection?.name ?? "",
        description: collection?.description ?? "",
      }}
      onSubmit={handleSubmit}
      onInvalid={(errors) =>
        errorToast(
          Object.values(errors)[0]?.message ??
            "Verifique os campos informados.",
        )
      }
    >
      <Modal.Body>
        <div className="space-y-4">
          <FormTextInput<CollectionInput, "name">
            name="name"
            label="Nome"
            rules={requiredText("Informe o nome.")}
          />
          <FormTextInput<CollectionInput, "description">
            name="description"
            label="Descrição"
            type="textarea"
            rules={requiredText("Informe a descrição.")}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <ModalCancelButton />
        <Button type="submit" disabled={isPending}>
          Salvar
        </Button>
      </Modal.Footer>
    </Form>
  );
}
