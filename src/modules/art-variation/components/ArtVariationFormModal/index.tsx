import { errorMessage } from "@/infra/http/errorMessage";
import { useSaveArtVariation } from "@/modules/art-variation/hooks/art-variation.hook";
import type {
  ArtVariation,
  ArtVariationInput,
} from "@/modules/art-variation/models/art-variation";
import { ArtSelect } from "@/modules/art/components/ArtSelect";
import { useArts } from "@/modules/art/hooks/art.hook";
import type { Art } from "@/modules/art/models/art";
import { Form } from "@/shared/form/components/Form";
import { FormDecimalInput } from "@/shared/form/components/FormDecimalInput";
import { FormIntegerInput } from "@/shared/form/components/FormIntegerInput";
import { FormSelect } from "@/shared/form/components/FormSelect";
import { FormTextInput } from "@/shared/form/components/FormTextInput";
import { requiredText } from "@/shared/form/utils/validation";
import { Button } from "@/shared/ui/components/inputs/Button";
import { Modal } from "@/shared/ui/components/modal/Modal";
import { ModalCancelButton } from "@/shared/ui/components/modal/ModalCancelButton";
import { errorToast, successToast } from "@/shared/ui/utils/toast";

interface ArtVariationFormModalProps {
  visible: boolean;
  /** Variação em edição; omitida na criação. */
  variation?: ArtVariation;
  onClose: () => void;
}

export function ArtVariationFormModal({
  visible,
  variation,
  onClose,
}: ArtVariationFormModalProps) {
  return (
    <Modal visible={visible} onClose={onClose}>
      <Modal.Portal>
        <Modal.Content size="lg">
          <Modal.Header>
            <Modal.Title>
              {variation ? "Editar variação" : "Nova variação"}
            </Modal.Title>
          </Modal.Header>
          <ArtVariationForm variation={variation} onSaved={onClose} />
        </Modal.Content>
      </Modal.Portal>
    </Modal>
  );
}

const optionId = (option: { id: number }) => option.id;

interface ArtVariationFormProps {
  variation?: ArtVariation;
  onSaved: () => void;
}

function ArtVariationForm({ variation, onSaved }: ArtVariationFormProps) {
  const arts = useArts();
  const { mutate: save, isPending } = useSaveArtVariation(variation?.id);

  const handleSubmit = (values: Partial<ArtVariationInput>) => {
    // Os campos obrigatórios já foram validados.
    const input = values as ArtVariationInput;
    save(
      {
        ...input,
        name: input.name.trim(),
        // Sem campo na tela: preserva o vínculo que a variação já tiver.
        artGenerationId: variation?.artGenerationId ?? null,
      },
      {
        onSuccess: () => {
          successToast(
            variation
              ? "Variação atualizada com sucesso."
              : "Variação criada com sucesso.",
          );
          onSaved();
        },
        onError: (error) =>
          errorToast(
            errorMessage("Não foi possível salvar a variação.", error),
          ),
      },
    );
  };

  return (
    <Form<ArtVariationInput>
      className="contents"
      defaultValues={{
        name: variation?.name ?? "",
        width: variation?.width,
        height: variation?.height,
        depth: variation?.depth,
        weight: variation?.weight,
        price: variation?.price,
        artId: variation?.artId,
        artStorageId: variation?.artStorageId,
        manufacturingTime: variation?.manufacturingTime,
        quantityStock: variation?.quantityStock,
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
          <FormTextInput<ArtVariationInput, "name">
            name="name"
            label="Nome"
            rules={requiredText("Informe o nome.")}
          />
          <FormSelect<ArtVariationInput, "artId", Art>
            name="artId"
            label="Arte"
            trackBy={optionId}
            rules={{ required: "Selecione a arte." }}
          >
            <ArtSelect />
          </FormSelect>
          <FormIntegerInput<ArtVariationInput, "artStorageId">
            name="artStorageId"
            label="ID do armazenamento"
            rules={{ required: "Informe o ID do armazenamento." }}
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <FormDecimalInput<ArtVariationInput, "width">
              name="width"
              label="Largura"
              precision={2}
              rules={{ required: "Informe a largura." }}
            />
            <FormDecimalInput<ArtVariationInput, "height">
              name="height"
              label="Altura"
              precision={2}
              rules={{ required: "Informe a altura." }}
            />
            <FormDecimalInput<ArtVariationInput, "depth">
              name="depth"
              label="Profundidade"
              precision={2}
              rules={{ required: "Informe a profundidade." }}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormDecimalInput<ArtVariationInput, "weight">
              name="weight"
              label="Peso"
              precision={3}
              rules={{ required: "Informe o peso." }}
            />
            <FormDecimalInput<ArtVariationInput, "price">
              name="price"
              label="Preço"
              precision={2}
              rules={{ required: "Informe o preço." }}
            />
            <FormIntegerInput<ArtVariationInput, "manufacturingTime">
              name="manufacturingTime"
              label="Tempo de fabricação"
              rules={{ required: "Informe o tempo de fabricação." }}
            />
            <FormIntegerInput<ArtVariationInput, "quantityStock">
              name="quantityStock"
              label="Quantidade em estoque"
              rules={{ required: "Informe a quantidade em estoque." }}
            />
          </div>
          {arts.isError && (
            <p role="alert" className="text-danger text-sm">
              {errorMessage("Não foi possível carregar as artes.", arts.error)}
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
