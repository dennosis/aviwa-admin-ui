import { LayoutPage } from "@/shared/components/layouts/LayoutPage";
import { PageSection } from "@/shared/ui/components/Page";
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

function LayoutListPage({ children }: PropsWithChildren) {
  const [resultContainer, setResultContainer] = useState<HTMLElement | null>(
    null,
  );

  return (
    <LayoutPage>
      <ResultContainerContext.Provider value={resultContainer}>
        <LayoutPage.Section>{children}</LayoutPage.Section>
        <div className="flex min-h-0 grow flex-col" ref={setResultContainer} />
      </ResultContainerContext.Provider>
    </LayoutPage>
  );
}

interface ClassNameProps {
  className?: string;
}

function Header({ className, children }: PropsWithChildren<ClassNameProps>) {
  return (
    <LayoutPage.Header className={className}>{children}</LayoutPage.Header>
  );
}

function Filters({ children }: PropsWithChildren) {
  return <LayoutPage.Body>{children}</LayoutPage.Body>;
}

function Actions({ children }: PropsWithChildren) {
  return (
    <>
      <LayoutPage.Divider />
      <LayoutPage.Body>{children}</LayoutPage.Body>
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

LayoutListPage.Header = Header;
LayoutListPage.Filters = Filters;
LayoutListPage.Actions = Actions;
LayoutListPage.Results = Results;

export { LayoutListPage };
