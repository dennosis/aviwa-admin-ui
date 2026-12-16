import {
  OptionList,
  type TrackBy,
} from "@/shared/ui/components/inputs/Select/option-list";
import {
  SelectProperties,
  useSelectProperties,
} from "@/shared/ui/components/inputs/Select/properties";
import { AsyncSearchableOptions } from "@/shared/ui/components/inputs/Select/search";
import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import type { Dispatch, SetStateAction } from "react";

export interface PaginatedOptionsProps<TItem> {
  items?: TItem[];
  isLoadingNextPage?: boolean;
  ended?: boolean;
  setSize: Dispatch<SetStateAction<number>>;
  trackBy: TrackBy<TItem>;
  getOptionLabel?: (item: TItem) => string;
  children?: (item: TItem) => string;
}

export function PaginatedOptions<TItem>({
  items = [],
  isLoadingNextPage = false,
  ended = false,
  setSize,
  trackBy,
  getOptionLabel,
  children,
}: PaginatedOptionsProps<TItem>) {
  const selectProperties = useSelectProperties();

  const handleMenuScrollToBottom = useStableCallback(() => {
    if (!isLoadingNextPage && !ended) {
      setSize((currentSize) => currentSize + 1);
    }
  });

  return (
    <SelectProperties
      onMenuScrollToBottom={handleMenuScrollToBottom}
      isLoading={Boolean(selectProperties.isLoading) || isLoadingNextPage}
      isSearchable={Boolean(selectProperties.isSearchable)}
    >
      <OptionList
        items={items}
        trackBy={trackBy}
        getOptionLabel={getOptionLabel ?? children}
      />
    </SelectProperties>
  );
}

export interface SearchablePaginatedOptionsProps<
  TItem,
> extends PaginatedOptionsProps<TItem> {
  query: string;
  onQueryChange: (query: string) => void;
}

export function SearchablePaginatedOptions<TItem>({
  query,
  onQueryChange,
  ended = false,
  ...paginationProps
}: SearchablePaginatedOptionsProps<TItem>) {
  const allItemsLoaded = !query && ended;

  return (
    <AsyncSearchableOptions
      onQueryChange={onQueryChange}
      disabled={allItemsLoaded}
    >
      <PaginatedOptions {...paginationProps} ended={ended} />
    </AsyncSearchableOptions>
  );
}
