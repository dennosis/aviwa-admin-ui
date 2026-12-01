import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { useRepository } from "@/shared/hooks/repository.hook";
import { FileRepository } from "@/shared/repositories/file.repository";

export function useFileBlob(
  options?: Omit<UseMutationOptions<Blob, Error, string>, "mutationFn">,
) {
  const repository = useRepository(FileRepository);
  return useMutation({
    mutationFn: (url: string) => repository.getFileBlob(url),
    ...options,
  });
}
