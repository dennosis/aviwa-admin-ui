import type { CollectionInput } from "@/modules/collection/models/collection";
import { CollectionRepository } from "@/modules/collection/repositories/collection.repository";
import { useRepository } from "@/shared/hooks/repository.hook";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const collectionKeys = {
  list: ["collection", "list"],
} as const;

export function useCollections() {
  const repository = useRepository(CollectionRepository);
  return useQuery({
    queryKey: collectionKeys.list,
    queryFn: () => repository.list(),
  });
}

/** Cria uma coleção ou, quando `id` é informado, atualiza a existente. */
export function useSaveCollection(id?: number) {
  const repository = useRepository(CollectionRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CollectionInput) =>
      id === undefined
        ? repository.create(input)
        : repository.update(id, input),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: collectionKeys.list }),
  });
}

export function useDeleteCollection() {
  const repository = useRepository(CollectionRepository);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => repository.delete(id),
    // Invalida tudo porque outros registros, como as artes, citam a coleção.
    onSuccess: () => queryClient.invalidateQueries(),
  });
}
