import { inputBaseClasses } from "@/shared/ui/components/inputs/input-styles";
//TODO: verificar um compoennte melhor
import { useForkedRef } from "@/shared/ui/hooks/fork-ref.hook";
import {
  DesktopDatePicker,
  DesktopDateTimePicker,
  LocalizationProvider,
  Unstable_PickersSectionList as PickersSectionList,
  renderTimeViewClock,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { twMerge } from "tailwind-merge";
import { isValid } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  type ClipboardEventHandler,
  type ComponentProps,
  type FocusEventHandler,
  type FormEventHandler,
  type InputHTMLAttributes,
  type KeyboardEventHandler,
  type MouseEvent,
  type MouseEventHandler,
  type Ref,
  forwardRef,
  useState,
} from "react";

export type DateInputMode = "date" | "datetime";

interface DateInputProps extends Pick<
  InputHTMLAttributes<HTMLInputElement>,
  "onKeyDown" | "onBlur" | "form" | "id" | "name" | "disabled" | "placeholder"
> {
  mode?: DateInputMode;
  value?: Date | null;
  onChange: (value: Date | null) => void;
  minDate?: Date;
  maxDate?: Date;
  invalid?: boolean;
  inputRef?: Ref<HTMLInputElement>;
  "data-testid"?: string;
}

// Campo baseado em PickersSectionList (estrutura exigida pelo MUI X v9)
type SectionListProps = ComponentProps<typeof PickersSectionList>;

interface DateTextFieldProps
  extends Pick<
    SectionListProps,
    "elements" | "sectionListRef" | "contentEditable"
  > {
  error?: boolean;
  disabled?: boolean;
  className?: string;
  id?: string;
  name?: string;
  value?: string;
  tabIndex?: number;
  inputRef?: Ref<HTMLInputElement>;
  InputProps?: { ref?: Ref<Element> };
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
  onChange?: InputHTMLAttributes<HTMLInputElement>["onChange"];
  onClick?: MouseEventHandler<HTMLDivElement>;
  onMouseDown?: MouseEventHandler<HTMLDivElement>;
  onInput?: FormEventHandler<HTMLDivElement>;
  onPaste?: ClipboardEventHandler<HTMLDivElement>;
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
  onFocus?: FocusEventHandler<HTMLDivElement>;
  onBlur?: FocusEventHandler<HTMLDivElement>;
  "data-testid"?: string;
}

const DateTextField = forwardRef<HTMLDivElement, DateTextFieldProps>(
  function DateTextField(
    {
      elements,
      sectionListRef,
      contentEditable,
      error,
      disabled,
      className,
      id,
      name,
      value,
      tabIndex,
      inputRef,
      inputProps,
      InputProps,
      onChange,
      onClick,
      onMouseDown,
      onInput,
      onPaste,
      onKeyDown,
      onFocus,
      onBlur,
      "data-testid": testId,
    },
    ref,
  ) {
    // O container é a âncora do popper do MUI
    const containerRef = useForkedRef(ref, InputProps?.ref ?? null);

    return (
      <div
        ref={containerRef}
        data-testid={testId}
        aria-invalid={error || undefined}
        aria-disabled={disabled || undefined}
        className={twMerge(
          inputBaseClasses,
          "flex items-center focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/25",
          error && "border-danger focus-within:ring-danger/25",
          className,
        )}
        onClick={onClick}
        onMouseDown={onMouseDown}
      >
        <PickersSectionList
          sectionListRef={sectionListRef}
          elements={elements}
          contentEditable={contentEditable}
          tabIndex={tabIndex}
          onInput={onInput}
          onPaste={onPaste}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
          onBlur={onBlur}
          className="flex w-full outline-0"
        />
        <input
          {...inputProps}
          ref={inputRef}
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-hidden="true"
          tabIndex={-1}
          className="sr-only"
        />
      </div>
    );
  },
);

export function DateInput({
  mode = "date",
  value,
  onChange,
  onKeyDown,
  onBlur,
  minDate,
  maxDate,
  invalid,
  inputRef,
  disabled,
  ...fieldProps
}: DateInputProps) {
  const [open, setOpen] = useState(false);
  const Picker = mode === "date" ? DesktopDatePicker : DesktopDateTimePicker;

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ptBR}>
      <Picker
        value={value ?? null}
        open={open}
        closeOnSelect
        minDate={minDate}
        maxDate={maxDate}
        disabled={disabled}
        inputRef={inputRef}
        slots={{ textField: DateTextField }}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        onChange={(date) => onChange(date && isValid(date) ? date : null)}
        viewRenderers={{
          hours: renderTimeViewClock,
          minutes: renderTimeViewClock,
          seconds: renderTimeViewClock,
        }}
        slotProps={{
          textField: {
            ...fieldProps,
            onKeyDown,
            onBlur,
            error: invalid,
            onMouseDown: ({ target }: MouseEvent<HTMLElement>) => {
              if (document.activeElement !== target) setOpen(true);
            },
          },
        }}
      />
    </LocalizationProvider>
  );
}
