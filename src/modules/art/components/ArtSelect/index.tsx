import { errorMessage } from "@/infra/http/errorMessage";
import { useArts } from "@/modules/art/hooks/art.hook";
import type { Art } from "@/modules/art/models/art";
import { AsyncOptionList } from "@/shared/ui/components/inputs/Select";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";

/** Opções de artes; use dentro de `FormSelect`, `Select` ou `MultiSelect`. */
export function ArtSelect() {
  const arts = useArts();

  return (
    <SelectProperties
      noOptionsMessage={
        arts.isError
          ? () =>
              errorMessage("Não foi possível carregar as artes.", arts.error)
          : undefined
      }
    >
      <AsyncOptionList<Art>
        items={arts.data}
        isLoading={arts.isLoading}
        trackBy={(art) => art.id}
        getOptionLabel={(art) => art.name}
      />
    </SelectProperties>
  );
}
