import { useAuthStore } from "@/modules/auth/store/useAuthStore";
import { Sidebar } from "@/shared/components/layouts/Sidebar";
import { GlobalActivityIndicator } from "@/shared/ui/components/global-activity-indicator";
import { PageSection } from "@/shared/ui/components/Page";
import { SectionBody } from "@/shared/ui/components/Page/body";
import { SectionDivider } from "@/shared/ui/components/Page/divider";
import { SectionHeader } from "@/shared/ui/components/Page/header";
import { LogOut, Menu } from "lucide-react";
import {
  type HTMLAttributes,
  type ReactNode,
  createContext,
  useContext,
  useState,
} from "react";

const LayoutPageContext = createContext(false);

interface LayoutPageProps {
  children: ReactNode;
}

function Shell({ children }: LayoutPageProps) {
  const { user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("sidebar-collapsed") === "true",
  );

  const toggleCollapsed = () =>
    setCollapsed((prev) => {
      localStorage.setItem("sidebar-collapsed", String(!prev));
      return !prev;
    });

  return (
    <LayoutPageContext.Provider value={true}>
      <div className="flex min-h-screen bg-slate-950 text-slate-50">
        <Sidebar
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          onToggleCollapsed={toggleCollapsed}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header / Navbar */}
          <header className="border-input-border bg-input-bg/50 flex h-16 items-center justify-between border-b px-6 backdrop-blur">
            <button
              onClick={() => setMobileOpen(true)}
              className="text-input-muted hover:bg-input-disabled cursor-pointer rounded-lg p-2 hover:text-slate-50 lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="ml-auto flex items-center gap-4">
              <div className="text-right text-sm">
                <p className="font-medium">{user?.name || "Desenvolvedor"}</p>
                <p className="text-input-muted text-xs">
                  {user?.email || "dev@aviwa.com"}
                </p>
              </div>
              <button
                onClick={logout}
                className="text-input-muted hover:bg-input-disabled hover:text-danger focus-visible:outline-primary cursor-pointer rounded-lg p-2 transition-colors focus:outline-0 focus-visible:outline-2"
                title="Sair"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </header>

          {/* Conteúdo Dinâmico */}
          <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 p-6">
            {children}
          </main>
        </div>
        <GlobalActivityIndicator />
      </div>
    </LayoutPageContext.Provider>
  );
}

function LayoutPage({ children }: LayoutPageProps) {
  const nested = useContext(LayoutPageContext);
  if (nested) return <>{children}</>;
  return <Shell>{children}</Shell>;
}

function Section(props: HTMLAttributes<HTMLDivElement>) {
  return <PageSection {...props} />;
}

function Header(props: HTMLAttributes<HTMLDivElement>) {
  return <SectionHeader {...props} />;
}

function Body(props: HTMLAttributes<HTMLDivElement>) {
  return <SectionBody {...props} />;
}

function Divider() {
  return <SectionDivider />;
}

LayoutPage.Section = Section;
LayoutPage.Header = Header;
LayoutPage.Body = Body;
LayoutPage.Divider = Divider;

export { LayoutPage };
