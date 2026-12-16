import { isEqual } from "lodash";

export const isArrayEqual = <T>(
  array1: T[],
  array2: T[],
  equalityTest: (item1: T, item2: T) => boolean = isEqual,
) => {
  if (array1.length !== array2.length) {
    return false;
  }
  return array1.every((item, index) => equalityTest(item, array2[index]));
};

export function wrapArray<T>(maybeArray: T | T[]): T[] {
  return Array.isArray(maybeArray) ? maybeArray : [maybeArray];
}
