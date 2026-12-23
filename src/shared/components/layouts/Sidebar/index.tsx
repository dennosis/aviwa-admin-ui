import { NavLink } from "react-router-dom";
import { ChevronsLeft, ChevronsRight, X, Zap } from "lucide-react";
import { useMenuItems } from "./menu-context";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapsed: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapsed,
  onCloseMobile,
}: SidebarProps) {
  const menuItems = useMenuItems();
  return (
    <>
      {/* Overlay mobile */}
      <div
        onClick={onCloseMobile}
        className={`fixed inset-0 z-30 bg-black/60 transition-opacity lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`border-input-border bg-input-bg fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r transition-all duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-[4.5rem]" : "lg:w-64"}`}
      >
        {/* Logo */}
        <div className="border-input-border flex h-16 shrink-0 items-center justify-between border-b px-4">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="bg-primary shrink-0 rounded-lg p-2">
              <Zap className="text-primary-text h-5 w-5" />
            </div>
            <span
              className={`text-lg font-bold tracking-tight whitespace-nowrap ${
                collapsed ? "lg:hidden" : ""
              }`}
            >
              AVIWA Admin
            </span>
          </div>
          <button
            onClick={onCloseMobile}
            className="text-input-muted hover:text-slate-50 lg:hidden"
            aria-label="Fechar menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {menuItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              title={collapsed ? label : undefined}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `focus-visible:outline-primary flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus:outline-0 focus-visible:outline-2 ${
                  collapsed ? "lg:justify-center lg:px-0" : ""
                } ${
                  isActive
                    ? "bg-primary text-primary-text"
                    : "text-input-muted hover:bg-input-disabled hover:text-slate-50"
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span
                className={`whitespace-nowrap ${collapsed ? "lg:hidden" : ""}`}
              >
                {label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Botão de colapsar (desktop) */}
        <div className="border-input-border hidden shrink-0 border-t p-3 lg:block">
          <button
            onClick={onToggleCollapsed}
            title={collapsed ? "Expandir menu" : "Recolher menu"}
            className={`text-input-muted hover:bg-input-disabled focus-visible:outline-primary flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:text-slate-50 focus:outline-0 focus-visible:outline-2 ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            {collapsed ? (
              <ChevronsRight className="h-5 w-5 shrink-0" />
            ) : (
              <>
                <ChevronsLeft className="h-5 w-5 shrink-0" />
                <span>Recolher</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
