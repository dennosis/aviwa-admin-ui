import type { ReactNode } from "react";

import { classes } from "@/shared/ui/utils/classes";
import styles from "./styles.module.scss";

interface InputLabelProps {
  htmlFor?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function InputLabel({
  htmlFor,
  required,
  className,
  children,
}: InputLabelProps) {
  return (
    <label htmlFor={htmlFor} className={classes(styles.label, className)}>
      {children} {required && "*"}
    </label>
  );
}
