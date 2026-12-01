import { HttpClientContext } from "@/shared/contexts/HttpClientContext";
import type { AxiosInstance } from "axios";
import { useContext, useMemo } from "react";

export const useRepository = <R,>(RepositoryClass: {
  new (httpClient: AxiosInstance): R;
}) => {
  const httpClient = useContext(HttpClientContext);
  return useMemo(() => {
    return new RepositoryClass(httpClient);
  }, [httpClient, RepositoryClass]);
};
