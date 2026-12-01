import { createContext, useContext } from "react";
import type { FileType } from "@/shared/ui/models/file-format.enum";

interface FileInputContextProps<K = unknown> {
  items: K[];
  disabled?: boolean;
  formats?: FileType[];
  maxSize?: number;
  maxCount?: number;
  multiple?: boolean;
  deleteItems?: (idxs: number[]) => void;
  insertFiles?: (files: File[], isReset?: boolean) => void;
}

export const FileInputContext = createContext<FileInputContextProps<unknown>>({
  items: [],
});

export const useFileInputContext = <K = unknown,>() =>
  useContext(FileInputContext) as FileInputContextProps<K>;
