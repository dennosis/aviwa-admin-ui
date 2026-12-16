import {
  OptionList,
  type TrackBy,
} from "@/shared/ui/components/inputs/Select/option-list";
import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";

export interface AsyncOptionListProps<TItem> {
  items?: TItem[];
  isLoading?: boolean;
  trackBy: TrackBy<TItem>;
  getOptionLabel?: (item: TItem) => string;
  children?: (item: TItem) => string;
}

export function AsyncOptionList<TItem>({
  items = [],
  isLoading = false,
  trackBy,
  getOptionLabel,
  children,
}: AsyncOptionListProps<TItem>) {
  return (
    <SelectProperties isLoading={isLoading} isSearchable>
      <OptionList
        items={items}
        trackBy={trackBy}
        getOptionLabel={getOptionLabel ?? children}
      />
    </SelectProperties>
  );
}
