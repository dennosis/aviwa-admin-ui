import { useBeforeunload } from "react-beforeunload";

export function usePageExitConfirmation(shouldConfirm: boolean) {
  useBeforeunload(
    shouldConfirm ? () => "Suas alterações não foram salvas!" : undefined,
  );
}
