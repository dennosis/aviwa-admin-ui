import { errorMessage } from "@/infra/http/errorMessage";
import { ArtVariationFormModal } from "@/modules/art-variation/components/ArtVariationFormModal";
import {
  useArtVariations,
  useDeleteArtVariation,
} from "@/modules/art-variation/hooks/art-variation.hook";
import type { ArtVariation } from "@/modules/art-variation/models/art-variation";
import { useArts } from "@/modules/art/hooks/art.hook";
import { LayoutListPage } from "@/shared/components/layouts/LayoutListPage";
import { ButtonRow } from "@/shared/ui/components/ButtonRow";
import {
  Column,
  DataTable,
  DataTableScroll,
} from "@/shared/ui/components/DataTable";
import { withLocalSorting } from "@/shared/ui/components/DataTable/extensions/sortable-local";
import { Button } from "@/shared/ui/components/inputs/Button";
import { ConfirmationModal } from "@/shared/ui/components/modal/ConfirmationModal";
import { errorToast, successToast } from "@/shared/ui/utils/toast";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

const ArtVariationTable = withLocalSorting<ArtVariation>(DataTable);

const variationKey = (variation: ArtVariation) => variation.id;

const formatNumber = (value: number) => value.toLocaleString("pt-BR");

const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export function ArtVariationPage() {
  const variations = useArtVariations();
  const arts = useArts();
  const [formModal, setFormModal] = useState<{
    variation?: ArtVariation;
  } | null>(null);
  const [toDelete, setToDelete] = useState<ArtVariation | null>(null);
  const { mutate: deleteVariation, isPending: isDeleting } =
    useDeleteArtVariation();

  const handleDelete = (variation: ArtVariation) =>
    deleteVariation(variation.id, {
      onSuccess: () => successToast("Variação excluída com sucesso."),
      onError: (error) =>
        errorToast(errorMessage("Não foi possível excluir a variação.", error)),
    });

  const renderResults = () => {
    if (variations.isPending) return <div className="p-4">Carregando...</div>;

    if (!variations.data) {
      return (
        <div role="alert" className="flex items-center gap-4 p-4">
          {errorMessage(
            "Não foi possível carregar as variações.",
            variations.error,
          )}
          <Button
            size="small"
            variant="secondary"
            onClick={() => variations.refetch()}
          >
            Tentar novamente
          </Button>
        </div>
      );
    }

    if (!variations.data.length) {
      return <div className="p-4">Nenhum registro encontrado.</div>;
    }

    return (
      <DataTableScroll>
        <ArtVariationTable
          data={variations.data}
          keyProvider={variationKey}
          orderableFields={["name", "price", "quantityStock"]}
        >
          <Column<ArtVariation> field="name" header="Nome" />
          <Column<ArtVariation> field="artId" header="Arte">
            {(variation) =>
              arts.data?.find((art) => art.id === variation.artId)?.name ??
              `#${variation.artId}`
            }
          </Column>
          <Column<ArtVariation> field="dimensions" header="L × A × P">
            {({ width, height, depth }) =>
              [width, height, depth].map(formatNumber).join(" × ")
            }
          </Column>
          <Column<ArtVariation> field="price" header="Preço">
            {(variation) => formatPrice(variation.price)}
          </Column>
          <Column<ArtVariation> field="quantityStock" header="Estoque" />
          <Column<ArtVariation>
            field="actions"
            header={<span className="sr-only">Ações</span>}
            headerProps={{ className: "w-24" }}
          >
            {(variation) => (
              <div className="flex gap-2">
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Editar ${variation.name}`}
                  title="Editar"
                  onClick={() => setFormModal({ variation })}
                >
                  <Pencil aria-hidden className="size-4" />
                </Button>
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Excluir ${variation.name}`}
                  title="Excluir"
                  disabled={isDeleting}
                  onClick={() => setToDelete(variation)}
                >
                  <Trash2 aria-hidden className="size-4" />
                </Button>
              </div>
            )}
          </Column>
        </ArtVariationTable>
      </DataTableScroll>
    );
  };

  return (
    <LayoutListPage>
      <LayoutListPage.Header>Variações de Arte</LayoutListPage.Header>
      <LayoutListPage.Filters>
        <ButtonRow alignment="end">
          <Button onClick={() => setFormModal({})}>
            <Plus aria-hidden className="size-4" />
            Nova variação
          </Button>
        </ButtonRow>
      </LayoutListPage.Filters>
      <LayoutListPage.Results>{renderResults()}</LayoutListPage.Results>
      <ArtVariationFormModal
        visible={!!formModal}
        variation={formModal?.variation}
        onClose={() => setFormModal(null)}
      />
      {toDelete && (
        <ConfirmationModal
          value={{
            title: "Excluir variação",
            content: `Deseja excluir a variação "${toDelete.name}"? Esta ação não pode ser desfeita.`,
            textConfirmButton: "Excluir",
            onSucess: () => handleDelete(toDelete),
          }}
          onModalClose={() => setToDelete(null)}
        />
      )}
    </LayoutListPage>
  );
}
