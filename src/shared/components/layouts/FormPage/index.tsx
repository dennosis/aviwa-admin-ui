import { ButtonRow } from "@/shared/ui/components/ButtonRow";
import { PageSection } from "@/shared/ui/components/Page";
import { SectionBody } from "@/shared/ui/components/Page/body";
import { SectionHeader } from "@/shared/ui/components/Page/header";
import {
  type PropsWithChildren,
  createContext,
  useContext,
  useState,
} from "react";
import { createPortal } from "react-dom";

const ActionsPortalContext = createContext<HTMLElement | null>(null);

function FormPage({ children }: PropsWithChildren) {
  const [actionsPortal, setActionsPortal] = useState<HTMLElement | null>(null);

  return (
    <>
      <ActionsPortalContext.Provider value={actionsPortal}>
        <PageSection className="[&>form]:contents">{children}</PageSection>
      </ActionsPortalContext.Provider>
      <div className="contents" ref={setActionsPortal} />
    </>
  );
}

function Header({ children }: PropsWithChildren) {
  return <SectionHeader>{children}</SectionHeader>;
}

function Body({ children }: PropsWithChildren) {
  return <SectionBody className="pb-4">{children}</SectionBody>;
}

function Actions({ children }: PropsWithChildren) {
  const portal = useContext(ActionsPortalContext);
  if (!portal) return null;

  return createPortal(
    <div className="border-input-border bg-input-bg sticky bottom-0 mt-auto border-t p-4">
      <ButtonRow>{children}</ButtonRow>
    </div>,
    portal,
  );
}

FormPage.Header = Header;
FormPage.Body = Body;
FormPage.Actions = Actions;

export { FormPage };
