import { OptionList } from "@/shared/ui/components/inputs/Select/option-list";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";

interface EnumOptionsProps<TEnum extends string | number> {
  enum: Record<string, TEnum>;
  descriptions: Record<TEnum, string>;
}

export function EnumOptions<TEnum extends string | number>({
  enum: enumObject,
  descriptions,
}: EnumOptionsProps<TEnum>) {
  const items = Object.values(enumObject);

  return (
    <SelectProperties isSearchable>
      <OptionList
        items={items}
        trackBy={(item) => item}
        getOptionLabel={(item) => descriptions[item]}
      />
    </SelectProperties>
  );
}
