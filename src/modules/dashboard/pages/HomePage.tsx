// src/pages/HomePage.tsx
import { LayoutPage } from "@/shared/components/layouts/LayoutPage";
import { LayoutDashboard, Users, ShieldCheck } from "lucide-react";

export function HomePage() {
  return (
    <LayoutPage>
      <LayoutPage.Section>
        <LayoutPage.Header>Dashboard</LayoutPage.Header>
        <LayoutPage.Body className="py-4">
          {/* Banner de Boas-Vindas */}
          <section className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-900/40 via-purple-900/20 to-slate-900 p-8">
            <div className="relative z-10 max-w-xl space-y-4">
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Arquitetura Modular
                Pronta
              </span>
              <h1 className="text-3xl font-bold tracking-tight">
                Bem-vindo ao Painel de Controle AVIWA
              </h1>
              <p className="text-sm leading-relaxed text-slate-400">
                Sua aplicação React + Vite está estruturada com suporte a
                autenticação Google, Zustand, React Query e rotas otimizadas.
              </p>
            </div>
          </section>

          {/* Cards de Atalho / Métricas */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold">Módulos</h2>
              <p className="text-sm text-slate-400">
                Gerencie os domínios de negócio isoladamente em{" "}
                <code className="text-indigo-400">src/modules/</code>.
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold">Infraestrutura</h2>
              <p className="text-sm text-slate-400">
                Clientes de API, storage e chamadas HTTP centralizados em{" "}
                <code className="text-indigo-400">src/infra/</code>.
              </p>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold">Autenticação</h2>
              <p className="text-sm text-slate-400">
                Google OAuth configurado com armazenamento de sessão no Zustand.
              </p>
            </div>
          </section>
        </LayoutPage.Body>
      </LayoutPage.Section>
    </LayoutPage>
  );
}
