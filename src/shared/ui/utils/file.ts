import { GeneralFile } from "@/shared/ui/models/general-file";
import {
  formatByteSize,
  grammaticalConcatenation,
} from "@/shared/ui/utils/string";
import {
  FILE_TYPE_DESCRIPTION,
  FILE_TYPE_EXTENSION,
  type FileType,
  UnknownTypeEnum,
} from "@/shared/ui/models/file-format.enum";

export const parseFileName = (fileName: string) => {
  if (fileName) {
    const parts = fileName.split("/");
    return parts[parts.length - 1];
  }
  return null;
};

function getTypeByExtension(extension: string): FileType {
  const entry = Object.entries(FILE_TYPE_EXTENSION).find(
    (values) => values[1] === extension,
  );
  return entry ? (entry[0] as FileType) : UnknownTypeEnum.UNKNOWN;
}

export function createGeneralFileFromDto({
  fileName,
  filePath,
  extension,
  size,
  downloadUrl,
}: {
  extension: string;
  fileName: string;
  downloadUrl: string;
  size: number;
  filePath?: string;
}) {
  return new GeneralFile({
    downloadUrl,
    name: fileName,
    extension,
    type: getTypeByExtension(extension),
    size,
    filePath,
  });
}

export function createGeneralFileFromFile(file: File) {
  const extension = file.name.split(".")[1];
  return new GeneralFile({
    name: file.name,
    file,
    extension,
    type: getTypeByExtension(extension),
    size: file.size,
  });
}

export const getRulesDisplayText = (
  maxSize: number,
  formats: FileType[],
  isMultiple: boolean,
) => {
  const extensions = formats
    .map((format) => FILE_TYPE_EXTENSION[format])
    .filter((ext): ext is string => Boolean(ext));

  let infos =
    extensions.length > 0
      ? `Formatos ${grammaticalConcatenation(extensions, "ou")}`
      : "Tamanho máximo";

  infos = `${infos} de até ${formatByteSize(maxSize)}`;
  infos = isMultiple ? `${infos} por arquivo` : `${infos}`;
  return infos;
};

export const checkFileType = (target: string, formats: FileType[]): boolean =>
  formats.some((format) => {
    const formatDescription = FILE_TYPE_DESCRIPTION[format];
    if (!formatDescription) return false;

    const [type, subType] = formatDescription.split("/");
    return subType === "*"
      ? target.startsWith(type)
      : target === formatDescription;
  });

export const download = async (file: File) => {
  const element = document.createElement("a");
  element.href = URL.createObjectURL(file);
  element.download = parseFileName(file.name) ?? file.name;
  element.click();
  URL.revokeObjectURL(element.href);
};
