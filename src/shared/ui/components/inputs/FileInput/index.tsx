import { type ReactNode, useMemo, useCallback } from "react";
import { FileInputContext } from "./context";
import { DefaultLayout } from "./layout";
import type { FileType } from "@/shared/ui/models/file-format.enum";
import { checkFileType } from "@/shared/ui/utils/file";
import { formatByteSize } from "@/shared/ui/utils/string";
import { isArrayEqual } from "@/shared/ui/utils/array";
import { errorToast } from "@/shared/ui/utils/toast";
import { useNotificationModal } from "@/shared/ui/components/modal/NotificationModalProvider/notification.context";

export interface FileInputProps<K = File> {
  value?: K[] | K;
  onChange: (items: K[] | K | undefined) => void;
  formats?: FileType[];
  confirmActions?: boolean;
  disabled?: boolean;
  maxSize?: number;
  maxCount?: number;
  multiple?: boolean;
  children?: ReactNode;
}

export function FileInput<T = File>({
  value,
  onChange,
  maxCount,
  multiple = false,
  disabled = false,
  confirmActions = false,
  formats = [],
  maxSize = 1024 * 1024 * 1,
  transform,
  children = <DefaultLayout />,
}: FileInputProps<T> & {
  transform?: (file: File) => T;
}) {
  const { showConfirmationModal } = useNotificationModal();

  const maxCountInner = multiple ? maxCount : 1;

  const toArray = useCallback(
    (val: T[] | T) => (Array.isArray(val) ? val : [val]),
    [],
  );

  const items = useMemo(
    () => (value !== undefined ? toArray(value) : []),
    [value, toArray],
  );

  const handleOnChange = useCallback(
    (files: T[] | undefined) => {
      if (files && files.length > 0) {
        onChange(multiple ? files : files[0]);
      } else {
        onChange(undefined);
      }
    },
    [onChange, multiple],
  );

  const handleTransform = useCallback(
    (file: File): T => {
      return (transform?.(file) ?? file) as T;
    },
    [transform],
  );

  const handleValidationFiles = useCallback(
    (files: File[]): File[] => {
      return files.filter(({ name, size, type }) => {
        const checkSize = size <= maxSize;
        const checkType =
          formats.length > 0 ? checkFileType(type, formats) : true;

        if (!checkSize) {
          errorToast(
            <>
              - <b>{name}</b> ultrapassou o tamanho limite de{" "}
              <b>{formatByteSize(maxSize)}</b>.
            </>,
          );
        }

        if (!checkType) {
          errorToast(
            <>
              - <b>{name}</b> formato de arquivo inválido.
            </>,
          );
        }
        return checkSize && checkType;
      });
    },
    [maxSize, formats],
  );

  const handleInsertFiles = useCallback(
    (files: File[], isReset = true) => {
      const transformedFiles =
        handleValidationFiles(files).map(handleTransform);

      if (transformedFiles.length === 0) return;

      const newItems = isReset
        ? transformedFiles.slice(0, maxCountInner)
        : [...items, ...transformedFiles].slice(0, maxCountInner);

      if (isArrayEqual(items, newItems)) return;

      if (confirmActions && items.length > 0 && isReset) {
        return showConfirmationModal({
          title: multiple ? "Alterar arquivos" : "Alterar arquivo",
          content: multiple
            ? "Os arquivos anteriores serão substituídos pelos novos."
            : "O arquivo anterior será substituído pelo novo.",
          textConfirmButton: "Alterar",
          onSucess: () => handleOnChange(newItems),
        });
      }
      handleOnChange(newItems);
    },
    [
      items,
      maxCountInner,
      confirmActions,
      multiple,
      handleValidationFiles,
      handleTransform,
      showConfirmationModal,
      handleOnChange,
    ],
  );

  const handleDeleteItems = useCallback(
    (idxs: number[]) => {
      if (disabled) return;

      const filteredItems = items.filter((_, index) => !idxs.includes(index));

      if (isArrayEqual(items, filteredItems)) return;

      if (confirmActions) {
        showConfirmationModal({
          title: idxs.length > 1 ? "Remover arquivos" : "Remover arquivo",
          content:
            idxs.length > 1
              ? "Tem certeza de que desejar remover os arquivos?"
              : "Tem certeza de que desejar remover o arquivo?",
          textConfirmButton: "Remover",
          onSucess: () => handleOnChange(filteredItems),
        });
      } else {
        handleOnChange(filteredItems);
      }
    },
    [items, disabled, confirmActions, showConfirmationModal, handleOnChange],
  );

  const contextProviderValue = useMemo(
    () => ({
      items,
      disabled,
      formats,
      maxSize,
      multiple,
      maxCount: maxCountInner,
      deleteItems: handleDeleteItems,
      insertFiles: handleInsertFiles,
    }),
    [
      disabled,
      items,
      maxCountInner,
      maxSize,
      formats,
      multiple,
      handleDeleteItems,
      handleInsertFiles,
    ],
  );

  return (
    <FileInputContext.Provider value={contextProviderValue}>
      {children}
    </FileInputContext.Provider>
  );
}
