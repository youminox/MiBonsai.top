#!/usr/bin/env node
/**
 * Builds lightweight data/article-index.json (ArticleCardDTO[]) from src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const OUT_FILE = path.join(ROOT, "data", "article-index.json");

if (!fs.existsSync(ARTICLES_DIR)) {
  fs.writeFileSync(OUT_FILE, "[]\n", "utf8");
  console.log("No articles dir found; wrote empty article-index.json");
  process.exit(0);
}

const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const index = [];
for (const file of files) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype ?? null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: art.wordCount || 0,
    requiresImage: Boolean(art.requiresImage && art.image),
    image: art.requiresImage && art.image ? art.image : null,
    imageWidth: art.requiresImage && art.image ? art.imageWidth || 840 : null,
    imageHeight: art.requiresImage && art.image ? art.imageHeight || 560 : null,
    imageAlt: art.requiresImage && art.image ? art.imageAlt || art.title : null,
    readTime: art.readTime || `${Math.max(4, Math.ceil((art.wordCount || 1100) / 210))} min de lectura`,
    seoStatus: art.seoStatus === "vault" ? "vault" : "indexed",
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt || art.releaseAt,
    updatedAt: art.updatedAt || art.releaseAt,
  });
}

fs.writeFileSync(OUT_FILE, "[\n" + index.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} entries.`);
