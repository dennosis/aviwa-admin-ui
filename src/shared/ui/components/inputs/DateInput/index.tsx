import { inputBaseClasses } from "@/shared/ui/components/inputs/input-styles";
//TODO: verificar um compoennte melhor
import { useForkedRef } from "@/shared/ui/hooks/fork-ref.hook";
import {
  DesktopDatePicker,
  DesktopDateTimePicker,
  LocalizationProvider,
  renderTimeViewClock,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { twMerge } from "tailwind-merge";
import { isValid } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  type HTMLAttributes,
  type InputHTMLAttributes,
  type MouseEvent,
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

// Tipagem estrita e explícita para evitar qualquer 'any' e resolver as propriedades do slot
interface DateTextFieldProps extends HTMLAttributes<HTMLDivElement> {
  ownerState?: unknown;
  error?: boolean;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
  InputProps?: {
    ref?: Ref<Element>;
    [key: string]: unknown;
  };
}

const DateTextField = forwardRef<HTMLDivElement, DateTextFieldProps>(
  function DateTextField(
    { InputProps, inputRef, inputProps, error, className, ...rest },
    ref,
  ) {
    // O container é a âncora do popper do MUI
    const containerRef = useForkedRef(ref, InputProps?.ref ?? null);

    return (
      <div ref={containerRef} {...rest}>
        <input
          {...inputProps}
          ref={inputRef}
          type="text"
          className={twMerge(inputBaseClasses, className)}
          aria-invalid={error || undefined}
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
