import { SelectProperties } from "@/shared/ui/components/inputs/Select/properties";
import { useDebounce } from "@/shared/ui/hooks/debounce.hook";
import { useStableCallback } from "@/shared/ui/hooks/stable-callback";
import { type PropsWithChildren, useState } from "react";
import type { InputActionMeta } from "react-select";

export interface AsyncSearchableOptionsProps {
  onQueryChange: (query: string) => void;
  disabled?: boolean;
  debounceTimeMs?: number;
}

export function AsyncSearchableOptions({
  onQueryChange: emitQueryChange,
  debounceTimeMs = 250,
  disabled = false,
  children,
}: PropsWithChildren<AsyncSearchableOptionsProps>) {
  const [inputValue, setInputValue] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const {
    emit: debouncedQueryChange,
    debouncing,
    reset: resetQuery,
  } = useDebounce(emitQueryChange, debounceTimeMs);

  const updateQuery = useStableCallback((nextValue: string) => {
    setInputValue(nextValue);

    if (disabled) {
      return;
    }

    if (nextValue) {
      debouncedQueryChange(nextValue);
    } else {
      resetQuery("");
    }
  });

  const handleInputChange = useStableCallback(
    (newValue: string, { action }: InputActionMeta) => {
      switch (action) {
        case "input-change":
          updateQuery(newValue);
          break;
        case "input-blur":
          updateQuery("");
          break;
        default:
          break;
      }
    },
  );

  const handleMenuOpen = useStableCallback(() => setMenuOpen(true));
  const handleMenuClose = useStableCallback(() => setMenuOpen(false));

  return (
    <SelectProperties
      isSearchable
      inputValue={menuOpen ? inputValue : ""}
      onMenuOpen={handleMenuOpen}
      onMenuClose={handleMenuClose}
      placeholder="Digite para pesquisar"
      onInputChange={handleInputChange}
      isLoading={debouncing ? true : undefined}
    >
      {children}
    </SelectProperties>
  );
}
