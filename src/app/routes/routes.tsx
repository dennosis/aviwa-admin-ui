import { type ReactElement } from "react";
import {
  Brush,
  LayoutDashboard,
  Library,
  Palette,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { HomePage } from "@/modules/dashboard/pages/HomePage";
import { ArtPage } from "@/modules/art/pages/ArtPage";
import { ArtistPage } from "@/modules/artist/pages/ArtistPage";
import { CollectionPage } from "@/modules/collection/pages/CollectionPage";
import { ArtGenerationPage } from "@/modules/art-generation/pages/ArtGenerationPage";
import { DesignSystemPage } from "@/modules/system/pages/DesignSystemPage";

export interface AppRoute {
  path: string;
  element: ReactElement;
  /** Se definido, a rota aparece no menu lateral. */
  menu?: {
    label: string;
    icon: LucideIcon;
  };
}

export const appRoutes: AppRoute[] = [
  {
    path: "/",
    element: <HomePage />,
    menu: { label: "Dashboard", icon: LayoutDashboard },
  },
  {
    path: "/art",
    element: <ArtPage />,
    menu: { label: "Artes", icon: Brush },
  },
  {
    path: "/artist",
    element: <ArtistPage />,
    menu: { label: "Artistas", icon: Users },
  },
  {
    path: "/collection",
    element: <CollectionPage />,
    menu: { label: "Coleções", icon: Library },
  },
  {
    path: "/artist-generation",
    element: <ArtGenerationPage />,
    menu: { label: "Geração de Arte", icon: Sparkles },
  },
  {
    path: "/design-system",
    element: <DesignSystemPage />,
    menu: { label: "Design System", icon: Palette },
  },
];

export const menuItems = appRoutes.flatMap(({ path, menu }) =>
  menu ? [{ ...menu, to: path }] : [],
);
