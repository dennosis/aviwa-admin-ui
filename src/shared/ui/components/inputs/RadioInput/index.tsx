import { inputCheckClasses } from "@/shared/ui/components/inputs/input-styles";
import { twMerge } from "tailwind-merge";
import { isNil } from "lodash";
import type { ComponentProps, ReactNode } from "react";
import type { Primitive } from "react-hook-form";
import { v4 as uuid } from "uuid";

export interface RadioInputProps<TItem> extends Omit<
  ComponentProps<"input">,
  "value" | "onChange" | "data-testid" | "type" | "children"
> {
  value: TItem | Primitive;
  items: TItem[];
  "data-testid"?: string;
  onChange: (item: TItem) => void;
  trackBy: (item: TItem) => Primitive;
  htmlIdBy?: (item: TItem) => string;
  children: (item: TItem) => ReactNode;
}

export function RadioInput<TItem>({
  items,
  value,
  onChange,
  trackBy,
  htmlIdBy,
  children: getItemLabel,
  "data-testid": testId,
  ...inputProps
}: RadioInputProps<TItem>) {
  const isChecked = (item: TItem): boolean => {
    if (isNil(value)) return false;
    const itemId = String(trackBy(item));
    const valueId =
      typeof value === "object" ? String(trackBy(value)) : String(value);
    return itemId === valueId;
  };

  return (
    <>
      {items.map((item) => {
        const id = htmlIdBy?.(item) ?? uuid();
        return (
          <div
            key={trackBy(item) as string}
            className="flex items-center gap-2"
          >
            <input
              {...inputProps}
              className={twMerge(inputCheckClasses, inputProps.className)}
              id={id}
              type="radio"
              value={trackBy(item) as string}
              checked={isChecked(item)}
              onChange={() => onChange(item)}
              data-testid={`${testId ?? "radio"}[${trackBy(item) as string}]`}
            />
            <label htmlFor={id}>{getItemLabel(item)}</label>
          </div>
        );
      })}
    </>
  );
}
