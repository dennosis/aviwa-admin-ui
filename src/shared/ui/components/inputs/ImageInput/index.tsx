import {
  FileInput,
  type FileInputProps,
} from "@/shared/ui/components/inputs/FileInput";
import { Items } from "@/shared/ui/components/inputs/FileInput/items";
import {
  Description,
  HasItemsDisplay,
  MultipleLayoutDisplay,
  RulesDisplay,
  SingleLayoutDisplay,
  Title,
} from "@/shared/ui/components/inputs/FileInput/layout";
import { SelectorDropContainer } from "@/shared/ui/components/inputs/FileInput/selectors";
import { FullScreenImage } from "@/shared/ui/components/FullScreenImage";
import { ImageTypeEnum } from "@/shared/ui/models/file-format.enum";
import { ImageFile } from "@/shared/ui/models/image-file";
import { X, FileUp } from "lucide-react";

export interface ImageInputProps extends FileInputProps<ImageFile> {
  formats?: ImageTypeEnum[];
}

export function ImageInput({
  formats = [ImageTypeEnum.IMAGES],
  children = (
    <>
      <ImageInputSingleLayout />
      <ImageInputMultipleLayout />
    </>
  ),
  ...props
}: ImageInputProps) {
  return (
    <FileInput<ImageFile>
      {...props}
      formats={formats}
      transform={(file) =>
        new ImageFile({
          name: file.name,
          url: URL.createObjectURL(file),
          file,
        })
      }
    >
      {children}
    </FileInput>
  );
}

export function ImagePreview({
  url,
  name,
  onDelete,
  disabled,
}: {
  url: string;
  name?: string;
  onDelete?: () => void;
  disabled: boolean;
}) {
  return (
    <div className="flex flex-col items-center in-data-slider:m-2">
      <div className="relative flex max-h-[200px] w-[200px] max-w-[200px]">
        <FullScreenImage src={url} alt={name ?? "Imagem"} />
        {!disabled && (
          <button
            data-testid={`image-preview-delete-[${name}]`}
            className="hover:border-primary hover:text-primary absolute top-1.5 right-1.5 flex size-6 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white p-0 text-slate-500"
            onClick={(event) => {
              event.stopPropagation();
              onDelete?.();
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>
      {name !== undefined && (
        <span className="text-xs text-slate-400">{name}</span>
      )}
    </div>
  );
}

function ImageInputSingleLayout() {
  return (
    <SingleLayoutDisplay>
      <SelectorDropContainer>
        <HasItemsDisplay not>
          <ImageInputDescription />
        </HasItemsDisplay>
        <HasItemsDisplay>
          <ImageInputListItems />
        </HasItemsDisplay>
      </SelectorDropContainer>
    </SingleLayoutDisplay>
  );
}

function ImageInputMultipleLayout() {
  return (
    <MultipleLayoutDisplay>
      <SelectorDropContainer resetOnInset={false}>
        <ImageInputDescription />
      </SelectorDropContainer>
      <HasItemsDisplay>
        <div
          data-slider
          className="border-input-border bg-input-bg mt-4 flex min-w-full grow items-center overflow-auto rounded-md border p-2"
        >
          <ImageInputListItems />
        </div>
      </HasItemsDisplay>
    </MultipleLayoutDisplay>
  );
}

function ImageInputDescription() {
  return (
    <Description>
      <FileUp size={24} />
      <Title>Clique ou arraste para inserir uma imagem.</Title>
      <RulesDisplay>
        {(text) => <>{text}, na proporção ideal 4:3.</>}
      </RulesDisplay>
    </Description>
  );
}

function ImageInputListItems() {
  return (
    <div className="mx-auto flex items-center">
      <Items<ImageFile> keyProvider={({ url }) => url}>
        {({ item, disabled, deleteItem }) => (
          <ImagePreview
            url={item.url}
            name={item.name}
            onDelete={deleteItem}
            disabled={disabled}
          />
        )}
      </Items>
    </div>
  );
}
