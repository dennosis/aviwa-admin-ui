import type { SelectOption } from "@/shared/ui/components/inputs/Select/option-list";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";
import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import type { PropsWithChildren } from "react";
import type { Primitive } from "react-hook-form";
import type { SingleValue } from "react-select";

interface SelectProps<TItem> {
  value: TItem | Primitive | null | undefined;
  disabled?: boolean;
  onChange: (value: TItem | null) => void;
}

export function Select<TItem>({
  value,
  disabled,
  onChange,
  children,
}: PropsWithChildren<SelectProps<TItem>>) {
  const handleChange = useStableCallback(
    (selectedOption: SingleValue<unknown>) => {
      const option = selectedOption as SelectOption<TItem> | null | undefined;
      onChange(option?.value ?? null);
    },
  );

  return (
    <SelectProperties
      value={value}
      isMulti={false}
      isDisabled={disabled}
      hideSelectedOptions
      isClearable
      controlShouldRenderValue
      closeMenuOnSelect
      onChange={handleChange}
    >
      {children}
    </SelectProperties>
  );
}
