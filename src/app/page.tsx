import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelBonsaiScrollFilm from "@/components/home/RavelBonsaiScrollFilm";
import RavelBonsaiShowcaseSection from "@/components/home/RavelBonsaiShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import BonsaiCareCalendar from "@/components/BonsaiCareCalendar";
import BonsaiPotSubstrateSelector from "@/components/BonsaiPotSubstrateSelector";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía de Bonsáis, Calendario Interactivo y Selector de Sustratos`,
  description:
    "Guía especializada en español sobre cultivo y mantenimiento de bonsáis para principiantes y coleccionistas. Calendario interactivo por especie y clima, selector de macetas y sustratos, y comparativas reales de herramientas japonesas, akadama, abonos y árboles en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Cultivo de Bonsáis, Calendario Interactivo y Comparativas Amazon`,
    description:
      "Domina la poda, el trasplante, el riego y el alambrado con nuestro calendario por especie, selector de sustratos y análisis de herramientas japonesas y árboles en Amazon.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué bonsái es mejor para empezar si vivo en un piso o apartamento?",
    a: "Si el árbol va a vivir dentro de casa junto a una ventana muy luminosa (sin calefacción directa), las especies tropicales más tolerantes son el Ficus Retusa, el Ficus Ginseng y la Portulacaria afra. Si cuentas con balcón o terraza exterior, el Olmo Chino (Ulmus parvifolia) y el Olivo (Olea europaea) ofrecen una resistencia extraordinaria para principiantes.",
  },
  {
    q: "¿Cada cuántos días se riega un bonsái?",
    a: "Nunca riegues un bonsái por días fijos del calendario. La regla de oro es observar el color de la akadama o tocar el sustrato a 2 cm de profundidad: cuando la superficie aclara y se nota seca al tacto, riega a fondo en dos pasadas con regadera de roseta fina hasta que el agua salga limpia por los agujeros de drenaje.",
  },
  {
    q: "¿Qué herramientas básicas necesito comprar primero para cuidar un bonsái?",
    a: "En lugar de maletines genéricos de metal blando que aplastan las ramas, conviene empezar con tres piezas fiables de Wazakura Japan, TianBonsai o Ryuga: unas tijeras de pinzado Satsuki o Ashinaga, una podadora cóncava de 200 mm para cortes limpios y un cortaalambres de punta redondeada.",
  },
  {
    q: "¿Por qué la Akadama japonesa es superior a la tierra universal de jardinería?",
    a: "La tierra universal de turba se compacta rápidamente en macetas poco profundas, expulsa el oxígeno y pudre las raíces finas. La Akadama Ibaraki Hard Quality mantiene una estructura granular porosa que equilibra aireación y retención de agua, además de cambiar de color oscuro a ocre claro para avisarte visualmente cuándo toca regar.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Bonsai Film (700svh) + Fixed Wire Spool Rail */}
      <RavelBonsaiScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Shaping Wire */}
      <RavelBonsaiShowcaseSection />

      {/* 3. Interactive Tool #1: Bonsai Care Calendar by Species, Climate & Season */}
      <BonsaiCareCalendar publishedSlugs={publishedSlugs} />

      {/* 4. Interactive Tool #2: Pot & Substrate Formula Selector */}
      <BonsaiPotSubstrateSelector />

      {/* 4.5. Live Amazon ES/US Flagship Bonsai Showcase */}
      <AmazonHomeShowcase />

      {/* 5. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: herramientas japonesas Wazakura
                  y TianBonsai, árboles bonsái naturales, kits de cultivo, Akadama Ibaraki, macetas
                  Yixing, alambres, abonos Biogold, regaderas de cuello largo y luces LED en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="inline-flex w-fit rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
                      {item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Comparativa"}
                    </span>
                    <h3 className="mt-2.5 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c] transition-colors group-hover:text-[#c8101a]">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#100d0c]/72 line-clamp-3">
                      {item.metaDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#c8101a]">
                      Leer análisis →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Eight Specialized Bonsai Clusters */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24">
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Arquitectura Temática · 8 Categorías Especializadas
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Explora cada disciplina del bonsái.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Desde forja japonesa de precisión y árboles vivos hasta sustratos volcánicos,
              cerámica Yixing, alambrado, abonos orgánicos, riego de precisión y libros maestros.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => {
              const activeCount = countByCluster.get(c.id) || 0;
              return (
                <Link
                  key={c.id}
                  href={`/categoria/${c.id}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl" aria-hidden="true">
                        {c.icon}
                      </span>
                      <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#100d0c]">
                        {activeCount} guías
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-black tracking-[-0.03em] text-[#100d0c] transition-colors group-hover:text-[#c8101a]">
                      {c.shortName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#100d0c]/75">
                      {c.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex font-mono text-xs font-bold text-[#c8101a]">
                    Entrar al hub →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Trending Informational Guides (Google Trends) */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Escuela del Cultivo · Tendencias de Búsqueda
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-5xl">
                  Guías prácticas imprescindibles.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0a2a9c]/50 hover:shadow-lg"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#0a2a9c]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0a2a9c]">
                      Guía Práctica
                    </span>
                    <h3 className="mt-3 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#0a2a9c]">
                      {art.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75 line-clamp-3">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex font-mono text-xs font-bold text-[#0a2a9c]">
                    Leer guía →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Home FAQs & Editorial Trust */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24">
        <div className="wrap max-w-4xl">
          <h2 className="ravel-h text-4xl sm:text-5xl">Dudas frecuentes al empezar.</h2>
          <div className="mt-8 divide-y divide-[#100d0c]/15 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 sm:p-9">
            {HOME_FAQS.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-black text-[#100d0c] hover:text-[#c8101a]">
                  <span>{item.q}</span>
                  <span className="font-mono text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-base leading-relaxed text-[#100d0c]/80">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
