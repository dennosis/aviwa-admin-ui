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
        "flex min-h-[38px] items-center justify-between rounded-[2px] border bg-white transition-shadow",
        isFocused
          ? "border-[#f18a25] shadow-[0_0_6px_rgba(216,85,29,0.15)]"
          : "border-[#c2c2c2] shadow-[0_0_4px_rgba(37,37,37,0.1)] hover:shadow-[0_0_6px_rgba(37,37,37,0.2)]",
        isDisabled &&
          "cursor-not-allowed border-[#c2c2c2] bg-slate-50 opacity-70 shadow-[0_0_4px_rgba(37,37,37,0.1)]",
      ]
        .filter(Boolean)
        .join(" "),

    valueContainer: () =>
      "flex flex-1 flex-wrap items-center gap-1 pl-2 pr-1 py-0.5 [&:not(:focus-within)]:flex-nowrap [&:not(:focus-within)]:overflow-hidden",

    placeholder: () =>
      "min-w-max overflow-hidden text-ellipsis whitespace-nowrap pl-1 text-sm text-slate-400",

    input: () => "m-0 p-0 text-sm text-slate-900",

    indicatorsContainer: () => "flex items-center pr-2 text-slate-500",

    indicatorSeparator: () => "hidden",

    clearIndicator: () =>
      "flex cursor-pointer items-center justify-center p-1 text-slate-400 transition-colors hover:text-slate-700 translate-x-3",

    dropdownIndicator: () =>
      "flex cursor-pointer items-center justify-center p-1 text-slate-400 transition-colors hover:text-slate-700",

    menu: () =>
      "group/menu relative z-[99] mt-1 overflow-hidden rounded border border-slate-200 bg-white shadow-lg",

    menuList: () => "max-h-60 overflow-y-auto py-1",

    menuPortal: () => "z-[10000]",

    option: ({ isFocused, isSelected }) => {
      const isHighlightedSingle = !isFocused && !isMulti && isSelected;

      return [
        "cursor-pointer px-3 py-2 text-[0.9rem] transition-colors select-none",
        "group-hover/menu:[&:not(:hover)]:bg-white",
        isFocused && "bg-[#fdddb1] text-slate-900",
        isHighlightedSingle
          ? "bg-[#f18a25] font-medium text-white"
          : "text-slate-900",
        "hover:bg-[#fdddb1] hover:text-slate-900",
      ]
        .filter(Boolean)
        .join(" ");
    },

    multiValue: () =>
      "flex max-w-[90%] min-w-0 items-center rounded bg-slate-100 text-xs text-slate-800",

    multiValueLabel: () => "truncate px-2 py-0.5 text-xs font-medium",

    multiValueRemove: () =>
      "flex cursor-pointer items-center px-1 py-0.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900",

    noOptionsMessage: () => "px-3 py-2 text-sm text-slate-500",

    loadingMessage: () => "px-3 py-2 text-sm text-slate-500",
  };
}
