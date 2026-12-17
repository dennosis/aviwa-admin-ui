import type { ClassNamesConfig, GroupBase } from "react-select";

export function getTailwindSelectClassNames<
  TOption = unknown,
  IsMulti extends boolean = boolean,
  TGroup extends GroupBase<TOption> = GroupBase<TOption>,
>(isMulti = false): ClassNamesConfig<TOption, IsMulti, TGroup> {
  return {
    container: () =>
      "group relative w-full [&:has(:disabled)_input]:cursor-not-allowed [&:only-child_input]:w-[200%] [&_input]:!border-0 [&_input]:!shadow-none [&_input]:w-full",

    control: ({ isFocused, isDisabled }) =>
      [
        "flex min-h-[38px] items-center justify-between rounded-md border bg-input-bg transition-[border-color,box-shadow]",
        isFocused
          ? "border-primary ring-4 ring-primary/25"
          : "border-input-border hover:border-slate-500",
        isDisabled &&
          "cursor-not-allowed border-input-border bg-input-disabled opacity-65",
      ]
        .filter(Boolean)
        .join(" "),

    valueContainer: () =>
      "flex flex-1 flex-wrap items-center gap-1 pl-2 pr-1 py-0.5 [&:not(:focus-within)]:flex-nowrap [&:not(:focus-within)]:overflow-hidden",

    placeholder: () =>
      "min-w-max overflow-hidden text-ellipsis whitespace-nowrap pl-1 text-sm text-input-muted",

    input: () => "m-0 p-0 text-sm text-slate-50",

    indicatorsContainer: () => "flex items-center pr-2 text-input-muted",

    indicatorSeparator: () => "hidden",

    clearIndicator: () =>
      "flex cursor-pointer items-center justify-center p-1 text-input-muted transition-colors hover:text-slate-50 translate-x-3",

    dropdownIndicator: () =>
      "flex cursor-pointer items-center justify-center p-1 text-input-muted transition-colors hover:text-slate-50",

    menu: () =>
      "group/menu relative z-[99] mt-1 overflow-hidden rounded-md border border-input-border bg-input-bg shadow-lg",

    menuList: () => "max-h-60 overflow-y-auto py-1",

    menuPortal: () => "z-[10000]",

    option: ({ isFocused, isSelected }) => {
      const isHighlightedSingle = !isFocused && !isMulti && isSelected;

      return [
        "cursor-pointer px-3 py-2 text-[0.9rem] transition-colors select-none",
        "group-hover/menu:[&:not(:hover)]:bg-transparent",
        isFocused && "bg-primary/25 text-slate-50",
        isHighlightedSingle
          ? "bg-primary font-medium text-primary-text"
          : "text-slate-50",
        "hover:bg-primary/25 hover:text-slate-50",
      ]
        .filter(Boolean)
        .join(" ");
    },

    multiValue: () =>
      "flex max-w-[90%] min-w-0 items-center rounded bg-white/10 text-xs text-slate-100",

    multiValueLabel: () => "truncate px-2 py-0.5 text-xs font-medium",

    multiValueRemove: () =>
      "flex cursor-pointer items-center px-1 py-0.5 text-input-muted hover:bg-danger/20 hover:text-danger",

    noOptionsMessage: () => "px-3 py-2 text-sm text-input-muted",

    loadingMessage: () => "px-3 py-2 text-sm text-input-muted",
  };
}
