import { Routes, Route, Navigate } from "react-router-dom";
import { MenuContext } from "@/shared/components/layouts/Sidebar/menu-context";
import { appRoutes, menuItems } from "./routes";

export function AppRoutes() {
  return (
    <MenuContext.Provider value={menuItems}>
      <Routes>
        {appRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MenuContext.Provider>
  );
}
