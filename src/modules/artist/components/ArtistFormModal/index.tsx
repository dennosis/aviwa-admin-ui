import { errorMessage } from "@/infra/http/errorMessage";
import { useSaveArtist } from "@/modules/artist/hooks/artist.hook";
import type { Artist, ArtistInput } from "@/modules/artist/models/artist";
import { Form } from "@/shared/form/components/Form";
import { FormTextInput } from "@/shared/form/components/FormTextInput";
import { requiredText } from "@/shared/form/utils/validation";
import { Button } from "@/shared/ui/components/inputs/Button";
import { Modal } from "@/shared/ui/components/modal/Modal";
import { ModalCancelButton } from "@/shared/ui/components/modal/ModalCancelButton";
import { errorToast, successToast } from "@/shared/ui/utils/toast";

interface ArtistFormModalProps {
  visible: boolean;
  /** Artista em edição; omitido na criação. */
  artist?: Artist;
  onClose: () => void;
}

export function ArtistFormModal({
  visible,
  artist,
  onClose,
}: ArtistFormModalProps) {
  return (
    <Modal visible={visible} onClose={onClose}>
      <Modal.Portal>
        <Modal.Content size="lg">
          <Modal.Header>
            <Modal.Title>
              {artist ? "Editar artista" : "Novo artista"}
            </Modal.Title>
          </Modal.Header>
          <ArtistForm artist={artist} onSaved={onClose} />
        </Modal.Content>
      </Modal.Portal>
    </Modal>
  );
}

interface ArtistFormProps {
  artist?: Artist;
  onSaved: () => void;
}

function ArtistForm({ artist, onSaved }: ArtistFormProps) {
  const { mutate: save, isPending } = useSaveArtist(artist?.id);

  const handleSubmit = (values: Partial<ArtistInput>) => {
    // Os campos obrigatórios já foram validados; o Form omite os vazios.
    const input = values as ArtistInput;
    save(
      {
        name: input.name.trim(),
        description: input.description.trim(),
        creativeProcess: input.creativeProcess?.trim() || null,
        address: input.address?.trim() || null,
      },
      {
        onSuccess: () => {
          successToast(
            artist
              ? "Artista atualizado com sucesso."
              : "Artista criado com sucesso.",
          );
          onSaved();
        },
        onError: (error) =>
          errorToast(errorMessage("Não foi possível salvar o artista.", error)),
      },
    );
  };

  return (
    <Form<ArtistInput>
      className="contents"
      defaultValues={{
        name: artist?.name ?? "",
        description: artist?.description ?? "",
        creativeProcess: artist?.creativeProcess ?? "",
        address: artist?.address ?? "",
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
          <FormTextInput<ArtistInput, "name">
            name="name"
            label="Nome"
            rules={requiredText("Informe o nome.")}
          />
          <FormTextInput<ArtistInput, "address">
            name="address"
            label="Endereço"
          />
          <FormTextInput<ArtistInput, "description">
            name="description"
            label="Descrição"
            type="textarea"
            rules={requiredText("Informe a descrição.")}
          />
          <FormTextInput<ArtistInput, "creativeProcess">
            name="creativeProcess"
            label="Processo criativo"
            type="textarea"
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
