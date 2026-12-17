import { File, Files, Trash2 } from "lucide-react";
import { useFileInputContext } from "./context";
import { ClearButton, SelectorButton } from "./selectors";
import { getRulesDisplayText } from "@/shared/ui/utils/file";
import { twMerge } from "tailwind-merge";
import type { HTMLAttributes, ReactNode } from "react";

export function SingleLayoutDisplay({ children }: { children: ReactNode }) {
  const { multiple } = useFileInputContext();
  if (multiple) return <></>;
  return <>{children}</>;
}

export function MultipleLayoutDisplay({ children }: { children: ReactNode }) {
  const { multiple } = useFileInputContext();
  if (!multiple) return <></>;
  return <>{children}</>;
}

export function HasItemsDisplay({
  children,
  not = false,
}: {
  children: ReactNode;
  not?: boolean;
}) {
  const { items } = useFileInputContext();
  const show = not ? items.length !== 0 : items.length === 0;
  return show ? <></> : <>{children}</>;
}

export function Description({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      data-testid="file-input-description"
      className={twMerge([
        "mx-auto flex flex-col items-center",
        className ?? "",
      ])}
    />
  );
}

export function Title({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      data-testid="file-input-title"
      className={twMerge([
        "m-2 text-sm leading-4.5 font-medium tracking-wide",
        className ?? "",
      ])}
    />
  );
}

export function RulesDisplay({
  className,
  // Explicitly type displayText as string to fix implicit 'any' error
  children = (displayText: string) => <>{displayText}.</>,
  ...props
}: Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  children?: (displayText: string) => ReactNode;
}) {
  const { formats, maxSize, multiple } = useFileInputContext();

  // Provide fallback values if maxSize or formats are undefined to match utility function expectations
  const displayText = getRulesDisplayText(
    maxSize ?? 0,
    formats ?? [],
    multiple ?? false,
  );

  return (
    <span
      {...props}
      data-testid="file-input-rules"
      className={twMerge([
        "text-[13px] leading-5 tracking-wide",
        className ?? "",
      ])}
    >
      {children(displayText)}
    </span>
  );
}

export function DefaultLayout() {
  const { multiple } = useFileInputContext();
  return (
    <div
      data-testid="file-input-default-layout"
      className="[&>.delete:hover]:text-primary flex items-center [&>.delete]:ml-2 [&>.delete]:cursor-pointer [&>.delete]:border-none [&>.delete]:bg-transparent [&>.delete]:p-0 [&>.delete]:text-slate-400 [&>.file]:ml-2 [&>.file]:text-slate-400"
    >
      <SelectorButton>Selecionar</SelectorButton>
      <HasItemsDisplay>
        {multiple ? (
          <Files
            data-testid="file-input-default-layout-file-multiple"
            className="file"
            size={24}
          />
        ) : (
          <File
            data-testid="file-input-default-layout-file"
            className="file"
            size={24}
          />
        )}

        <ClearButton className="delete">
          <Trash2 size={24} />
        </ClearButton>
      </HasItemsDisplay>
    </div>
  );
}
