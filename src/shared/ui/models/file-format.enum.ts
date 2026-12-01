export enum ImageTypeEnum {
  JPEG = "JPEG",
  PNG = "PNG",
  GIF = "GIF",
  BMP = "BMP",
  TIFF = "TIFF",
  WEBP = "WEBP",
  IMAGES = "IMAGES",
}

export enum ApplicationTypeEnum {
  DOC = "DOC",
  DOCX = "DOCX",
  PDF = "PDF",
  PPT = "PPT",
  PPTX = "PPTX",
  XLS = "XLS",
  XLSX = "XLSX",
}

export enum TextTypeEnum {
  TXT = "TXT",
  LINK = "LINK",
}

export enum UnknownTypeEnum {
  UNKNOWN = "UNKNOWN",
}

export type FileType =
  | ImageTypeEnum
  | ApplicationTypeEnum
  | TextTypeEnum
  | UnknownTypeEnum;

export const FILE_TYPE_EXTENSION: Partial<Record<FileType, string>> = {
  [ImageTypeEnum.BMP]: "bpm",
  [ImageTypeEnum.GIF]: "gif",
  [ImageTypeEnum.JPEG]: "jpeg",
  [ImageTypeEnum.PNG]: "png",
  [ImageTypeEnum.TIFF]: "tiff",
  [ImageTypeEnum.WEBP]: "webp",
  [ImageTypeEnum.IMAGES]: "imagens",
  [ApplicationTypeEnum.DOC]: "doc",
  [ApplicationTypeEnum.DOCX]: "docx",
  [ApplicationTypeEnum.PDF]: "pdf",
  [ApplicationTypeEnum.PPT]: "ppt",
  [ApplicationTypeEnum.PPTX]: "pptx",
  [ApplicationTypeEnum.XLS]: "xls",
  [ApplicationTypeEnum.XLSX]: "xlsx",
  [TextTypeEnum.TXT]: "txt",
};

export const FILE_TYPE_DESCRIPTION: Partial<Record<FileType, string>> = {
  [ImageTypeEnum.BMP]: "image/bmp",
  [ImageTypeEnum.GIF]: "image/gif",
  [ImageTypeEnum.JPEG]: "image/jpeg",
  [ImageTypeEnum.PNG]: "image/png",
  [ImageTypeEnum.TIFF]: "image/tiff",
  [ImageTypeEnum.WEBP]: "image/webp",
  [ImageTypeEnum.IMAGES]: "image/*",
  [ApplicationTypeEnum.DOC]: "application/msword",
  [ApplicationTypeEnum.DOCX]:
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  [ApplicationTypeEnum.PDF]: "application/pdf",
  [ApplicationTypeEnum.PPT]: "application/vnd.ms-powerpoint",
  [ApplicationTypeEnum.PPTX]:
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  [ApplicationTypeEnum.XLS]: "application/vnd.ms-excel",
  [ApplicationTypeEnum.XLSX]:
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  [TextTypeEnum.TXT]: "text/plain",
};
