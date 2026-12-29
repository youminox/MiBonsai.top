import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Bonsái`,
  description: `Explora todas las guías prácticas de cultivo, cuidados por especie y comparativas de herramientas, árboles, sustratos y abonos activas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default async function GuiasPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const sp = await searchParams;
  const currentPage = Math.max(1, Number(sp.page || 1) || 1);
  const published = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las guías y comparativas."
      description="Archivo editorial completo de MiBonsai.top con análisis técnicos de herramientas japonesas, árboles bonsái, akadama, abonos y manuales de cultivo activos."
      articles={published}
      basePath="/guias/"
      currentPage={currentPage}
      pageSize={24}
    />
  );
}
