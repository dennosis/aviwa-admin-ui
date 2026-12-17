// src/components/layouts/AdminLayout.tsx
import { useAuthStore } from "@/modules/auth/store/useAuthStore";
import { Zap, LogOut } from "lucide-react";
import { type ReactNode } from "react";
import { GlobalActivityIndicator } from "@/shared/ui/components/global-activity-indicator";

interface AdminLayoutProps {
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const { user, logout } = useAuthStore();

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      {/* Header / Navbar */}
      <header className="flex items-center justify-between border-input-border bg-input-bg/50 border-b px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-2">
            <Zap className="h-5 w-5 text-primary-text" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-50">
            AVIWA Admin
          </span>
        </div>

        <div className="flex items-center gap-4">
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
      <GlobalActivityIndicator />
    </div>
  );
}
