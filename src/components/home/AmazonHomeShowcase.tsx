"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseItem {
  id: string;
  name: string;
  badge: string;
  category: string;
  summary: string;
  queryES: string;
  queryUS: string;
  guideSlug: string;
  guideLabel: string;
}

const FLAGSHIP_BONSAI_PRODUCTS: ShowcaseItem[] = [
  {
    id: "wazakura-satsuki",
    name: "Wazakura Tijeras Satsuki S58C 180 mm",
    badge: "Forja Japonesa",
    category: "Herramientas",
    summary:
      "Acero al carbono forjado en Sanjo (Japón) para pinzado de precisión y cortes limpios en brotes tiernos sin aplastar fibras.",
    queryES: "wazakura tijeras bonsai satsuki s58c 180mm",
    queryUS: "wazakura satsuki bonsai scissors s58c 180mm",
    guideSlug: "mejores-herramientas-bonsai-calidad-precio",
    guideLabel: "Ver análisis herramientas",
  },
  {
    id: "tianbonsai-concava",
    name: "TianBonsai Podadora Cóncava Master 205 mm",
    badge: "Corte Cóncavo",
    category: "Poda Estructural",
    summary:
      "Acero inoxidable 4Cr13MoV de alta dureza para eliminar ramas de 5 a 12 mm dejando cicatrices rasas y limpias.",
    queryES: "tianbonsai podadora concava master 205mm inoxidable",
    queryUS: "tianbonsai master grade concave cutter 205mm",
    guideSlug: "podadora-concava-tianbonsai-serie-master-205mm",
    guideLabel: "Leer ficha técnica",
  },
  {
    id: "akadama-ibaraki",
    name: "Akadama Ibaraki Hard Quality (Doble Línea Roja)",
    badge: "Sustrato Esencial",
    category: "Sustratos",
    summary:
      "Arcilla volcánica japonesa de grano duro que oxigena raíces finas y cambia de color para indicarte el momento exacto de riego.",
    queryES: "akadama ibaraki hard quality 14l doble linea roja",
    queryUS: "ibaraki hard quality akadama bonsai soil",
    guideSlug: "akadama-ibaraki-hard-quality-doble-linea-roja",
    guideLabel: "Guía de Akadama",
  },
  {
    id: "biogold-original",
    name: "Biogold Original Abono Orgánico Japonés",
    badge: "Estándar Oro",
    category: "Abonado",
    summary:
      "Pellets orgánicos japoneses de liberación controlada y bajo olor para arces, olmos, ficus y coníferas en terraza o interior.",
    queryES: "biogold original abono bonsai 900g",
    queryUS: "biogold original bonsai fertilizer 900g",
    guideSlug: "biogold-original-abono-organico-japones-bonsai",
    guideLabel: "Ver dosis y análisis",
  },
];

