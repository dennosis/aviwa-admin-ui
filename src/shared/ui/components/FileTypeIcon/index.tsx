import {
  File,
  FileSpreadsheet,
  FileText,
  Link,
  Presentation,
} from "lucide-react";
import {
  ApplicationTypeEnum,
  type FileType,
  TextTypeEnum,
} from "@/shared/ui/models/file-format.enum";
import styles from "./styles.module.scss";

export function FileTypeIcon({
  type,
  size,
}: {
  type?: FileType;
  size: number;
}) {
  const height = `${size}rem`; // Corrigido o pequeno erro de sintaxe do operador original

  return (
    <div className={styles.icon} style={{ height }}>
      <Icon type={type} size={size} />
    </div>
  );
}

export function Icon({ type, size = 1 }: { type?: FileType; size?: number }) {
  // Ajusta o tamanho proporcionalmente com base no parâmetro size recebido
  const iconSize = `${size}rem`;

  switch (type) {
    case ApplicationTypeEnum.PDF:
      return (
        <FileText
          style={{ width: iconSize, height: iconSize }}
          className="text-red-600"
        />
      );
    case ApplicationTypeEnum.DOC:
    case ApplicationTypeEnum.DOCX:
      return (
        <FileText
          style={{ width: iconSize, height: iconSize }}
          className="text-blue-600"
        />
      );
    case ApplicationTypeEnum.XLS:
    case ApplicationTypeEnum.XLSX:
      return (
        <FileSpreadsheet
          style={{ width: iconSize, height: iconSize }}
          className="text-emerald-600"
        />
      );
    case ApplicationTypeEnum.PPT:
    case ApplicationTypeEnum.PPTX:
      return (
        <Presentation
          style={{ width: iconSize, height: iconSize }}
          className="text-orange-500"
        />
      );
    case TextTypeEnum.TXT:
      return (
        <FileText
          style={{ width: iconSize, height: iconSize }}
          className="text-slate-500"
        />
      );
    case TextTypeEnum.LINK:
      return (
        <Link
          style={{ width: iconSize, height: iconSize }}
          className="text-sky-600"
        />
      );
    default:
      return (
        <File
          style={{ width: iconSize, height: iconSize }}
          className="text-slate-400"
        />
      );
  }
}
