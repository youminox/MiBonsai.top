"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: ArticleProduct;
  rankIndex?: number;
  compact?: boolean;
  region?: AmazonRegion;
  liveItem?: AmazonLiveItem | null;
  alternatives?: AmazonLiveItem[];
  variations?: AmazonVariation[];
  dimensions?: string[];
}

export default function AmazonProductCard({
  product,
  rankIndex,
  compact = false,
  region: regionProp,
  liveItem = null,
  alternatives = [],
  variations = [],
  dimensions = [],
}: AmazonProductCardProps) {
  const [internalRegion, setInternalRegion] = useState<AmazonRegion>(
    regionProp || "ES"
  );
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<
    string | null
  >(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (regionProp) {
      setInternalRegion(regionProp);
      return;
    }
    setInternalRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setInternalRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  const effectiveRegion = regionProp || internalRegion;
  const isEs = effectiveRegion === "ES";

  const activeVariation =
    isEs && variations.length > 1 && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const activeImageUrl = isEs
    ? activeVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  const activePriceDisplay = isEs
    ? activeVariation?.price_display || liveItem?.price_display || null
    : null;
  const activeListPrice = isEs
    ? activeVariation?.list_price_display || liveItem?.list_price_display || null
    : null;
  const activeSavingsPct = isEs
    ? activeVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isEs
    ? activeVariation
      ? activeVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeOutOfStock = isEs
    ? activeVariation
      ? activeVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeDetailUrl = isEs
    ? activeVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  // Strict Hybrid Mode: ONLY display price/stock/legal timestamp when ES & live with price_display
  const showLivePriceBlock = Boolean(isEs && activePriceDisplay);
  const showStrikethrough = Boolean(
    showLivePriceBlock &&
      activeListPrice &&
      activeListPrice !== activePriceDisplay
  );
  const showSavingsBadge = Boolean(
    showLivePriceBlock &&
      typeof activeSavingsPct === "number" &&
      activeSavingsPct > 0
  );
  const fetchedLabel = showLivePriceBlock
    ? formatAmazonFetchedAt(liveItem?.fetched_at)
    : "";

  const inStockAlternatives = isEs
    ? alternatives.filter((alt) => alt.in_stock && !alt.is_out_of_stock).slice(0, 3)
    : [];

  return (
    <article className="group rounded-3xl border border-[#100d0c]/15 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/45 hover:shadow-xl sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* White-framed HD Product Photo (shown when ES Creators API returns an image) */}
        {activeImageUrl && !imgFailed && (
          <a
            href={activeDetailUrl || "#"}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 transition-transform duration-300 group-hover:scale-[1.02] sm:h-40 sm:w-40"
            aria-label={`Ver imagen de ${product.name} en Amazon.es`}
          >
            <img
              src={activeImageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {typeof rankIndex === "number" && (
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#100d0c] px-2.5 font-mono text-xs font-bold text-[#ece0d8]">
                    #{rankIndex + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {showLivePriceBlock && activeInStock && !activeOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
                {isEs && activeOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                    ⚠ Temporalmente sin stock
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-black tracking-[-0.03em] text-[#100d0c] sm:text-[26px]">
                {product.name}
              </h3>
              <p className="text-sm font-semibold text-[#0a2a9c]">
                Ideal para: {product.bestFor}
              </p>

              {/* Strict Hybrid Live EUR Price Strip (ONLY ES + live price_display) */}
              {showLivePriceBlock && (
                <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
                  <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                    {activePriceDisplay}
                  </span>
                  {showStrikethrough && (
                    <span className="text-sm font-semibold text-[#100d0c]/45 line-through">
                      {activeListPrice}
                    </span>
                  )}
                  {showSavingsBadge && (
                    <span className="inline-flex rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-black text-white">
                      -{activeSavingsPct}%
                    </span>
                  )}
                </div>
              )}
            </div>

            <AmazonButton
              queryES={product.queryES}
              queryUS={product.queryUS}
              asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
              asinUS={product.asinUS}
              hrefOverride={activeDetailUrl}
              label={showLivePriceBlock ? "Comprar en Amazon" : "Ver en Amazon"}
            />
          </div>

          {/* Interactive GetVariations Selector (when ES & variations.length > 1) */}
          {isEs && variations.length > 1 && (
            <div className="mt-4 rounded-2xl border border-[#100d0c]/10 bg-[#faf6f3] p-3.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Variantes disponibles en Amazon.es
                {dimensions.length > 0 ? ` (${dimensions.join(" / ")})` : ""}:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {variations.slice(0, 8).map((v) => {
                  const isSelected = activeVariation?.asin === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() =>
                        setSelectedVariationAsin(isSelected ? null : v.asin)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                        isSelected
                          ? "border-[#c8101a] bg-[#c8101a] text-white"
                          : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]/60"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && (
                        <span
                          className={`font-mono text-[11px] ${
                            isSelected ? "text-white/90" : "text-[#100d0c]/65"
                          }`}
                        >
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Out-of-stock Amber Alert + Automatic In-Stock Alternatives (ES SearchItems) */}
          {isEs && activeOutOfStock && (
            <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4">
              <p className="text-xs font-black uppercase tracking-wider text-amber-900">
                ⚠ Temporalmente sin stock en Amazon.es
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900/85">
                Este modelo figura temporalmente agotado en Amazon España.
                {inStockAlternatives.length > 0
                  ? " Aquí tienes alternativas verificadas en stock ahora mismo:"
                  : " Puedes pulsar el botón para comprobar reposición u ofertas de otros vendedores."}
              </p>

              {inStockAlternatives.length > 0 && (
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {inStockAlternatives.map((alt) => (
                    <a
                      key={alt.asin}
                      href={alt.detail_page_url || "#"}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                    >
                      {(alt.image_medium_url || alt.image_large_url) && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                          <img
                            src={alt.image_medium_url || alt.image_large_url || ""}
                            alt={alt.title || "Alternativa en stock"}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#100d0c]">
                          {alt.title || alt.asin}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2">
                          {alt.price_display && (
                            <span className="font-mono text-xs font-black text-[#c8101a]">
                              {alt.price_display}
                            </span>
                          )}
                          <span className="font-mono text-[10px] font-bold text-emerald-700">
                            ✓ En stock
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {(product.materialSpec ||
        product.dimensionSpec ||
        product.originSpec ||
        product.useLevel) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.materialSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Material: {product.materialSpec}
            </span>
          )}
          {product.dimensionSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Formato: {product.dimensionSpec}
            </span>
          )}
          {product.originSpec && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Origen: {product.originSpec}
            </span>
          )}
          {product.useLevel && (
            <span className="rounded-xl bg-[#f5ede7] px-3 py-1 font-mono text-xs font-bold text-[#100d0c]">
              Nivel: {product.useLevel}
            </span>
          )}
        </div>
      )}

      <p className="mt-4 text-[16px] leading-relaxed text-[#100d0c]/85">
        {product.analysis}
      </p>

      {!compact && product.keySpecs?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-full border border-[#100d0c]/12 bg-[#faf6f3] px-3 py-1 text-xs font-semibold text-[#100d0c]/80"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      {!compact && (product.pros?.length > 0 || product.cons?.length > 0) && (
        <div className="mt-5 grid gap-4 border-t border-[#100d0c]/10 pt-5 sm:grid-cols-2">
          {product.pros?.length > 0 && (
            <div className="rounded-2xl bg-[#0a2a9c]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Puntos fuertes
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.pros.map((pro) => (
                  <li key={pro} className="flex gap-2">
                    <span className="font-black text-[#0a2a9c]">✓</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.cons?.length > 0 && (
            <div className="rounded-2xl bg-[#c8101a]/[0.05] p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                Aspectos a valorar
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
                {product.cons.map((con) => (
                  <li key={con} className="flex gap-2">
                    <span className="font-black text-[#c8101a]">–</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs text-[#100d0c]/60">
          {showLivePriceBlock && fetchedLabel
            ? `Precio y disponibilidad en Amazon.es consultados el ${fetchedLabel}. Sujetos a cambios en Amazon.`
            : "Enlace directo geolocalizado · Disponibilidad y precio actualizado en Amazon"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          hrefOverride={activeDetailUrl}
          label="Comprobar oferta"
        />
      </div>
    </article>
  );
}
