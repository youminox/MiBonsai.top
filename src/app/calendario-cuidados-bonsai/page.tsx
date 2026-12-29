import type { Metadata } from "next";
import BonsaiCareCalendar from "@/components/BonsaiCareCalendar";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calendario Interactivo de Cuidados de Bonsái por Especie y Clima`,
  description:
    "Planifica mes a mes el riego, abonado, poda estructural, pinzado, alambrado y trasplante de 15 especies de bonsái según tu clima y hemisferio (España y Latinoamérica).",
  alternates: { canonical: `${SITE_URL}/calendario-cuidados-bonsai/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/calendario-cuidados-bonsai/`,
    title: `Calendario Interactivo de Cuidados de Bonsái | ${SITE_DOMAIN}`,
    description:
      "Ajusta especie (Ficus, Olmo, Arce, Olivo, Pino, Azalea), clima y hemisferio para consultar el calendario mensual exacto de tareas.",
  },
};

export default function CalendarioCuidadosPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);
  return (
    <div className="pt-14">
      <BonsaiCareCalendar publishedSlugs={publishedSlugs} compactHeader />
    </div>
  );
}
