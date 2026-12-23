import { createContext, useContext } from "react";
import { type LucideIcon } from "lucide-react";

export interface MenuItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export const MenuContext = createContext<MenuItem[]>([]);

export const useMenuItems = () => useContext(MenuContext);
