import { errorMessage } from "@/infra/http/errorMessage";
import { CollectionFormModal } from "@/modules/collection/components/CollectionFormModal";
import {
  useCollections,
  useDeleteCollection,
} from "@/modules/collection/hooks/collection.hook";
import type { Collection } from "@/modules/collection/models/collection";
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

const CollectionTable = withLocalSorting<Collection>(DataTable);

const collectionKey = (collection: Collection) => collection.id;

export function CollectionPage() {
  const collections = useCollections();
  const [formModal, setFormModal] = useState<{
    collection?: Collection;
  } | null>(null);
  const [toDelete, setToDelete] = useState<Collection | null>(null);
  const { mutate: deleteCollection, isPending: isDeleting } =
    useDeleteCollection();

  const handleDelete = (collection: Collection) =>
    deleteCollection(collection.id, {
      onSuccess: () => successToast("Coleção excluída com sucesso."),
      onError: (error) =>
        errorToast(errorMessage("Não foi possível excluir a coleção.", error)),
    });

  const renderResults = () => {
    if (collections.isPending) return <div className="p-4">Carregando...</div>;

    if (!collections.data) {
      return (
        <div role="alert" className="flex items-center gap-4 p-4">
          {errorMessage(
            "Não foi possível carregar as coleções.",
            collections.error,
          )}
          <Button
            size="small"
            variant="secondary"
            onClick={() => collections.refetch()}
          >
            Tentar novamente
          </Button>
        </div>
      );
    }

    if (!collections.data.length) {
      return <div className="p-4">Nenhum registro encontrado.</div>;
    }

    return (
      <DataTableScroll>
        <CollectionTable
          data={collections.data}
          keyProvider={collectionKey}
          orderableFields={["name"]}
        >
          <Column<Collection> field="name" header="Nome" />
          <Column<Collection>
            field="description"
            header="Descrição"
            bodyProps={(collection) => ({
              className: "max-w-md truncate",
              title: collection.description,
            })}
          />
          <Column<Collection>
            field="actions"
            header={<span className="sr-only">Ações</span>}
            headerProps={{ className: "w-24" }}
          >
            {(collection) => (
              <div className="flex gap-2">
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Editar ${collection.name}`}
                  title="Editar"
                  onClick={() => setFormModal({ collection })}
                >
                  <Pencil aria-hidden className="size-4" />
                </Button>
                <Button
                  size="small"
                  variant="secondary"
                  aria-label={`Excluir ${collection.name}`}
                  title="Excluir"
                  disabled={isDeleting}
                  onClick={() => setToDelete(collection)}
                >
                  <Trash2 aria-hidden className="size-4" />
                </Button>
              </div>
            )}
          </Column>
        </CollectionTable>
      </DataTableScroll>
    );
  };

  return (
    <LayoutListPage>
      <LayoutListPage.Header>Coleções</LayoutListPage.Header>
      <LayoutListPage.Filters>
        <ButtonRow alignment="end">
          <Button onClick={() => setFormModal({})}>
            <Plus aria-hidden className="size-4" />
            Nova coleção
          </Button>
        </ButtonRow>
      </LayoutListPage.Filters>
      <LayoutListPage.Results>{renderResults()}</LayoutListPage.Results>
      <CollectionFormModal
        visible={!!formModal}
        collection={formModal?.collection}
        onClose={() => setFormModal(null)}
      />
      {toDelete && (
        <ConfirmationModal
          value={{
            title: "Excluir coleção",
            content: `Deseja excluir a coleção "${toDelete.name}"? Esta ação não pode ser desfeita.`,
            textConfirmButton: "Excluir",
            onSucess: () => handleDelete(toDelete),
          }}
          onModalClose={() => setToDelete(null)}
        />
      )}
    </LayoutListPage>
  );
}
