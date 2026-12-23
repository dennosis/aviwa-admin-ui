import { LayoutListPage } from "@/shared/components/layouts/LayoutListPage";

export function ArtGenerationPage() {
  return (
    <LayoutListPage>
      <LayoutListPage.Header>Geração de Arte</LayoutListPage.Header>
      <LayoutListPage.Results>
        <div className="p-4">Nenhum registro encontrado.</div>
      </LayoutListPage.Results>
    </LayoutListPage>
  );
}
