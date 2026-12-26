import { errorMessage } from "@/infra/http/errorMessage";
import { ArtFormModal } from "@/modules/art/components/ArtFormModal";
import { useDeleteArt, useArts } from "@/modules/art/hooks/art.hook";
import type { Art } from "@/modules/art/models/art";
import { useArtists } from "@/modules/artist/hooks/artist.hook";
import { useCollections } from "@/modules/collection/hooks/collection.hook";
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

const ArtTable = withLocalSorting<Art>(DataTable);

const artKey = (art: Art) => art.id;

const findName = (
  options: { id: number; name: string }[] | undefined,
  id: number,
) => options?.find((option) => option.id === id)?.name ?? `#${id}`;

export function ArtPage() {
  const arts = useArts();
  const artists = useArtists();
  const collections = useCollections();
  const [formModal, setFormModal] = useState<{ art?: Art } | null>(null);
  const [toDelete, setToDelete] = useState<Art | null>(null);
  const { mutate: deleteArt, isPending: isDeleting } = useDeleteArt();

  const handleDelete = (art: Art) =>
    deleteArt(art.id, {
      onSuccess: () => successToast("Arte excluída com sucesso."),
      onError: (error) =>
        errorToast(errorMessage("Não foi possível excluir a arte.", error)),
    });

  const renderResults = () => {
    if (arts.isPending) return <div className="p-4">Carregando...</div>;

    if (!arts.data) {
      return (
        <div role="alert" className="flex items-center gap-4 p-4">
          {errorMessage("Não foi possível carregar as artes.", arts.error)}
          <Button
            size="small"
            variant="secondary"
            onClick={() => arts.refetch()}
          >
            Tentar novamente
          </Button>
        </div>
      );
    }

    if (!arts.data.length) {
      return <div className="p-4">Nenhum registro encontrado.</div>;
    }

    return (
      <DataTableScroll>
        <ArtTable
          data={arts.data}
          keyProvider={artKey}
          orderableFields={["code", "name", "year"]}
        >
          <Column<Art> field="code" header="Código" />
          <Column<Art> field="name" header="Nome" />
          <Column<Art> field="artistId" header="Artista">
            {(art) => findName(artists.data, art.artistId)}
          </Column>
          <Column<Art> field="artistCollectionId" header="Coleção">
            {(art) =>
              art.artistCollectionId === null
                ? "—"
                : findName(collections.data, art.artistCollectionId)
            }
          </Column>
          <Column<Art> field="year" header="Ano" />
          <Column<Art>
            field="actions"
            header={<span className="sr-only">Ações</span>}
            headerProps={{ className: "w-24" }}
          >
            {(art) => (
              <div className="flex gap-2">
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Editar ${art.name}`}
                  title="Editar"
                  onClick={() => setFormModal({ art })}
                >
                  <Pencil aria-hidden className="size-4" />
                </Button>
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Excluir ${art.name}`}
                  title="Excluir"
                  disabled={isDeleting}
                  onClick={() => setToDelete(art)}
                >
                  <Trash2 aria-hidden className="size-4" />
                </Button>
              </div>
            )}
          </Column>
        </ArtTable>
      </DataTableScroll>
    );
  };

  return (
    <LayoutListPage>
      <LayoutListPage.Header>Artes</LayoutListPage.Header>
      <LayoutListPage.Filters>
        <ButtonRow alignment="end">
          <Button onClick={() => setFormModal({})}>
            <Plus aria-hidden className="size-4" />
            Nova arte
          </Button>
        </ButtonRow>
      </LayoutListPage.Filters>
      <LayoutListPage.Results>{renderResults()}</LayoutListPage.Results>
      <ArtFormModal
        visible={!!formModal}
        art={formModal?.art}
        onClose={() => setFormModal(null)}
      />
      {toDelete && (
        <ConfirmationModal
          value={{
            title: "Excluir arte",
            content: `Deseja excluir a arte "${toDelete.name}"? Esta ação não pode ser desfeita.`,
            textConfirmButton: "Excluir",
            onSucess: () => handleDelete(toDelete),
          }}
          onModalClose={() => setToDelete(null)}
        />
      )}
    </LayoutListPage>
  );
}
