#!/usr/bin/env node
/**
 * Syncs status ("completed" | "pending") in data/seo-plan.json against src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const existing = new Set(
  fs.existsSync(ARTICLES_DIR)
    ? fs
        .readdirSync(ARTICLES_DIR)
        .filter((f) => f.endsWith(".json"))
        .map((f) => f.replace(/\.json$/, ""))
    : []
);

let done = 0;
for (const item of plan) {
  if (existing.has(item.slug)) {
    item.status = "completed";
    done++;
  } else {
    item.status = "pending";
  }
}

fs.writeFileSync(PLAN_PATH, "[\n" + plan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n", "utf8");
console.log(`Synced data/seo-plan.json: ${done}/${plan.length} completed.`);
