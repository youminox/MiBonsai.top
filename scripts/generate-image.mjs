#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiBonsai.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mibonsai-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mibonsai-images";
const TOKEN = process.env.MIBONSAI_IMG_TOKEN || "mibonsai-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm low-angle tabletop framing showcasing forged steel blades and sculpted bonsai nebari",
  "50mm eye-level three-quarter perspective beside a sunlit cedar garden bench",
  "85mm shallow depth-of-field close-up highlighting volcanic akadama mineral grain and moss texture",
  "45-degree elevated workshop view displaying arranged pruning tools, wire rolls, and ceramic pot",
  "wide horizontal veranda framing with mature sculpted bonsai canopy silhouetted against soft garden bokeh",
  "clean side-profile natural studio shot emphasizing glazed cobalt ceramic contours and drainage mesh",
  "tight editorial macro on weathered hinoki wood table showing brass watering rose droplets on foliage",
  "overhead 60-degree flat-lay on dark slate stone featuring stainless soil sieves, scoops, and organic pellets",
  "dynamic three-quarter front angle capturing indoor tropical ficus beneath a warm full-spectrum grow bulb",
  "calm morning nursery perspective showing a rotating turntable supporting a freshly wired pre-bonsai",
];

const LIGHTINGS = [
  "soft filtered morning sunbeams passing through bamboo lattice shade",
  "warm late-afternoon golden-hour light grazing aged bark and glazed stoneware",
  "bright overcast Japanese courtyard daylight producing neutral accurate foliage greens",
  "crisp directional skylight inside a clean minimalist horticultural workshop",
  "high-key diffused veranda morning light highlighting brushed stainless steel and brass fittings",
  "warm amber autumn side-lighting accentuating crimson maple foliage and terracotta clay",
  "gentle midday open-shade illumination on a mossy stone garden shelf without harsh glare",
];

const SETTINGS = [
  "quiet Japanese-inspired cedar bonsai bench overlooking blurred mossy garden stones",
  "sunlit Mediterranean stone terrace with terracotta planters softly out of focus behind",
  "minimalist natural oak potter's workbench inside a tidy bonsai atelier",
  "traditional wooden tatami-edge display alcove with neutral plaster backdrop",
  "outdoor slatted pine nursery rack surrounded by dappled green leaf bokeh",
  "dark brushed-slate potting mat inside a bright modern horticultural studio",
  "sun-dappled courtyard garden path lined with raked pale river gravel",
  "warm sunlit apartment windowsill shelf with soft linen curtain light diffusion",
  "rustic weathered hinoki wood potting bench beside small ceramic glaze samples",
  "peaceful botanical greenhouse wooden bench with soft mist in the background",
];

const PALETTES = [
  "forged carbon-black steel, warm ochre akadama clay, deep pine needle green, pale cream plaster",
  "glazed cobalt blue ceramic, weathered brown cypress bark, crimson maple accents, warm cedar",
  "brushed stainless steel, terracotta Yixing unglazed clay, emerald velvet moss, soft ivory light",
  "anodized bronze wire, dark volcanic basalt gravel, muted sage foliage, natural oak wood",
  "golden brass watering rose, rich moist soil umber, crisp spring leaf green, slate gray",
  "matte charcoal canvas roll, pale beige kanuma granules, warm walnut tabletop, sunlit cream",
  "deep forest juniper green, weathered driftwood jin pale tan, ceramic indigo, soft morning mist",
  "warm sandstone table, burnt sienna autumn leaves, matte obsidian shears, natural linen tones",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, idx, usedList) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`
    );
  }

  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`REFUSED: ${item.slug} is not transactional with requiresImage=true.`);
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 7 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 5 + 3) % PALETTES.length];

  const prompt = `${item.uniqueVisualBrief}. Camera angle: ${angle}. Setting: ${setting}. Lighting: ${lighting}. Color palette: ${palette}. Photorealistic DSLR editorial photography, zero text, zero logos, zero watermarks.`;

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mibonsai-token": TOKEN,
    },
    body: JSON.stringify({ slug: item.slug, prompt }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: HTTP ${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const info = await compressUnderLimit(rawBuf, outPath);
  if (info.bytes >= MAX_BYTES) {
    fs.unlinkSync(outPath);
    throw new Error(`Compressed image still >= 100 KB (${info.bytes} bytes) for ${item.slug}`);
  }

  const filtered = usedList.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    cameraAngle: angle,
    setting,
    lighting,
    palette,
    width: info.width,
    height: info.height,
    bytes: info.bytes,
    quality: info.quality,
    model: "gpt-image-2.5-flare",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(filtered);
  console.log(
    `[OK] ${item.slug}.webp saved (${(info.bytes / 1024).toFixed(1)} KB, ${info.width}x${info.height}, q=${info.quality})`
  );
}

async function main() {
  if (!fs.existsSync(SEO_PLAN_PATH)) {
    throw new Error("data/seo-plan.json not found.");
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);

  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${required.length} requiresImage items (> ${MAX_TOTAL_IMAGES} hard cap).`);
  }

  const slugFlagIdx = process.argv.indexOf("--slug");
  const allFlag = process.argv.includes("--all-required");

  let targets = [];
  if (slugFlagIdx >= 0 && process.argv[slugFlagIdx + 1]) {
    const slug = process.argv[slugFlagIdx + 1];
    const idx = required.findIndex((r) => r.slug === slug);
    if (idx < 0) throw new Error(`Slug "${slug}" is not in the 20 requiresImage transactional items.`);
    targets = [{ item: required[idx], idx }];
  } else if (allFlag) {
    targets = required.map((item, idx) => ({ item, idx }));
  } else {
    console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
    process.exit(0);
  }

  for (const { item, idx } of targets) {
    const usedList = loadUsedPrompts();
    await generateOne(item, idx, usedList);
  }

  console.log(`Done. Total WebP images on disk: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
