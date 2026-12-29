import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio`,
  description: `Índice HTML completo y rastreable de todas las secciones, herramientas interactivas, categorías y artículos activos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
  robots: { index: true, follow: true },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();
  const byCluster = new Map<string, typeof published>();
  for (const art of published) {
    const arr = byCluster.get(art.cluster) || [];
    arr.push(art);
    byCluster.set(art.cluster, arr);
  }

  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-5xl space-y-10">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Índice HTML Rastreable
          </span>
          <h1 className="ravel-h mt-4 text-4xl text-white sm:text-6xl">
            Mapa del sitio de {SITE_DOMAIN}.
          </h1>
          <p className="mt-4 text-base text-[#ece0d8]/80">
            Acceso directo a la portada, nuestras herramientas interactivas, páginas editoriales y
            los {published.length} artículos publicados actualmente activos.
          </p>
        </header>

        <div className="rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 shadow-sm sm:p-9">
          <h2 className="ravel-h text-2xl sm:text-3xl">Páginas principales y herramientas.</h2>
          <ul className="mt-4 grid gap-2 text-sm font-bold sm:grid-cols-2">
            <li>
              <Link href="/" className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline">
                Inicio — {SITE_DOMAIN}
              </Link>
            </li>
            <li>
              <Link
                href="/calendario-cuidados-bonsai/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Calendario Interactivo de Cuidados de Bonsái
              </Link>
            </li>
            <li>
              <Link
                href="/selector-macetas-sustratos/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Selector Interactivo de Macetas y Sustratos
              </Link>
            </li>
            <li>
              <Link href="/guias/" className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline">
                Todas las Guías y Comparativas
              </Link>
            </li>
            <li>
              <Link
                href="/carlos-eden-lingan-borja/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Propietario Editorial — CARLOS EDEN LINGAN BORJA
              </Link>
            </li>
            <li>
              <Link
                href="/sobre-nosotros/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Sobre Nosotros y Metodología
              </Link>
            </li>
            <li>
              <Link
                href="/aviso-afiliados-amazon/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Aviso de Afiliados de Amazon
              </Link>
            </li>
            <li>
              <Link
                href="/politica-de-privacidad/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Política de Privacidad
              </Link>
            </li>
            <li>
              <Link
                href="/terminos-y-condiciones/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Términos y Condiciones
              </Link>
            </li>
            <li>
              <Link
                href="/aviso-legal/"
                className="text-[#0a2a9c] hover:text-[#c8101a] hover:underline"
              >
                Aviso Legal y Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((c) => {
            const list = byCluster.get(c.id) || [];
            return (
              <section
                key={c.id}
                className="rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 shadow-sm sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="ravel-h text-2xl sm:text-3xl">
                    {c.icon} {c.name}.
                  </h2>
                  <Link
                    href={`/categoria/${c.id}/`}
                    className="font-mono text-xs font-bold text-[#c8101a] underline"
                  >
                    Ir a categoría ({list.length})
                  </Link>
                </div>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="font-semibold text-[#100d0c]/85 hover:text-[#c8101a] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
