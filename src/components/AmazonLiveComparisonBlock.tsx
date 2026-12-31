"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonAlternatives,
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
  sectionId?: string;
  compact?: boolean;
  showRank?: boolean;
}

interface HydratedProduct {
  product: ArticleProduct;
  liveItem: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonVariation[];
  dimensions: string[];
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
  sectionId,
  compact = false,
  showRank = true,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [liveItemsMap, setLiveItemsMap] = useState<Record<string, AmazonLiveItem>>({});
  const [liveSearchesMap, setLiveSearchesMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [extraAltsMap, setExtraAltsMap] = useState<Record<string, AmazonLiveItem[]>>({});
  const [variationsByAsin, setVariationsByAsin] = useState<
    Record<string, { dimensions: string[]; variations: AmazonVariation[] }>
  >({});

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

  const productsSignature = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES || ""}`).join("::"),
    [products]
  );

  useEffect(() => {
    let cancelled = false;

    if (region !== "ES" || products.length === 0) {
      setLiveItemsMap({});
      setLiveSearchesMap({});
      setExtraAltsMap({});
      setVariationsByAsin({});
      return;
    }

    const asins = products
      .map((p) => (p.asinES || "").trim().toUpperCase())
      .filter(Boolean);
    const searchQueries = products
      .filter((p) => !p.asinES && p.queryES)
      .map((p) => p.queryES.trim())
      .filter(Boolean);
    const primaryAsin = asins[0] || "";

    (async () => {
      const bundle = await fetchAmazonBundle({
        asins,
        searchQueries,
        variationAsin: primaryAsin || undefined,
        region: "ES",
      });

      if (cancelled) return;

      setLiveItemsMap(bundle.items);
      setLiveSearchesMap(bundle.searches);

      const nextVars: Record<
        string,
        { dimensions: string[]; variations: AmazonVariation[] }
      > = {};
      if (primaryAsin && bundle.variations.length > 0) {
        nextVars[primaryAsin] = {
          dimensions: bundle.dimensions,
          variations: bundle.variations,
        };
      }

      // Resolve primary live ASIN from search results if article products had no hardcoded ASIN
      const firstProd = products[0];
      const firstLive =
        (firstProd?.asinES && bundle.items[firstProd.asinES.toUpperCase()]) ||
        (firstProd?.queryES && bundle.searches[firstProd.queryES.trim()]?.[0]) ||
        null;

      if (firstLive?.asin && !nextVars[firstLive.asin]) {
        const vRes = await fetchAmazonVariations(firstLive.asin, "ES");
        if (!cancelled && vRes.variations.length > 0) {
          nextVars[firstLive.asin] = vRes;
        }
      }

      if (!cancelled) {
        setVariationsByAsin(nextVars);
      }

      // Fetch SearchItems alternatives for any out-of-stock ASIN item lacking search alternatives
      const oosProducts = products.filter((p) => {
        const asinKey = (p.asinES || "").trim().toUpperCase();
        const item = asinKey ? bundle.items[asinKey] : null;
        return Boolean(item?.is_out_of_stock && p.queryES);
      });

      if (oosProducts.length > 0) {
        const altPairs = await Promise.all(
          oosProducts.slice(0, 3).map(async (p) => {
            const alts = await fetchAmazonAlternatives(
              p.queryES,
              "ES",
              p.asinES
            );
            return [p.name, alts] as const;
          })
        );
        if (!cancelled) {
          const altsRecord: Record<string, AmazonLiveItem[]> = {};
          for (const [name, alts] of altPairs) {
            altsRecord[name] = alts;
          }
          setExtraAltsMap(altsRecord);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [region, productsSignature, products]);

  const hydrated: HydratedProduct[] = useMemo(() => {
    return products.map((product) => {
      if (region !== "ES") {
        return {
          product,
          liveItem: null,
          alternatives: [],
          variations: [],
          dimensions: [],
        };
      }

      const asinKey = (product.asinES || "").trim().toUpperCase();
      const queryKey = (product.queryES || "").trim();
      const searchHits = (queryKey && liveSearchesMap[queryKey]) || [];

      const liveItem: AmazonLiveItem | null =
        (asinKey && liveItemsMap[asinKey]) ||
        searchHits.find((h) => h.in_stock && !h.is_out_of_stock) ||
        searchHits[0] ||
        null;

      const altsFromSearch = searchHits.filter(
        (h) =>
          h.in_stock &&
          !h.is_out_of_stock &&
          (!liveItem || h.asin !== liveItem.asin)
      );
      const alternatives =
        extraAltsMap[product.name]?.length
          ? extraAltsMap[product.name]
          : altsFromSearch;

      const varEntry = liveItem?.asin ? variationsByAsin[liveItem.asin] : undefined;

      return {
        product,
        liveItem,
        alternatives,
        variations: varEntry?.variations || [],
        dimensions: varEntry?.dimensions || [],
      };
    });
  }, [products, region, liveItemsMap, liveSearchesMap, extraAltsMap, variationsByAsin]);

  const hasAnyLivePrice = useMemo(
    () =>
      region === "ES" &&
      hydrated.some((h) => Boolean(h.liveItem?.price_display)),
    [region, hydrated]
  );

  const latestFetchedAt = useMemo(() => {
    if (!hasAnyLivePrice) return "";
    const firstTs = hydrated.find((h) => h.liveItem?.fetched_at)?.liveItem?.fetched_at;
    return formatAmazonFetchedAt(firstTs);
  }, [hasAnyLivePrice, hydrated]);

  if (products.length === 0) return null;

  return (
    <section id={sectionId} className="mt-12 scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="ravel-h text-3xl sm:text-4xl">{heading}</h2>

        {products.length > 1 && (
          <div
            className="inline-flex items-center rounded-full border border-[#100d0c]/15 bg-white p-1 shadow-xs"
            role="tablist"
            aria-label="Cambiar vista de productos recomendados"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-bold transition-colors ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-4 py-1.5 font-mono text-xs font-bold transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {hydrated.map((entry, idx) => (
            <AmazonProductCard
              key={entry.product.name}
              product={entry.product}
              rankIndex={showRank ? idx : undefined}
              compact={compact}
              region={region}
              liveItem={entry.liveItem}
              alternatives={entry.alternatives}
              variations={entry.variations}
              dimensions={entry.dimensions}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-[#100d0c]/15 bg-white shadow-sm">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#100d0c] text-[#ece0d8]">
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Modelo
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Ideal para
                </th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Especificaciones
                </th>
                {hasAnyLivePrice && (
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Precio Amazon.es
                  </th>
                )}
                <th className="px-4 py-3.5 text-right font-mono text-xs font-bold uppercase">
                  Enlace
                </th>
              </tr>
            </thead>
            <tbody>
              {hydrated.map((entry, idx) => {
                const { product, liveItem } = entry;
                const imgUrl =
                  region === "ES"
                    ? liveItem?.image_medium_url || liveItem?.image_large_url
                    : null;
                const showRowPrice = Boolean(
                  region === "ES" && liveItem?.price_display
                );
                const specs = [
                  product.materialSpec,
                  product.dimensionSpec,
                  ...(product.keySpecs || []).slice(0, 2),
                ].filter(Boolean);

                return (
                  <tr
                    key={product.name}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#faf5f2]"}
                  >
                    <td className="border-t border-[#100d0c]/10 px-4 py-4">
                      <div className="flex items-center gap-3">
                        {imgUrl && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1">
                            <img
                              src={imgUrl}
                              alt={product.name}
                              loading="lazy"
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          {product.badge && (
                            <span className="inline-flex rounded-full bg-[#c8101a]/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                              {product.badge}
                            </span>
                          )}
                          <p className="mt-1 font-black text-[#100d0c]">
                            {product.name}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="border-t border-[#100d0c]/10 px-4 py-4 text-xs leading-relaxed text-[#100d0c]/85">
                      {product.bestFor}
                    </td>

                    <td className="border-t border-[#100d0c]/10 px-4 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {specs.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="rounded-lg bg-[#f5ede7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#100d0c]/85"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>

                    {hasAnyLivePrice && (
                      <td className="border-t border-[#100d0c]/10 px-4 py-4 whitespace-nowrap">
                        {showRowPrice ? (
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-base font-black text-[#100d0c]">
                                {liveItem?.price_display}
                              </span>
                              {liveItem?.list_price_display &&
                                liveItem.list_price_display !==
                                  liveItem.price_display && (
                                  <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                                    {liveItem.list_price_display}
                                  </span>
                                )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {typeof liveItem?.savings_percentage === "number" &&
                                liveItem.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{liveItem.savings_percentage}%
                                  </span>
                                )}
                              {liveItem?.in_stock && !liveItem?.is_out_of_stock && (
                                <span className="font-mono text-[11px] font-bold text-emerald-700">
                                  ✓ En stock
                                </span>
                              )}
                              {liveItem?.is_out_of_stock && (
                                <span className="font-mono text-[11px] font-bold text-amber-800">
                                  ⚠ Sin stock
                                </span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-[#100d0c]/55">
                            Consultar en Amazon.es
                          </span>
                        )}
                      </td>
                    )}

                    <td className="border-t border-[#100d0c]/10 px-4 py-4 text-right">
                      <AmazonButton
                        queryES={product.queryES}
                        queryUS={product.queryUS}
                        asinES={liveItem?.asin || product.asinES}
                        asinUS={product.asinUS}
                        hrefOverride={
                          region === "ES" ? liveItem?.detail_page_url : null
                        }
                        label="Ver"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {hasAnyLivePrice && latestFetchedAt && (
            <div className="border-t border-[#100d0c]/10 bg-[#faf5f2] px-4 py-2.5 font-mono text-[11px] text-[#100d0c]/65">
              Precios y disponibilidad de Amazon.es consultados el {latestFetchedAt}.
              Sujetos a variación en el momento de la compra.
            </div>
          )}
        </div>
      )}
    </section>
  );
}
