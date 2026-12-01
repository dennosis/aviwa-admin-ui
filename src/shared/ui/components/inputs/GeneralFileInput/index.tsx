import { FileDownloadButton } from "@/shared/ui/components/FileDownloadButton";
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
import { FileTypeIcon } from "@/shared/ui/components/FileTypeIcon";
import type { GeneralFile } from "@/shared/ui/models/general-file";
import { createGeneralFileFromFile } from "@/shared/ui/utils/file";
import { formatByteSize } from "@/shared/ui/utils/string";
import { classes } from "@/shared/ui/utils/classes";
import { FileUp, Ban, Trash2 } from "lucide-react";
import styles from "./styles.module.scss";

export type GeneralFileInputProps = FileInputProps<GeneralFile>;

export function GeneralFileInput({
  children = (
    <>
      <GeneralFileInputSingleLayout />
      <GeneralFileInputMultipleLayout />
    </>
  ),
  ...props
}: GeneralFileInputProps) {
  return (
    <FileInput<GeneralFile> {...props} transform={createGeneralFileFromFile}>
      {children}
    </FileInput>
  );
}

function GeneralFileInputDescription() {
  return (
    <Description>
      <FileUp size={1} />
      <Title>Clique ou arraste para inserir um documento.</Title>
      <RulesDisplay />
    </Description>
  );
}

function GeneralFileInputListItems({
  isListLayout = false,
}: {
  isListLayout?: boolean;
}) {
  return (
    <div
      className={classes([
        styles.genericlist,
        isListLayout ? "list-layout" : "",
      ])}
    >
      <Items<GeneralFile> keyProvider={({ name }) => name}>
        {({ deleteItem, item, disabled }) => {
          return (
            <div className={styles.item}>
              <FileTypeIcon type={item.type} size={isListLayout ? 1 : 3} />
              <div className={styles.itemInfos}>
                <span className={styles.name}>{item.name}</span>
                {item?.size && (
                  <span className={styles.size}>
                    {formatByteSize(item.size)}
                  </span>
                )}
              </div>
              <div className={styles.actions}>
                <FileDownloadButton file={item}>Download</FileDownloadButton>
                <button
                  className={styles.actionIconButton}
                  onClick={deleteItem}
                  disabled={disabled}
                >
                  {disabled ? <Ban size={1} /> : <Trash2 size={1} />}
                </button>
              </div>
            </div>
          );
        }}
      </Items>
    </div>
  );
}
function GeneralFileInputSingleLayout() {
  return (
    <SingleLayoutDisplay>
      <SelectorDropContainer>
        <HasItemsDisplay not>
          <GeneralFileInputDescription />
        </HasItemsDisplay>
        <HasItemsDisplay>
          <GeneralFileInputListItems />
        </HasItemsDisplay>
      </SelectorDropContainer>
    </SingleLayoutDisplay>
  );
}

function GeneralFileInputMultipleLayout() {
  return (
    <MultipleLayoutDisplay>
      <SelectorDropContainer resetOnInset={false}>
        <GeneralFileInputDescription />
      </SelectorDropContainer>
      <HasItemsDisplay>
        <GeneralFileInputListItems isListLayout />
      </HasItemsDisplay>
    </MultipleLayoutDisplay>
  );
}
