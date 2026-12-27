import type { ArtVariationInput } from "@/modules/art-variation/models/art-variation";
import { ArtVariationRepository } from "@/modules/art-variation/repositories/art-variation.repository";
import { useRepository } from "@/shared/hooks/repository.hook";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const artVariationKeys = {
  list: ["art-variation", "list"],
} as const;

export function useArtVariations() {
  const repository = useRepository(ArtVariationRepository);
  return useQuery({
    queryKey: artVariationKeys.list,
    queryFn: () => repository.list(),
  });
}

/** Cria uma variação ou, quando `id` é informado, atualiza a existente. */
export function useSaveArtVariation(id?: number) {
  const repository = useRepository(ArtVariationRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ArtVariationInput) =>
      id === undefined
        ? repository.create(input)
        : repository.update(id, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: artVariationKeys.list }),
  });
}

export function useDeleteArtVariation() {
  const repository = useRepository(ArtVariationRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => repository.delete(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: artVariationKeys.list }),
  });
}
