import { trim } from "lodash";

export const formatByteSize = (size: number, decimals = 2): string => {
  if (!+size) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(size) / Math.log(k));
  return `${Number.parseFloat((size / k ** i).toFixed(dm))}${sizes[i]}`;
};

export const grammaticalConcatenation = (
  list: string[],
  operator = "e",
): string => {
  if (list.length === 0) return "";
  if (list.length === 1) return list[0];
  const lastElement = list.pop();
  return `${list.join(", ")} ${operator} ${lastElement}`;
};

export const normalizeWhitespace = (str: string) => {
  return trim(str?.replace(/[ \t\r\n]+/g, " "));
};

export const removeWhitespace = (str: string) => {
  return str?.replace(/[ \t\r\n]/g, "");
};
