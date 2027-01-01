import Link from "next/link";
import type { ArticleCardDTO, ArticleData } from "@/lib/types";
import { SUBTYPE_LABELS } from "@/lib/types";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import AmazonLiveComparisonBlock from "@/components/AmazonLiveComparisonBlock";
import ReadingProgress from "@/components/ReadingProgress";

const STATIC_PRICE_HEADER_RE =
  /precio|price|rango\s+de\s+precio|presupuesto|coste|€|\busd\b/i;

function stripStaticPriceColumns(
  table?: ArticleData["comparisonTable"]
): ArticleData["comparisonTable"] | undefined {
  if (!table || !table.headers?.length || !table.rows?.length) return table;
  const keepIndices = table.headers
    .map((h, idx) => (STATIC_PRICE_HEADER_RE.test(h) ? -1 : idx))
    .filter((idx) => idx >= 0);
  if (keepIndices.length === table.headers.length) return table;
  if (keepIndices.length === 0) return undefined;
  return {
    ...table,
    headers: keepIndices.map((idx) => table.headers[idx]),
    rows: table.rows.map((row) => keepIndices.map((idx) => row[idx] ?? "")),
  };
}

interface ArticleLayoutProps {
  article: ArticleData;
  related: ArticleCardDTO[];
}

function slugifyHeading(text: string, idx: number): string {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `seccion-${idx + 1}`
  );
}

