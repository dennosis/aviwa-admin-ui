import { useIsFetching, useIsMutating } from "@tanstack/react-query";

export function GlobalActivityIndicator() {
  const isBusy = useIsFetching() + useIsMutating() > 0;
  if (!isBusy) return null;

  return (
    <div
      className="fixed inset-0 z-9999 grid place-items-center bg-white/60"
      role="status"
      aria-live="polite"
    >
      <div className="size-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />
      <span className="sr-only">Carregando...</span>
    </div>
  );
}
