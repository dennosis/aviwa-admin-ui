import type { FileType } from "@/shared/ui/models/file-format.enum";

export class GeneralFile {
  public downloadUrl?: string;
  public name: string;
  public file?: File;
  public type: FileType;
  public extension: string;
  public size?: number;
  public filePath?: string;
  constructor({
    name,
    file,
    type,
    extension,
    size,
    filePath,
    downloadUrl,
  }: {
    name: string;
    type: FileType;
    extension: string;
    file?: File;
    downloadUrl?: string;
    size?: number;
    filePath?: string;
  }) {
    this.name = name;
    this.file = file;
    this.type = type;
    this.extension = extension;
    this.downloadUrl = downloadUrl;
    this.size = size;
    this.filePath = filePath;
  }
}
