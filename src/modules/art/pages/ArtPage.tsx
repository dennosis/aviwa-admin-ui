import { LayoutListPage } from "@/shared/components/layouts/LayoutListPage";

export function ArtPage() {
  return (
    <LayoutListPage>
      <LayoutListPage.Header>Artes</LayoutListPage.Header>
      <LayoutListPage.Results>
        <div className="p-4">Nenhum registro encontrado.</div>
      </LayoutListPage.Results>
    </LayoutListPage>
  );
}
