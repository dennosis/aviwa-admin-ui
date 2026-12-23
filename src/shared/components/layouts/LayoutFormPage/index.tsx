import { ButtonRow } from "@/shared/ui/components/ButtonRow";
import { LayoutPage } from "@/shared/components/layouts/LayoutPage";
import {
  type PropsWithChildren,
  createContext,
  useContext,
  useState,
} from "react";
import { createPortal } from "react-dom";

const ActionsPortalContext = createContext<HTMLElement | null>(null);

function LayoutFormPage({ children }: PropsWithChildren) {
  const [actionsPortal, setActionsPortal] = useState<HTMLElement | null>(null);

  return (
    <LayoutPage>
      <ActionsPortalContext.Provider value={actionsPortal}>
        <LayoutPage.Section className="[&>form]:contents">
          {children}
        </LayoutPage.Section>
      </ActionsPortalContext.Provider>
      <div className="contents" ref={setActionsPortal} />
    </LayoutPage>
  );
}

function Header({ children }: PropsWithChildren) {
  return <LayoutPage.Header>{children}</LayoutPage.Header>;
}

function Body({ children }: PropsWithChildren) {
  return <LayoutPage.Body className="pb-4">{children}</LayoutPage.Body>;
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

LayoutFormPage.Header = Header;
LayoutFormPage.Body = Body;
LayoutFormPage.Actions = Actions;

export { LayoutFormPage };
