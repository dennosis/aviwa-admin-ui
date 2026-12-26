import { isAxiosError } from "axios";
import { type ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { ToastContainer } from "react-toastify";
import { environment } from "@/infra/env/environment";
import "react-toastify/dist/ReactToastify.css";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5, // 5 minutos
            refetchOnWindowFocus: false,
            // Erros 4xx não mudam ao repetir; exibe logo em vez de insistir.
            retry: (failureCount, error) => {
              const status = isAxiosError(error)
                ? error.response?.status
                : undefined;
              const isClientError = !!status && status >= 400 && status < 500;
              return !isClientError && failureCount < 1;
            },
          },
        },
      }),
  );

  return (
    <GoogleOAuthProvider clientId={environment.googleClientId}>
      <QueryClientProvider client={queryClient}>
        {children}
        <ToastContainer position="bottom-right" theme="colored" />
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
}
