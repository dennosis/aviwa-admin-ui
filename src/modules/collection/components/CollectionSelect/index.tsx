import { errorMessage } from "@/infra/http/errorMessage";
import { useCollections } from "@/modules/collection/hooks/collection.hook";
import type { Collection } from "@/modules/collection/models/collection";
import { AsyncOptionList } from "@/shared/ui/components/inputs/Select";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";

/** Opções de coleções; use dentro de `FormSelect`, `Select` ou `MultiSelect`. */
export function CollectionSelect() {
  const collections = useCollections();

  return (
    <SelectProperties
      noOptionsMessage={
        collections.isError
          ? () =>
              errorMessage(
                "Não foi possível carregar as coleções.",
                collections.error,
              )
          : undefined
      }
    >
      <AsyncOptionList<Collection>
        items={collections.data}
        isLoading={collections.isLoading}
        trackBy={(collection) => collection.id}
        getOptionLabel={(collection) => collection.name}
      />
    </SelectProperties>
  );
}
