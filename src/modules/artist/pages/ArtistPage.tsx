import { LayoutListPage } from "@/shared/components/layouts/LayoutListPage";

export function ArtistPage() {
  return (
    <LayoutListPage>
      <LayoutListPage.Header>Artistas</LayoutListPage.Header>
      <LayoutListPage.Results>
        <div className="p-4">Nenhum registro encontrado.</div>
      </LayoutListPage.Results>
    </LayoutListPage>
  );
}
