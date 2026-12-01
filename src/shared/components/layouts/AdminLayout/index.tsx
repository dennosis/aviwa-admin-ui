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
    <div className="flex min-h-screen flex-col bg-slate-950 text-black">
      {/* Header / Navbar */}
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-indigo-600 p-2">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <span className="from-white to-slate-400 bg-clip-text text-xl font-bold tracking-tight text-transparent">
            AVIWA Admin
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right text-sm">
            <p className="font-medium">{user?.name || "Desenvolvedor"}</p>
            <p className="text-xs text-slate-400">
              {user?.email || "dev@aviwa.com"}
            </p>
          </div>
          <button
            onClick={logout}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-rose-400"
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
