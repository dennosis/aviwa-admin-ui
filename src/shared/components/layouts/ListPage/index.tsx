import { PageSection } from "@/shared/ui/components/Page";
import { SectionBody } from "@/shared/ui/components/Page/body";
import { SectionDivider } from "@/shared/ui/components/Page/divider";
import { SectionHeader } from "@/shared/ui/components/Page/header";
import { Scrollable } from "@/shared/ui/components/Scrollable";
import {
  type PropsWithChildren,
  createContext,
  useContext,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";

const ResultContainerContext = createContext<HTMLElement | null>(null);

function ListPage({ children }: PropsWithChildren) {
  const [resultContainer, setResultContainer] = useState<HTMLElement | null>(
    null,
  );

  return (
    <ResultContainerContext.Provider value={resultContainer}>
      <PageSection>{children}</PageSection>
      <div className="flex min-h-0 grow flex-col" ref={setResultContainer} />
    </ResultContainerContext.Provider>
  );
}

interface ClassNameProps {
  className?: string;
}

function Header({ className, children }: PropsWithChildren<ClassNameProps>) {
  return <SectionHeader className={className}>{children}</SectionHeader>;
}

function Filters({ children }: PropsWithChildren) {
  return <SectionBody>{children}</SectionBody>;
}

function Actions({ children }: PropsWithChildren) {
  return (
    <>
      <SectionDivider />
      <SectionBody>{children}</SectionBody>
    </>
  );
}

function Results({ className, children }: PropsWithChildren<ClassNameProps>) {
  const resultContainer = useContext(ResultContainerContext);
  if (!resultContainer) return null;

  return createPortal(
    <PageSection className={twMerge("min-h-0 grow", className)}>
      <Scrollable>{children}</Scrollable>
    </PageSection>,
    resultContainer,
  );
}

ListPage.Header = Header;
ListPage.Filters = Filters;
ListPage.Actions = Actions;
ListPage.Results = Results;

export { ListPage };
