import type { ComponentProps, MouseEvent } from "react";
import { Button } from "@/shared/ui/components/inputs/Button";
import { useFileBlob } from "@/shared/hooks/file-blob.hook";
import { FILE_TYPE_DESCRIPTION } from "@/shared/ui/models/file-format.enum";
import type { GeneralFile } from "@/shared/ui/models/general-file";
import { download } from "@/shared/ui/utils/file";

type FileDownloadButtonProps = Omit<
  ComponentProps<typeof Button>,
  "onClick" | "type"
> & {
  file: GeneralFile;
};

export function FileDownloadButton({
  children,
  file,
  disabled,
  ...props
}: FileDownloadButtonProps) {
  const { mutate, isPending } = useFileBlob({
    onSuccess: (blob) =>
      download(
        new File([blob], file.name, {
          type: FILE_TYPE_DESCRIPTION[file.type] ?? blob.type,
        }),
      ),
  });

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (file.file) {
      download(file.file);
    } else if (file.downloadUrl) {
      mutate(file.downloadUrl);
    }
  };

  return (
    <Button {...props} disabled={disabled || isPending} onClick={handleClick}>
      {children}
    </Button>
  );
}