export default function ArticleLayout({ article, related }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const isTx = article.type === "transactional";
  const hasPhoto = Boolean(isTx && article.requiresImage && article.image);

  const sanitizedComparisonTable = stripStaticPriceColumns(article.comparisonTable);

  const tocItems: { id: string; label: string }[] = [];
  if (sanitizedComparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (isTx && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-recomendados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha técnica y alternativas en Amazon"
          : "Análisis de los mejores modelos en Amazon",
    });
  }
  (article.sections || []).forEach((s, idx) => {
    const id = s.id || slugifyHeading(s.heading, idx);
    tocItems.push({ id, label: s.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.name,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: cluster ? 3 : 2,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      mainEntityOfPage: canonicalUrl,
      ...(hasPhoto && article.image ? { image: `${SITE_URL}${article.image}` } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (isTx && article.products && article.products.length >= 2) {
    graph.push({
      "@type": "ItemList",
      name: article.title,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
        }}
      />

      <article className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
        <div className="wrap max-w-5xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-[#100d0c]/65"
          >
            <Link href="/" className="hover:text-[#c8101a]">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#100d0c]">{article.title}</span>
          </nav>

          {/* Transparent Affiliate Disclosure near Top */}
          <div className="mt-5 rounded-2xl border border-[#100d0c]/12 bg-[#f6eee9] px-4 py-2.5 text-xs leading-relaxed text-[#100d0c]/75">
            <strong>Transparencia editorial:</strong> Como afiliados de Amazon España y Amazon
            USA/Latam, {SITE_DOMAIN} puede recibir una comisión si compras mediante nuestros enlaces
            sin coste extra para ti. Analizamos exclusivamente modelos, especies, sustratos y
            herramientas reales con stock verificable.
          </div>

          {/* Dual Header: WITH REAL WEBP IMAGE (only 20 featured TX) vs CLEAN TYPOGRAPHIC HEADER */}
          {hasPhoto && article.image ? (
            <header className="mt-6 overflow-hidden rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] text-[#ece0d8] shadow-xl">
              <div className="grid items-center gap-0 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 p-7 sm:p-10 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                      {article.transactionalSubtype
                        ? SUBTYPE_LABELS[article.transactionalSubtype]
                        : "Comparativa Amazon"}
                    </span>
                    {cluster && (
                      <span className="inline-flex rounded-full bg-white/12 px-3 py-1 font-mono text-[11px] font-bold text-[#ece0d8]">
                        {cluster.icon} {cluster.shortName}
                      </span>
                    )}
                  </div>

                  <h1
                    className="font-black tracking-[-0.045em] text-white"
                    style={{ fontSize: "clamp(30px, 4.1vw, 52px)", lineHeight: 0.98 }}
                  >
                    {article.title}
                  </h1>

                  <p className="text-sm leading-relaxed text-[#ece0d8]/82">
                    {article.metaDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[#ece0d8]/70">
                    <span>Actualizado: {article.updatedAt}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                    <span>·</span>
                    <Link
                      href="/carlos-eden-lingan-borja/"
                      className="underline decoration-[#c8101a] underline-offset-4 hover:text-white"
                    >
                      Equipo {SITE_DOMAIN}
                    </Link>
                  </div>
                </div>

                <div className="min-w-0 relative h-full min-h-[260px] bg-[#1d1715] lg:col-span-5">
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </header>
          ) : (
            <header className="mt-6 rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-8 text-[#ece0d8] shadow-lg sm:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white ${
                    isTx ? "bg-[#c8101a]" : "bg-[#0a2a9c]"
                  }`}
                >
                  {isTx && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Práctica de Cultivo"}
                </span>
                {cluster && (
                  <span className="inline-flex rounded-full bg-white/12 px-3 py-1 font-mono text-[11px] font-bold text-[#ece0d8]">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
              </div>

              <h1
                className="mt-5 font-black tracking-[-0.048em] text-white"
                style={{ fontSize: "clamp(32px, 4.8vw, 58px)", lineHeight: 0.96 }}
              >
                {article.title}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#ece0d8]/82">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/12 pt-4 font-mono text-xs text-[#ece0d8]/70">
                <span>Actualizado: {article.updatedAt}</span>
                <span>·</span>
                <span>{article.readTime}</span>
                <span>·</span>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="underline decoration-[#c8101a] underline-offset-4 hover:text-white"
                >
                  Por {LEGAL_OWNER.shortName} y Equipo Editorial
                </Link>
              </div>
            </header>
          )}

          {/* Optional Spec Strip */}
          {article.bonsaiSpecBadge && (
            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              {article.bonsaiSpecBadge.category && (
                <div className="rounded-2xl border border-[#100d0c]/12 bg-white p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#c8101a]">Tipo</p>
                  <p className="mt-0.5 text-sm font-black text-[#100d0c]">
                    {article.bonsaiSpecBadge.category}
                  </p>
                </div>
              )}
              {article.bonsaiSpecBadge.material && (
                <div className="rounded-2xl border border-[#100d0c]/12 bg-white p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#0a2a9c]">
                    Material / Base
                  </p>
                  <p className="mt-0.5 text-sm font-black text-[#100d0c]">
                    {article.bonsaiSpecBadge.material}
                  </p>
                </div>
              )}
              {article.bonsaiSpecBadge.speciesFit && (
                <div className="rounded-2xl border border-[#100d0c]/12 bg-white p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#7a4a00]">
                    Especies / Uso
                  </p>
                  <p className="mt-0.5 text-sm font-black text-[#100d0c]">
                    {article.bonsaiSpecBadge.speciesFit}
                  </p>
                </div>
              )}
              {article.bonsaiSpecBadge.seasonality && (
                <div className="rounded-2xl border border-[#100d0c]/12 bg-white p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#100d0c]/65">
                    Época Clave
                  </p>
                  <p className="mt-0.5 text-sm font-black text-[#100d0c]">
                    {article.bonsaiSpecBadge.seasonality}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Direct Answer / Quick Verdict Box (Featured Snippet & Retention) */}
          <section
            data-reveal=""
            className="mt-7 rounded-3xl border-l-4 border-[#c8101a] bg-white p-6 shadow-sm sm:p-8"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              {isTx ? "Veredicto Rápido de Compra" : "Respuesta Directa y Puntos Clave"}
            </p>
            <p className="mt-2.5 text-[18px] font-semibold leading-relaxed text-[#100d0c]">
              {article.directAnswer}
            </p>
          </section>

          {/* Interactive Jump-Link TOC */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Índice de contenidos"
              className="mt-6 rounded-3xl border border-[#100d0c]/12 bg-[#f6eee9] p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/70">
                Índice de esta guía
              </p>
              <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-start gap-2 text-sm font-bold text-[#100d0c]/85 transition-colors hover:text-[#c8101a]"
                    >
                      <span className="font-mono text-xs text-[#c8101a]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Quick Comparison Table Above the Fold (Strict Hybrid: static price columns stripped) */}
          {sanitizedComparisonTable && sanitizedComparisonTable.rows?.length > 0 && (
            <section id="tabla-comparativa" data-reveal="" className="mt-10 scroll-mt-24">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                {sanitizedComparisonTable.caption || "Tabla comparativa técnica."}
              </h2>
              <div className="mt-5 overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[#100d0c] text-[#ece0d8]">
                      {sanitizedComparisonTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sanitizedComparisonTable.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={rIdx % 2 === 0 ? "bg-white" : "bg-[#faf5f2]"}
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`border-t border-[#100d0c]/10 px-4 py-3.5 ${
                              cIdx === 0 ? "font-black text-[#100d0c]" : "text-[#100d0c]/85"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Transactional Amazon Product Cards & Live Comparison Block */}
          {isTx && article.products && article.products.length > 0 && (
            <AmazonLiveComparisonBlock
              sectionId="modelos-recomendados"
              heading={
                article.transactionalSubtype === "single-product"
                  ? "Análisis del modelo y alternativas reales en Amazon."
                  : "Los mejores modelos analizados en Amazon."
              }
              products={article.products}
              showRank
            />
          )}

          {/* Deep Editorial Sections */}
          <div className="mt-12 space-y-10">
            {(article.sections || []).map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading, idx);
              return (
                <section
                  key={secId}
                  id={secId}
                  data-reveal=""
                  className="scroll-mt-24 rounded-3xl border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-9"
                >
                  <h2 className="ravel-h text-2xl sm:text-4xl">{sec.heading}</h2>

                  {sec.paragraphs && sec.paragraphs.length > 0 && (
                    <div className="mt-4 space-y-4 text-[17px] leading-[1.7] text-[#100d0c]/90">
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  )}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 text-[16px] leading-relaxed text-[#100d0c]/88">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-3">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c8101a]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {(() => {
                    const sanitizedSecTable = stripStaticPriceColumns(sec.table);
                    if (!sanitizedSecTable || !sanitizedSecTable.rows?.length) return null;
                    return (
                      <div className="mt-6 overflow-x-auto rounded-2xl border border-[#100d0c]/12">
                        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                          <thead>
                            <tr className="bg-[#100d0c] text-[#ece0d8]">
                              {sanitizedSecTable.headers.map((h) => (
                                <th key={h} className="px-4 py-3 font-mono text-xs font-bold uppercase">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sanitizedSecTable.rows.map((r, rIdx) => (
                              <tr
                                key={rIdx}
                                className={rIdx % 2 === 0 ? "bg-white" : "bg-[#faf5f2]"}
                              >
                                {r.map((c, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`border-t border-[#100d0c]/10 px-4 py-3 ${
                                      cIdx === 0 ? "font-bold text-[#100d0c]" : "text-[#100d0c]/85"
                                    }`}
                                  >
                                    {c}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}

                  {sec.callout && (
                    <div className="mt-6 rounded-2xl border border-[#7a4a00]/25 bg-[#7a4a00]/[0.06] p-5">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-[#100d0c]/90">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Informational Contextual Amazon Recommendation Block */}
          {!isTx && article.products && article.products.length > 0 && (
            <AmazonLiveComparisonBlock
              heading="Equipo recomendado en Amazon para esta tarea."
              products={article.products}
              compact
              showRank={false}
            />
          )}

          {/* Buyer's Guide (Transactional) */}
          {article.buyersGuide && (
            <section
              id="guia-de-compra"
              data-reveal=""
              className="mt-10 scroll-mt-24 rounded-3xl border border-[#0a2a9c]/20 bg-white p-7 shadow-sm sm:p-9"
            >
              <span className="inline-flex rounded-full bg-[#0a2a9c]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                Criterios de Compra
              </span>
              <h2 className="ravel-h mt-3 text-2xl sm:text-4xl">{article.buyersGuide.heading}</h2>
              <div className="mt-4 space-y-4 text-[17px] leading-[1.7] text-[#100d0c]/90">
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* Interactive Tools Cross-Promo Banner */}
          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <Link
              href="/calendario-cuidados-bonsai/"
              className="group rounded-3xl border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] transition-all hover:border-[#c8101a]"
            >
              <span className="font-mono text-[11px] font-bold uppercase text-[#ff878e]">
                Herramienta Interactiva
              </span>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-white group-hover:text-[#ff9da2]">
                Calendario de Cuidados por Especie →
              </h3>
              <p className="mt-1.5 text-sm text-[#ece0d8]/75">
                Ajusta especie, clima y hemisferio para saber cuándo podar, abonar o trasplantar.
              </p>
            </Link>
            <Link
              href="/selector-macetas-sustratos/"
              className="group rounded-3xl border border-[#100d0c]/15 bg-white p-6 text-[#100d0c] transition-all hover:border-[#c8101a]"
            >
              <span className="font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                Calculadora Botánica
              </span>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-[#100d0c] group-hover:text-[#c8101a]">
                Selector de Macetas y Sustratos →
              </h3>
              <p className="mt-1.5 text-sm text-[#100d0c]/75">
                Calcula tu mezcla de Akadama, Kiryuzuna o Pómice y el tamaño exacto de maceta.
              </p>
            </Link>
          </section>

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section
              id="preguntas-frecuentes"
              data-reveal=""
              className="mt-10 scroll-mt-24 rounded-3xl border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-9"
            >
              <h2 className="ravel-h text-3xl sm:text-4xl">Preguntas frecuentes.</h2>
              <div className="mt-6 divide-y divide-[#100d0c]/12">
                {article.faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-black text-[#100d0c] hover:text-[#c8101a]">
                      <span>{faq.question}</span>
                      <span className="font-mono text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[16px] leading-relaxed text-[#100d0c]/85">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Author Box */}
          <aside className="mt-10 rounded-3xl border border-[#100d0c]/12 bg-[#f6eee9] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                  Autoría y Revisión Editorial · E-E-A-T
                </p>
                <p className="mt-1 text-lg font-black text-[#100d0c]">
                  {LEGAL_OWNER.name} ({LEGAL_OWNER.shortName}) y Equipo de Cultivo {SITE_DOMAIN}
                </p>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#100d0c]/75">
                  Revisamos fichas técnicas de aceros, granulometría de sustratos volcánicos,
                  calendarios fenológicos y disponibilidad real en Amazon España y USA/Latam.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full border border-[#100d0c]/20 bg-white px-4 py-2 text-xs font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  Cómo evaluamos
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="rounded-full bg-[#100d0c] px-4 py-2 text-xs font-black text-white hover:bg-[#c8101a]"
                >
                  Perfil del propietario
                </Link>
              </div>
            </div>
          </aside>

          {/* Dynamic Published Interlinking Module (0 orphan pages, 0 links to noindex) */}
          {related.length > 0 && (
            <section className="mt-14">
              <div className="flex items-end justify-between gap-4">
                <h2 className="ravel-h text-3xl sm:text-4xl">Guías y análisis relacionados.</h2>
                {cluster && (
                  <Link href={`/categoria/${cluster.id}/`} className="more text-base">
                    Ver {cluster.shortName}
                  </Link>
                )}
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}/`}
                    className="group flex flex-col justify-between rounded-3xl border border-[#100d0c]/12 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#c8101a]/50 hover:shadow-md"
                  >
                    <div>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          item.type === "transactional"
                            ? "bg-[#c8101a]/12 text-[#c8101a]"
                            : "bg-[#0a2a9c]/10 text-[#0a2a9c]"
                        }`}
                      >
                        {item.type === "transactional" && item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Guía Práctica"}
                      </span>
                      <h3 className="mt-2.5 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/70 line-clamp-3">
                        {item.metaDescription}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex font-mono text-xs font-bold text-[#c8101a]">
                      Leer ahora →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
