import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import "./global-activity-indicator.css";

export function GlobalActivityIndicator() {
  const isBusy = useIsFetching() + useIsMutating() > 0;
  if (!isBusy) return null;

  return (
    <div className="global-activity-indicator" role="status" aria-live="polite">
      <div className="spinner" />
      <span className="visually-hidden">Carregando...</span>
    </div>
  );
}
