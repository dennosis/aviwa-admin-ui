import { errorMessage } from "@/infra/http/errorMessage";
import { useSaveArt } from "@/modules/art/hooks/art.hook";
import type { Art, ArtInput } from "@/modules/art/models/art";
import { ArtistSelect } from "@/modules/artist/components/ArtistSelect";
import { useArtists } from "@/modules/artist/hooks/artist.hook";
import type { Artist } from "@/modules/artist/models/artist";
import { CollectionSelect } from "@/modules/collection/components/CollectionSelect";
import { useCollections } from "@/modules/collection/hooks/collection.hook";
import type { Collection } from "@/modules/collection/models/collection";
import { Form } from "@/shared/form/components/Form";
import { FormIntegerInput } from "@/shared/form/components/FormIntegerInput";
import { FormSelect } from "@/shared/form/components/FormSelect";
import { FormTextInput } from "@/shared/form/components/FormTextInput";
import { requiredText } from "@/shared/form/utils/validation";
import { Button } from "@/shared/ui/components/inputs/Button";
import { Modal } from "@/shared/ui/components/modal/Modal";
import { ModalCancelButton } from "@/shared/ui/components/modal/ModalCancelButton";
import { errorToast, successToast } from "@/shared/ui/utils/toast";

interface ArtFormModalProps {
  visible: boolean;
  /** Arte em edição; omitida na criação. */
  art?: Art;
  onClose: () => void;
}

export function ArtFormModal({ visible, art, onClose }: ArtFormModalProps) {
  return (
    <Modal visible={visible} onClose={onClose}>
      <Modal.Portal>
        <Modal.Content size="lg">
          <Modal.Header>
            <Modal.Title>{art ? "Editar arte" : "Nova arte"}</Modal.Title>
          </Modal.Header>
          <ArtForm art={art} onSaved={onClose} />
        </Modal.Content>
      </Modal.Portal>
    </Modal>
  );
}

const optionId = (option: { id: number }) => option.id;

interface ArtFormProps {
  art?: Art;
  onSaved: () => void;
}

function ArtForm({ art, onSaved }: ArtFormProps) {
  const artists = useArtists();
  const collections = useCollections();
  const { mutate: save, isPending } = useSaveArt(art?.id);

  const handleSubmit = (values: Partial<ArtInput>) => {
    // Os campos obrigatórios já foram validados; o Form omite os vazios.
    const input = values as ArtInput;
    save(
      {
        name: input.name.trim(),
        code: input.code.trim(),
        description: input.description.trim(),
        year: input.year,
        artistId: input.artistId,
        artistCollectionId: input.artistCollectionId ?? null,
      },
      {
        onSuccess: () => {
          successToast(
            art ? "Arte atualizada com sucesso." : "Arte criada com sucesso.",
          );
          onSaved();
        },
        onError: (error) =>
          errorToast(errorMessage("Não foi possível salvar a arte.", error)),
      },
    );
  };

  return (
    <Form<ArtInput>
      className="contents"
      defaultValues={{
        name: art?.name ?? "",
        code: art?.code ?? "",
        description: art?.description ?? "",
        year: art?.year,
        artistId: art?.artistId,
        artistCollectionId: art?.artistCollectionId ?? null,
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
          <FormTextInput<ArtInput, "name">
            name="name"
            label="Nome"
            rules={requiredText("Informe o nome.")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <FormTextInput<ArtInput, "code">
              name="code"
              label="Código"
              rules={requiredText("Informe o código.")}
            />
            <FormIntegerInput<ArtInput, "year">
              name="year"
              label="Ano"
              rules={{ required: "Informe o ano." }}
            />
          </div>
          <FormSelect<ArtInput, "artistId", Artist>
            name="artistId"
            label="Artista"
            trackBy={optionId}
            rules={{ required: "Selecione o artista." }}
          >
            <ArtistSelect />
          </FormSelect>
          <FormSelect<ArtInput, "artistCollectionId", Collection>
            name="artistCollectionId"
            label="Coleção"
            trackBy={optionId}
          >
            <CollectionSelect />
          </FormSelect>
          <FormTextInput<ArtInput, "description">
            name="description"
            label="Descrição"
            type="textarea"
            rules={requiredText("Informe a descrição.")}
          />
          {(artists.isError || collections.isError) && (
            <p role="alert" className="text-danger text-sm">
              {errorMessage(
                "Não foi possível carregar os artistas ou as coleções.",
                artists.error ?? collections.error,
              )}
            </p>
          )}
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
