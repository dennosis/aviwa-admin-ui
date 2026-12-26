import type { ArtistInput } from "@/modules/artist/models/artist";
import { ArtistRepository } from "@/modules/artist/repositories/artist.repository";
import { useRepository } from "@/shared/hooks/repository.hook";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const artistKeys = {
  list: ["artist", "list"],
} as const;

export function useArtists() {
  const repository = useRepository(ArtistRepository);
  return useQuery({
    queryKey: artistKeys.list,
    queryFn: () => repository.listArtists(),
  });
}

/** Cria um artista ou, quando `id` é informado, atualiza o existente. */
export function useSaveArtist(id?: number) {
  const repository = useRepository(ArtistRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ArtistInput) =>
      id === undefined
        ? repository.create(input)
        : repository.update(id, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: artistKeys.list }),
  });
}

export function useDeleteArtist() {
  const repository = useRepository(ArtistRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => repository.delete(id),
    // Invalida tudo porque outros registros, como as artes, citam o artista.
    onSuccess: () => queryClient.invalidateQueries(),
  });
}
