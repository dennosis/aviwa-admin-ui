import type { ReactNode } from "react";
import { classes } from "@/shared/ui/utils/classes";

interface ButtonRowProps {
  className?: string;
  alignment?: "start" | "center" | "end";
  children: ReactNode;
}

const alignmentMap = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

export function ButtonRow({
  className,
  alignment = "start",
  children,
}: ButtonRowProps) {
  return (
    <div
      className={classes(
        "flex grow flex-wrap gap-4 justify-self-stretch max-[600px]:*:grow max-[600px]:*:basis-32",
        alignmentMap[alignment],
        className ?? "",
      )}
    >
      {children}
    </div>
  );
}

export function Spacer() {
  return <div className="grow max-[600px]:hidden" />;
}
