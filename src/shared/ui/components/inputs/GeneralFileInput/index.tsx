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
import { twMerge } from "tailwind-merge";
import { FileUp, Ban, Trash2 } from "lucide-react";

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
      <FileUp size={24} />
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
    <div className={"flex w-full flex-col items-stretch"}>
      <Items<GeneralFile> keyProvider={({ name }) => name}>
        {({ deleteItem, item, disabled }) => {
          return (
            <div
              className={twMerge(
                "relative flex items-center",
                isListLayout &&
                  "border-input-border bg-input-bg mt-4 rounded-md border p-4",
              )}
            >
              <FileTypeIcon type={item.type} size={isListLayout ? 1 : 3} />
              <div
                className={twMerge(
                  "ml-4 flex flex-col overflow-auto [&>span]:m-2",
                  isListLayout && "flex-row items-baseline",
                )}
              >
                <span className="truncate text-base font-medium text-slate-200">
                  {item.name}
                </span>
                {item?.size && (
                  <span className="text-[13px] font-medium whitespace-nowrap text-slate-500">
                    {formatByteSize(item.size)}
                  </span>
                )}
              </div>
              <div className="ml-auto flex [&>button]:ml-3 [&>button]:whitespace-nowrap">
                <FileDownloadButton file={item}>Download</FileDownloadButton>
                <button
                  className="hover:text-primary cursor-pointer border-none bg-transparent p-0 text-slate-400 disabled:cursor-not-allowed"
                  onClick={deleteItem}
                  disabled={disabled}
                >
                  {disabled ? <Ban size={16} /> : <Trash2 size={16} />}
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
