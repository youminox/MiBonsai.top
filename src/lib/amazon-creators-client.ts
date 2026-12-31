import { AMAZON_TAG_ES, type AmazonRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const MEMORY_TTL_MS = 10 * 60 * 1000;
const ASIN_RE = /^[A-Z0-9]{10}$/;

const itemCache = new Map<string, CacheEntry<AmazonLiveItem>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonVariation[] }>
>();
const inflightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | null {
  const hit = map.get(key);
  if (!hit) return null;
  if (hit.expiresAt <= Date.now()) {
    map.delete(key);
    return null;
  }
  return hit.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + MEMORY_TTL_MS });
}

function normalizeQuery(q: string): string {
  return q.trim();
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function postAmazonEndpoint<T>(
  cacheKey: string,
  payload: Record<string, unknown>,
  timeoutMs = 8000
): Promise<T | null> {
  const existing = inflightRequests.get(cacheKey);
  if (existing) {
    return (await existing) as T | null;
  }

  const reqPromise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      inflightRequests.delete(cacheKey);
    }
  })();

  inflightRequests.set(cacheKey, reqPromise);
  return reqPromise;
}

/**
 * Fetches live Amazon ES product items, search queries (chunked up to 6 per request),
 * and optional parent ASIN variations with in-memory caching & request deduplication.
 * In US mode, returns an empty non-live bundle to strictly comply with Hybrid Mode.
 */
export async function fetchAmazonBundle(params: {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  region: AmazonRegion;
}): Promise<AmazonBundleResult> {
  const empty: AmazonBundleResult = {
    live: false,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };

  if (params.region !== "ES") {
    return empty;
  }

  const cleanAsins = Array.from(
    new Set(
      (params.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );

  const cleanQueries = Array.from(
    new Set(
      (params.searchQueries || [])
        .map((q) => normalizeQuery(q))
        .filter(Boolean)
    )
  );

  const cleanVarAsin =
    params.variationAsin && ASIN_RE.test(params.variationAsin.trim().toUpperCase())
      ? params.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonVariation[] = [];
  let firstReason: string | undefined;

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, `ES:${asin}`);
    if (cached) {
      items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, `ES:${q.toLowerCase()}`);
    if (cached) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariations = false;
  if (cleanVarAsin) {
    const cachedVar = getCached(variationsCache, `ES:${cleanVarAsin}`);
    if (cachedVar) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVariations = true;
    }
  }

  const asinChunks = missingAsins.length > 0 ? chunkArray(missingAsins, 10) : [];
  const queryChunks = missingQueries.length > 0 ? chunkArray(missingQueries, 6) : [];
  const totalBatches = Math.max(asinChunks.length, queryChunks.length, needVariations ? 1 : 0);

  if (totalBatches > 0) {
    const batchPromises = Array.from({ length: totalBatches }, async (_, idx) => {
      const batchAsins = asinChunks[idx] || [];
      const batchQueries = queryChunks[idx] || [];
      const batchVarAsin = idx === 0 && needVariations ? cleanVarAsin : "";

      const key = JSON.stringify({
        a: "bundle",
        c: "ES",
        t: AMAZON_TAG_ES,
        asins: batchAsins,
        q: batchQueries,
        v: batchVarAsin,
      });

      const data = await postAmazonEndpoint<{
        ok?: boolean;
        live?: boolean;
        reason?: string;
        items?: Record<string, AmazonLiveItem>;
        searches?: Record<string, AmazonLiveItem[]>;
        dimensions?: string[];
        variations?: AmazonVariation[];
      }>(key, {
        action: "bundle",
        country: "ES",
        partner_tag: AMAZON_TAG_ES,
        asins: batchAsins,
        search_queries: batchQueries,
        ...(batchVarAsin ? { variation_asin: batchVarAsin } : {}),
      });

      if (!data?.ok) return;
      if (data.reason && !firstReason) firstReason = data.reason;

      if (data.items) {
        for (const [asin, item] of Object.entries(data.items)) {
          const upper = asin.toUpperCase();
          items[upper] = item;
          setCached(itemCache, `ES:${upper}`, item);
        }
      }

      if (data.searches) {
        for (const [q, list] of Object.entries(data.searches)) {
          const arr = Array.isArray(list) ? list : [];
          searches[q] = arr;
          setCached(searchCache, `ES:${q.toLowerCase()}`, arr);
          for (const it of arr) {
            if (it?.asin) {
              setCached(itemCache, `ES:${it.asin.toUpperCase()}`, it);
            }
          }
        }
      }

      if (batchVarAsin && Array.isArray(data.variations)) {
        dimensions = Array.isArray(data.dimensions) ? data.dimensions : [];
        variations = data.variations;
        setCached(variationsCache, `ES:${batchVarAsin}`, { dimensions, variations });
      }
    });

    await Promise.all(batchPromises);
  }

  const hasAnyLive =
    Object.values(items).some((it) => Boolean(it?.price_display || it?.image_large_url)) ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    live: hasAnyLive,
    items,
    searches,
    dimensions,
    variations,
    reason: hasAnyLive ? undefined : firstReason,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  region: AmazonRegion
): Promise<{ dimensions: string[]; variations: AmazonVariation[] }> {
  if (region !== "ES") return { dimensions: [], variations: [] };
  const clean = asin.trim().toUpperCase();
  if (!ASIN_RE.test(clean)) return { dimensions: [], variations: [] };

  const cached = getCached(variationsCache, `ES:${clean}`);
  if (cached) return cached;

  const data = await postAmazonEndpoint<{
    ok?: boolean;
    dimensions?: string[];
    variations?: AmazonVariation[];
  }>(`variations:ES:${clean}`, {
    action: "variations",
    country: "ES",
    partner_tag: AMAZON_TAG_ES,
    asin: clean,
  });

  const result = {
    dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
    variations: Array.isArray(data?.variations) ? data.variations : [],
  };
  setCached(variationsCache, `ES:${clean}`, result);
  return result;
}

export async function fetchAmazonAlternatives(
  keywords: string,
  region: AmazonRegion,
  excludeAsin?: string
): Promise<AmazonLiveItem[]> {
  if (region !== "ES") return [];
  const q = normalizeQuery(keywords);
  if (!q) return [];

  let results = getCached(searchCache, `ES:${q.toLowerCase()}`);
  if (!results) {
    const data = await postAmazonEndpoint<{
      ok?: boolean;
      results?: AmazonLiveItem[];
    }>(`search:ES:${q.toLowerCase()}`, {
      action: "search",
      country: "ES",
      partner_tag: AMAZON_TAG_ES,
      keywords: q,
      limit: 4,
    });
    results = Array.isArray(data?.results) ? data.results : [];
    setCached(searchCache, `ES:${q.toLowerCase()}`, results);
  }

  const excluded = (excludeAsin || "").toUpperCase();
  return results.filter(
    (item) =>
      item.in_stock &&
      !item.is_out_of_stock &&
      (!excluded || item.asin.toUpperCase() !== excluded)
  );
}

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return "";
  }
}
