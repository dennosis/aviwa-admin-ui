import { isEmpty } from "@/shared/ui/utils/values";

export const ignoreEmptyFields = <T extends object>(object: T): Partial<T> =>
  Object.fromEntries(
    Object.entries(object).filter(([, value]) => !isEmpty(value)),
  ) as Partial<T>;
