/** Estilo comum dos campos de formulário, definido com classes do Tailwind. */
export const inputBaseClasses =
  "block w-full rounded-md border border-input-border bg-input-bg px-3 py-1.5 text-inherit transition-[border-color,box-shadow] duration-200 placeholder:text-input-muted focus:border-primary focus:ring-4 focus:ring-primary/25 focus:outline-0 disabled:cursor-not-allowed disabled:bg-input-disabled disabled:opacity-65 aria-invalid:border-danger aria-invalid:focus:ring-danger/25";

/** Estilo comum de checkbox e radio. */
export const inputCheckClasses =
  "m-0 size-4 cursor-[inherit] accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:outline-2 aria-invalid:outline-offset-1 aria-invalid:outline-danger";
