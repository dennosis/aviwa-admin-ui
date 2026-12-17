import { useFileInputContext } from "./context";
import { FILE_TYPE_DESCRIPTION } from "@/shared/ui/models/file-format.enum";
import { twMerge } from "tailwind-merge";
import { range } from "lodash";
import {
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type DragEvent,
  useState,
} from "react";

interface FileInputSelectorProps {
  resetOnInset?: boolean;
  disabled?: boolean;
}

export function SelectorButton({
  disabled,
  resetOnInset = true,
  ...props
}: FileInputSelectorProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "type">) {
  const {
    formats,
    insertFiles,
    multiple = false,
    disabled: disabledInput,
  } = useFileInputContext();

  const disabledButton = disabledInput || disabled;

  const handleClick = () => {
    const picker = document.createElement("input");
    picker.type = "file";
    if (formats && formats.length > 0) {
      picker.accept = formats
        .map((format) => FILE_TYPE_DESCRIPTION[format])
        .join(",");
    }
    picker.multiple = !!multiple;
    picker.addEventListener(
      "change",
      () => {
        if (picker.files) {
          const files = Array.from(picker.files);
          insertFiles?.(files, resetOnInset);
        }
      },
      { once: true },
    );
    picker.click();
  };

  return (
    <button
      {...props}
      type="button"
      disabled={disabledButton}
      data-testid="file-input-selector"
      onClick={handleClick}
    />
  );
}

export function SelectorDropContainer({
  children,
  className,
  disabled,
  resetOnInset = true,
  ...props
}: FileInputSelectorProps & HTMLAttributes<HTMLDivElement>) {
  const { insertFiles, disabled: disabledInput } = useFileInputContext();

  const [dragging, setDragging] = useState(false);

  const disabledContainer = disabledInput || disabled;

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    if (disabledContainer) return;
    event.preventDefault();
    if (event.dataTransfer.files?.length) {
      const files = Array.from<File>(event.dataTransfer.files);
      insertFiles?.(files, resetOnInset);
    }
    setDragging(false);
  };

  function handleDragOver(event: DragEvent<HTMLButtonElement>) {
    if (disabledContainer) return;
    event.preventDefault();
    setDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setDragging(false);
  }

  function handleDragStart(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
  }

  return (
    <div
      {...props}
      data-testid="file-input-drop-container"
      className={twMerge([
        className,
        "border-input-border bg-input-bg relative flex flex-col rounded-md border-2 border-dashed p-6 text-slate-200 shadow-sm transition-colors",
        !disabledContainer && "hover:border-slate-500 hover:shadow-md",
        dragging &&
          !disabledContainer &&
          "border-primary bg-primary/10 text-primary",
        disabledContainer && "text-slate-600",
      ])}
    >
      <SelectorButton
        resetOnInset={resetOnInset}
        disabled={disabledContainer}
        draggable
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="absolute top-0 left-0 m-0 flex size-full cursor-pointer border-none bg-transparent p-0 disabled:cursor-not-allowed"
      />
      {children}
    </div>
  );
}

export function ClearButton({
  disabled,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type">) {
  const {
    disabled: disabledInput,
    deleteItems,
    items = [],
  } = useFileInputContext();

  const disabledButton = disabledInput || disabled;

  return (
    <button
      {...props}
      disabled={disabledButton}
      type="button"
      data-testid="file-input-clear"
      onClick={() => deleteItems?.(range(items.length))}
    />
  );
}
