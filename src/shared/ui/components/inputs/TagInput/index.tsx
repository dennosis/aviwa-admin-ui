import { classes } from "@/shared/ui/utils/classes";
import { X } from "lucide-react";
import { type ComponentRef, useEffect, useRef } from "react";
import styles from "./styles.module.scss";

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
      className={classes(
        "form-control",
        disabled && "disabled",
        styles.inputContainer,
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
        className={styles.input}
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
    <div className={styles.tagItem} data-testid="tag-item">
      <span>{value}</span>
      <button type="button" onClick={() => onRemove()}>
        <X size={0.5} />
      </button>
    </div>
  );
}
