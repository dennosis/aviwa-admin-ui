import { isAxiosError } from "axios";

/** Item de erro de validação (422) no formato padrão do FastAPI. */
interface ValidationIssue {
  loc?: (string | number)[];
  msg: string;
}

const formatIssue = ({ loc, msg }: ValidationIssue) => {
  const field = loc?.at(-1);
  return field === undefined ? msg : `${field}: ${msg}`;
};

const describe = (error: unknown) => {
  if (!isAxiosError<{ detail?: string | ValidationIssue[] }>(error)) {
    return undefined;
  }
  if (!error.response) return "Sem resposta do servidor.";

  const detail = error.response.data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail.length) {
    return detail.map(formatIssue).join("; ");
  }
  return `Erro ${error.response.status}.`;
};

/** Junta o contexto da operação ao motivo informado pela requisição. */
export function errorMessage(context: string, error: unknown) {
  const reason = describe(error);
  return reason ? `${context} ${reason}` : context;
}
