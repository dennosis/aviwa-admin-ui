import { File, Files, Trash2 } from "lucide-react";
import { useFileInputContext } from "./context";
import { ClearButton, SelectorButton } from "./selectors";
import { getRulesDisplayText } from "@/shared/ui/utils/file";
import { classes } from "@/shared/ui/utils/classes";
import type { HTMLAttributes, ReactNode } from "react";

import styles from "./styles.module.scss";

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
      className={classes([styles.description, className ?? ""])}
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
      className={classes([styles.title, className ?? ""])}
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
      className={classes([styles.rules, className ?? ""])}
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
      className={styles.defaultLayout}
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
