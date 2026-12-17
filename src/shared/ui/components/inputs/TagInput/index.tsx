import { twMerge } from "tailwind-merge";
import { X } from "lucide-react";
import { type ComponentRef, useEffect, useRef } from "react";

interface TagInputProps {
  id?: string;
  placeholder?: string;
  value: string[];
  form?: string;
  disabled?: boolean;
  onChange: (value: string[]) => void;
}

export function TagInput({
  id,
  placeholder,
  value: nullableValue,
  form,
  disabled,
  onChange,
}: TagInputProps) {
  const value = nullableValue ?? [];
  const inputRef = useRef<ComponentRef<"input">>(null);
  const valueMatchInput = inputRef.current?.value === value.at(-1);

  const taggedItems = valueMatchInput ? value.slice(0, -1) : value;

  useEffect(() => {
    if (!valueMatchInput && inputRef.current) {
      inputRef.current.value = "";
    }
  }, [valueMatchInput]);

  const handleInputChange = (newInputValue: string) => {
    onChange(newInputValue ? [...taggedItems, newInputValue] : taggedItems);
  };

  const addTaggedItem = () => {
    const newTaggedItem = inputRef.current?.value;
    if (!newTaggedItem) return;
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    onChange([...taggedItems, newTaggedItem]);
  };

  const removeTaggedItem = (index: number) => {
    if (index < 0) return;
    onChange(taggedItems.slice(0, index).concat(taggedItems.slice(index + 1)));
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const clipboardData =
      event.clipboardData ||
      (window as unknown as { clipboardData?: DataTransfer }).clipboardData;

    if (!clipboardData) return;

    const pastedText = clipboardData.getData("text");
    const pastedWords = pastedText.split(/(\s+|,)/);

    const nonEmptyItems = pastedWords
      .map((item) => item.trim())
      .filter((item) => item !== "" && item !== ",");

    event.preventDefault();

    onChange([...taggedItems, ...nonEmptyItems]);
  };

  return (
    <div
      className={twMerge(
        "border-input-border bg-input-bg flex flex-wrap gap-1 rounded-md border transition-[border-color,box-shadow]",
        "focus-within:border-primary focus-within:ring-primary/25 focus-within:ring-4",
        disabled && "cursor-not-allowed opacity-65",
      )}
    >
      {taggedItems.map((item, index) => (
        <TagItem
          key={`${index}-${item}`}
          value={item}
          onRemove={() => removeTaggedItem(index)}
        />
      ))}
      <input
        id={id}
        type="text"
        form={form}
        onChange={({ target }) => handleInputChange(target.value)}
        onPaste={handlePaste}
        placeholder={!value.length ? placeholder : ""}
        disabled={disabled}
        onKeyDown={(event) => {
          const { key } = event;
          const inputValue = inputRef.current?.value ?? "";
          if ((key === "Enter" || key === "Tab") && inputValue) {
            event.preventDefault();
            addTaggedItem();
          } else if (key === "Backspace" && !inputValue) {
            event.preventDefault();
            removeTaggedItem(taggedItems.length - 1);
          }
        }}
        onBlur={() => addTaggedItem()}
        className="placeholder:text-input-muted min-w-24 grow border-none bg-transparent px-3 py-1.5 text-inherit outline-none disabled:cursor-not-allowed"
        ref={inputRef}
      />
    </div>
  );
}

interface TagItemProps {
  value: string;
  onRemove: () => void;
}

function TagItem({ value, onRemove }: TagItemProps) {
  return (
    <div
      className="flex items-center justify-center rounded-sm bg-white/10 text-[85%]"
      data-testid="tag-item"
    >
      <span className="px-1.5 py-0.5 whitespace-pre select-none">{value}</span>
      <button
        type="button"
        aria-label={`Remover ${value}`}
        className="hover:bg-danger/20 hover:text-danger h-full cursor-pointer rounded-r-sm border-none bg-transparent px-1 py-0.5"
        onClick={() => onRemove()}
      >
        <X size={12} />
      </button>
    </div>
  );
}
