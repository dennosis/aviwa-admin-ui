import { errorMessage } from "@/infra/http/errorMessage";
import { useArtists } from "@/modules/artist/hooks/artist.hook";
import type { Artist } from "@/modules/artist/models/artist";
import { AsyncOptionList } from "@/shared/ui/components/inputs/Select";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";

/** Opções de artistas; use dentro de `FormSelect`, `Select` ou `MultiSelect`. */
export function ArtistSelect() {
  const artists = useArtists();

  return (
    <SelectProperties
      noOptionsMessage={
        artists.isError
          ? () =>
              errorMessage(
                "Não foi possível carregar os artistas.",
                artists.error,
              )
          : undefined
      }
    >
      <AsyncOptionList<Artist>
        items={artists.data}
        isLoading={artists.isLoading}
        trackBy={(artist) => artist.id}
        getOptionLabel={(artist) => artist.name}
      />
    </SelectProperties>
  );
}
