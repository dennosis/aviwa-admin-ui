import { Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "@/modules/dashboard/pages/HomePage";
import { ArtPage } from "@/modules/art/pages/ArtPage";
import { ArtistPage } from "@/modules/artist/pages/ArtistPage";
import { ArtGenerationPage } from "@/modules/art-generation/pages/ArtGenerationPage";
import { DesignSystemPage } from "@/shared/components/layouts/DesignSystemPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/art" element={<ArtPage />} />
      <Route path="/artist" element={<ArtistPage />} />
      <Route path="/artist-generation" element={<ArtGenerationPage />} />
      <Route path="/design-system" element={<DesignSystemPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