function ShowcaseCard({
  item,
  region,
  liveItem,
  alternatives,
}: {
  item: ShowcaseItem;
  region: AmazonRegion;
  liveItem: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const isEs = region === "ES";
  const imageUrl = isEs
    ? liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  const showLivePrice = Boolean(isEs && liveItem?.price_display);
  const showStrikethrough = Boolean(
    showLivePrice &&
      liveItem?.list_price_display &&
      liveItem.list_price_display !== liveItem.price_display
  );
  const showSavings = Boolean(
    showLivePrice &&
      typeof liveItem?.savings_percentage === "number" &&
      liveItem.savings_percentage > 0
  );
  const isOutOfStock = Boolean(isEs && liveItem?.is_out_of_stock);
  const inStockAlts = isEs
    ? alternatives.filter((a) => a.in_stock && !a.is_out_of_stock).slice(0, 2)
    : [];

  return (
    <article className="flex flex-col justify-between rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl">
      <div>
        {imageUrl && !imgFailed && (
          <a
            href={liveItem?.detail_page_url || "#"}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="mb-4 flex h-44 w-full items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3"
          >
            <img
              src={imageUrl}
              alt={item.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain"
            />
          </a>
        )}

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#c8101a]">
            {item.badge}
          </span>
          <span className="inline-flex rounded-full bg-[#f5ede7] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#100d0c]/75">
            {item.category}
          </span>
          {showLivePrice && liveItem?.in_stock && !isOutOfStock && (
            <span className="inline-flex rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
              ✓ En stock
            </span>
          )}
        </div>

        <h3 className="mt-3 text-lg font-black leading-snug tracking-[-0.025em] text-[#100d0c]">
          {item.name}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/75">
          {item.summary}
        </p>

        {/* Strict Hybrid Mode: EUR price / strikethrough / -% ONLY when ES & live */}
        {showLivePrice && (
          <div className="mt-3 flex flex-wrap items-baseline gap-2">
            <span className="font-mono text-xl font-black text-[#100d0c]">
              {liveItem?.price_display}
            </span>
            {showStrikethrough && (
              <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                {liveItem?.list_price_display}
              </span>
            )}
            {showSavings && (
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-black text-white">
                -{liveItem?.savings_percentage}%
              </span>
            )}
          </div>
        )}

        {isOutOfStock && (
          <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-[11px] text-amber-900">
            <p className="font-bold">⚠ Temporalmente sin stock en Amazon.es</p>
            {inStockAlts.length > 0 && (
              <div className="mt-1.5 space-y-1">
                {inStockAlts.map((alt) => (
                  <a
                    key={alt.asin}
                    href={alt.detail_page_url || "#"}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="block truncate font-semibold underline hover:text-[#c8101a]"
                  >
                    Alternativa: {alt.title || alt.asin}
                    {alt.price_display ? ` (${alt.price_display})` : ""}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
        <AmazonButton
          queryES={item.queryES}
          queryUS={item.queryUS}
          asinES={liveItem?.asin}
          hrefOverride={isEs ? liveItem?.detail_page_url : null}
          label={showLivePrice ? "Ver oferta en Amazon" : "Ver en Amazon"}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-all hover:bg-[#a90c15]"
        />
        <Link
          href={`/${item.guideSlug}/`}
          className="block text-center font-mono text-[11px] font-bold text-[#100d0c]/75 underline decoration-[#c8101a]/60 underline-offset-4 hover:text-[#c8101a]"
        >
          {item.guideLabel} →
        </Link>
      </div>
    </article>
  );
}

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [searches, setSearches] = useState<Record<string, AmazonLiveItem[]>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (region !== "ES") {
      setSearches({});
      return;
    }

    fetchAmazonBundle({
      searchQueries: FLAGSHIP_BONSAI_PRODUCTS.map((p) => p.queryES),
      region: "ES",
    }).then((res) => {
      if (!cancelled) {
        setSearches(res.searches);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const hydrated = useMemo(() => {
    return FLAGSHIP_BONSAI_PRODUCTS.map((item) => {
      const list = region === "ES" ? searches[item.queryES] || [] : [];
      const liveItem =
        list.find((x) => x.in_stock && !x.is_out_of_stock) || list[0] || null;
      const alternatives = list.filter(
        (x) =>
          x.in_stock && !x.is_out_of_stock && (!liveItem || x.asin !== liveItem.asin)
      );
      return { item, liveItem, alternatives };
    });
  }, [region, searches]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return "";
    const liveWithPrice = hydrated.find((h) => h.liveItem?.price_display);
    return liveWithPrice?.liveItem?.fetched_at
      ? formatAmazonFetchedAt(liveWithPrice.liveItem.fetched_at)
      : "";
  }, [region, hydrated]);

  return (
    <section
      id="seleccion-amazon-bonsai"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Equipo Esencial · Selección en Amazon {region === "ES" ? "España" : "USA / Latam"}
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Los 4 imprescindibles del taller.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Las cuatro referencias que más recomendamos en nuestras comparativas:
              forja japonesa Wazakura, acero inoxidable TianBonsai Master, Akadama
              Ibaraki Hard Quality y abono orgánico Biogold Original.
            </p>
          </div>
          <Link href="/categoria/herramientas-poda-bonsai/" className="more">
            Ver más equipo
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hydrated.map(({ item, liveItem, alternatives }) => (
            <ShowcaseCard
              key={item.id}
              item={item}
              region={region}
              liveItem={liveItem}
              alternatives={alternatives}
            />
          ))}
        </div>

        {latestFetchedAt && (
          <p className="mt-5 font-mono text-[11px] text-[#100d0c]/60">
            Precios y disponibilidad de Amazon.es actualizados el {latestFetchedAt}.
            Sujetos a cambios en Amazon. Como afiliados de Amazon, obtenemos ingresos
            por compras adscritas.
          </p>
        )}
      </div>
    </section>
  );
}
