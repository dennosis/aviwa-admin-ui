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
import styles from "./styles.module.scss";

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
    <div className={styles.imageContainer}>
      <div className={styles.image}>
        <FullScreenImage src={url} alt={name ?? "Imagem"} />
        {!disabled && (
          <button
            data-testid={`image-preview-delete-[${name}]`}
            className={styles.delete}
            onClick={(event) => {
              event.stopPropagation();
              onDelete?.();
            }}
          >
            <X size={1} />
          </button>
        )}
      </div>
      {name !== undefined && <span className={styles.name}>{name}</span>}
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
        <div className={styles.slider}>
          <ImageInputListItems />
        </div>
      </HasItemsDisplay>
    </MultipleLayoutDisplay>
  );
}

function ImageInputDescription() {
  return (
    <Description>
      <FileUp size={1} />
      <Title>Clique ou arraste para inserir uma imagem.</Title>
      <RulesDisplay>
        {(text) => <>{text}, na proporção ideal 4:3.</>}
      </RulesDisplay>
    </Description>
  );
}

function ImageInputListItems() {
  return (
    <div className={styles.imageListItems}>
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
