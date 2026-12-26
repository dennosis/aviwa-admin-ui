import { errorMessage } from "@/infra/http/errorMessage";
import { ArtistFormModal } from "@/modules/artist/components/ArtistFormModal";
import {
  useDeleteArtist,
  useArtists,
} from "@/modules/artist/hooks/artist.hook";
import type { Artist } from "@/modules/artist/models/artist";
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

const ArtistTable = withLocalSorting<Artist>(DataTable);

const artistKey = (artist: Artist) => artist.id;

export function ArtistPage() {
  const artists = useArtists();
  const [formModal, setFormModal] = useState<{ artist?: Artist } | null>(null);
  const [toDelete, setToDelete] = useState<Artist | null>(null);
  const { mutate: deleteArtist, isPending: isDeleting } = useDeleteArtist();

  const handleDelete = (artist: Artist) =>
    deleteArtist(artist.id, {
      onSuccess: () => successToast("Artista excluído com sucesso."),
      onError: (error) =>
        errorToast(errorMessage("Não foi possível excluir o artista.", error)),
    });

  const renderResults = () => {
    if (artists.isPending) return <div className="p-4">Carregando...</div>;

    if (!artists.data) {
      return (
        <div role="alert" className="flex items-center gap-4 p-4">
          {errorMessage(
            "Não foi possível carregar os artistas.",
            artists.error,
          )}
          <Button
            size="small"
            variant="secondary"
            onClick={() => artists.refetch()}
          >
            Tentar novamente
          </Button>
        </div>
      );
    }

    if (!artists.data.length) {
      return <div className="p-4">Nenhum registro encontrado.</div>;
    }

    return (
      <DataTableScroll>
        <ArtistTable
          data={artists.data}
          keyProvider={artistKey}
          orderableFields={["name", "address"]}
        >
          <Column<Artist> field="name" header="Nome" />
          <Column<Artist> field="address" header="Endereço">
            {(artist) => artist.address || "—"}
          </Column>
          <Column<Artist>
            field="description"
            header="Descrição"
            bodyProps={(artist) => ({
              className: "max-w-md truncate",
              title: artist.description,
            })}
          />
          <Column<Artist>
            field="actions"
            header={<span className="sr-only">Ações</span>}
            headerProps={{ className: "w-24" }}
          >
            {(artist) => (
              <div className="flex gap-2">
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Editar ${artist.name}`}
                  title="Editar"
                  onClick={() => setFormModal({ artist })}
                >
                  <Pencil aria-hidden className="size-4" />
                </Button>
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Excluir ${artist.name}`}
                  title="Excluir"
                  disabled={isDeleting}
                  onClick={() => setToDelete(artist)}
                >
                  <Trash2 aria-hidden className="size-4" />
                </Button>
              </div>
            )}
          </Column>
        </ArtistTable>
      </DataTableScroll>
    );
  };

  return (
    <LayoutListPage>
      <LayoutListPage.Header>Artistas</LayoutListPage.Header>
      <LayoutListPage.Filters>
        <ButtonRow alignment="end">
          <Button onClick={() => setFormModal({})}>
            <Plus aria-hidden className="size-4" />
            Novo artista
          </Button>
        </ButtonRow>
      </LayoutListPage.Filters>
      <LayoutListPage.Results>{renderResults()}</LayoutListPage.Results>
      <ArtistFormModal
        visible={!!formModal}
        artist={formModal?.artist}
        onClose={() => setFormModal(null)}
      />
      {toDelete && (
        <ConfirmationModal
          value={{
            title: "Excluir artista",
            content: `Deseja excluir o artista "${toDelete.name}"? Esta ação não pode ser desfeita.`,
            textConfirmButton: "Excluir",
            onSucess: () => handleDelete(toDelete),
          }}
          onModalClose={() => setToDelete(null)}
        />
      )}
    </LayoutListPage>
  );
}
