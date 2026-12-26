import type { ArtInput } from "@/modules/art/models/art";
import { ArtRepository } from "@/modules/art/repositories/art.repository";
import { useRepository } from "@/shared/hooks/repository.hook";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const artKeys = {
  list: ["art", "list"],
} as const;

export function useArts() {
  const repository = useRepository(ArtRepository);
  return useQuery({
    queryKey: artKeys.list,
    queryFn: () => repository.list(),
  });
}

/** Cria uma arte ou, quando `id` é informado, atualiza a existente. */
export function useSaveArt(id?: number) {
  const repository = useRepository(ArtRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ArtInput) =>
      id === undefined
        ? repository.create(input)
        : repository.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: artKeys.list }),
  });
}

export function useDeleteArt() {
  const repository = useRepository(ArtRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => repository.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: artKeys.list }),
  });
}
