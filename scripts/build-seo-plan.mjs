#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (340 unique, zero-cannibalization SEO entries for MiBonsai.top):
 * - 170 transactional (82 single-product, 40 product-type, 16 top-ranking, 11 brand, 21 vs-comparison)
 * - 170 informational (Google Trends evergreen cultivation, species, pests, pruning, repotting, watering, wiring)
 * - 20 requiresImage=true transactional star items (all Day-1 indexed)
 * - 68 Day-1 indexed (20%, releaseAt 2026-12-29) across all 8 clusters
 * - 272 vault (80%) dripped daily over 120 days (2026-12-30..2027-04-28) at 68/30 days (20%/month) in Round-Robin
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-29";

// Helper to add days to YYYY-MM-DD in UTC
function addDaysIso(baseIso, days) {
  const dt = new Date(`${baseIso}T12:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

// Each item: [cluster, subtype, slug, primaryKeyword, title, amazonBrandsModels, day1Priority, imageBriefOrNull]
// Subtype counts target: top-ranking=16, single-product=82, product-type=40, brand=11, vs-comparison=21 (Total=170)
const TX_RAW = [
  // =========================================================================
  // CLUSTER 1: herramientas-poda-bonsai (34 TX: 2 top, 18 single, 7 type, 3 brand, 4 vs)
  // Day-1 TX target: 7 (incl. 4 with image)
  // =========================================================================
  ["herramientas-poda-bonsai", "top-ranking", "mejores-herramientas-bonsai-calidad-precio", "mejores herramientas bonsai calidad precio", "Mejores Herramientas para Bonsái Calidad-Precio en Amazon", ["Wazakura Satsuki S58C", "TianBonsai Podadora Cóncava Master", "Ryuga Cortaalambres Inox", "Kaneshin Tijera Pinzado"], true, "Japanese forged carbon steel Satsuki bonsai pruning shears and concave branch cutter laid neatly on a cedar atelier workbench beside a small pine bonsai"],
  ["herramientas-poda-bonsai", "top-ranking", "mejores-kits-herramientas-bonsai-amazon", "mejores kits herramientas bonsai", "Mejores Kits y Maletines de Herramientas para Bonsái en Amazon", ["Wazakura Kit 5 Piezas Japón", "TianBonsai Kit Profesional 6 Piezas", "TianBonsai Kit Maestro 10 Piezas", "Ryuga Set Iniciación"], true, "Unrolled dark waxed-canvas bonsai tool roll holding five forged steel Japanese tools including shears, concave cutter, wire cutter, root rake, and tweezers"],
  ["herramientas-poda-bonsai", "single-product", "tijeras-bonsai-wazakura-satsuki-acero-s58c", "tijeras bonsai wazakura satsuki s58c", "Wazakura Tijeras Satsuki S58C 180 mm: Análisis y Opiniones", ["Wazakura Tijeras Satsuki S58C 180 mm", "Wazakura Ashinaga 200 mm", "TianBonsai Tijera Pinzado 180 mm"], true, "Close-up editorial photograph of black forged carbon-steel Japanese Satsuki butterfly bonsai scissors trimming fine green elm foliage in crisp morning light"],
  ["herramientas-poda-bonsai", "single-product", "podadora-concava-wazakura-200mm-analisis", "podadora concava wazakura 200mm", "Wazakura Podadora Cóncava 200 mm Made in Japan: Análisis", ["Wazakura Podadora Cóncava 200 mm S58C", "TianBonsai Podadora Cóncava Master 205 mm", "Ryuga Podadora Cóncava Inox 205 mm"], true, "Hand-forged black carbon steel concave branch cutter resting next to a freshly pruned bonsai maple branch showing a clean recessed oval cut on dark slate"],
  ["herramientas-poda-bonsai", "single-product", "podadora-concava-tianbonsai-serie-master-205mm", "podadora concava tianbonsai master 205mm", "TianBonsai Podadora Cóncava Serie Master 205 mm: Análisis Real", ["TianBonsai Podadora Cóncava Master 205 mm", "Wazakura Podadora Cóncava 200 mm", "Ryuga Podadora Cóncava 205 mm"], true, null],
  ["herramientas-poda-bonsai", "brand", "mejores-herramientas-wazakura-japan-amazon", "herramientas bonsai wazakura japan", "Herramientas Wazakura Japan en Amazon: Catálogo y Modelos", ["Wazakura Satsuki S58C", "Wazakura Ashinaga 200 mm", "Wazakura Podadora Cóncava", "Wazakura Kit 3 Piezas"], true, null],
  ["herramientas-poda-bonsai", "vs-comparison", "wazakura-japan-vs-tianbonsai-herramientas", "wazakura vs tianbonsai", "Wazakura Japan vs TianBonsai: Comparativa de Acero y Filo", ["Wazakura Japan S58C", "TianBonsai Master 4Cr13MoV", "TianBonsai Standard 3Cr13"], true, null],

  ["herramientas-poda-bonsai", "single-product", "tijeras-bonsai-wazakura-ashinaga-mango-largo", "tijeras bonsai wazakura ashinaga", "Wazakura Tijeras Ashinaga 200 mm Mango Largo: Análisis", ["Wazakura Ashinaga 200 mm", "Wazakura Satsuki 180 mm", "Ryuga Tijera Larga Inox"], false, null],
  ["herramientas-poda-bonsai", "single-product", "podadora-esferica-wazakura-knob-cutter-210mm", "podadora esferica wazakura knob cutter", "Wazakura Podadora Esférica (Knob Cutter) 210 mm: Análisis", ["Wazakura Knob Cutter 210 mm", "TianBonsai Vaciadora Esférica 205 mm", "Ryuga Knob Cutter Inox"], false, null],
  ["herramientas-poda-bonsai", "single-product", "kit-iniciacion-bonsai-wazakura-3-piezas", "kit iniciacion bonsai wazakura 3 piezas", "Wazakura Kit Iniciación 3 Piezas: Análisis para Principiantes", ["Wazakura Kit 3 Piezas", "Wazakura Kit 5 Piezas", "TianBonsai Set 6 Piezas"], false, null],
  ["herramientas-poda-bonsai", "single-product", "pinzas-bonsai-wazakura-espatula-rastrillo", "pinzas bonsai wazakura espatula", "Wazakura Pinzas con Espátula y Rastrillo 2 en 1: Análisis", ["Wazakura Pinzas Inox 220 mm", "TianBonsai Pinzas Espátula", "Ryuga Pinzas Rectas"], false, null],
  ["herramientas-poda-bonsai", "single-product", "rastrillo-raices-bonsai-wazakura-3-puas", "rastrillo raices bonsai wazakura", "Wazakura Rastrillo de Raíces 3 Púas Inoxidable: Análisis", ["Wazakura Rastrillo 3 Púas", "Ryuga Gancho Raíces", "TianBonsai Rastrillo Inox"], false, null],
  ["herramientas-poda-bonsai", "single-product", "alicate-jin-bonsai-wazakura-210mm", "alicate jin bonsai wazakura", "Wazakura Alicate para Jin 210 mm Acero Japonés: Análisis", ["Wazakura Alicate Jin 210 mm", "TianBonsai Alicate Jin 205 mm", "Ryuga Alicate Jin Inox"], false, null],
  ["herramientas-poda-bonsai", "single-product", "partidor-troncos-bonsai-wazakura-splitter", "partidor troncos bonsai wazakura", "Wazakura Partidor de Troncos (Trunk Splitter) 205 mm: Análisis", ["Wazakura Trunk Splitter 205 mm", "TianBonsai Partidor Troncos Master", "Ryuga Trunk Splitter"], false, null],
  ["herramientas-poda-bonsai", "single-product", "podadora-esferica-tianbonsai-205mm", "podadora esferica tianbonsai 205mm", "TianBonsai Podadora Esférica 205 mm: Análisis Calidad-Precio", ["TianBonsai Knob Cutter 205 mm", "Wazakura Knob Cutter 210 mm", "Ryuga Vaciadora Esférica"], false, null],
  ["herramientas-poda-bonsai", "single-product", "tijeras-pinzado-tianbonsai-180mm-defoliado", "tijeras pinzado tianbonsai 180mm", "TianBonsai Tijeras de Pinzado y Defoliado 180 mm: Análisis", ["TianBonsai Tijera 180 mm", "Wazakura Satsuki 180 mm", "Ryuga Tijera Inox 180 mm"], false, null],
  ["herramientas-poda-bonsai", "single-product", "kit-maestro-tianbonsai-10-piezas-inoxidable", "kit maestro tianbonsai 10 piezas", "TianBonsai Kit Maestro 10 Piezas Acero Inoxidable: Análisis", ["TianBonsai Kit 10 Piezas Master", "TianBonsai Set 6 Piezas", "Wazakura Kit 5 Piezas"], false, null],
  ["herramientas-poda-bonsai", "single-product", "podadora-concava-ryuga-acero-inoxidable-205mm", "podadora concava ryuga acero inoxidable", "Ryuga Podadora Cóncava Inoxidable 205 mm: Análisis y Filo", ["Ryuga Cóncava Inox 205 mm", "TianBonsai Master 205 mm", "Wazakura Cóncava S58C"], false, null],
  ["herramientas-poda-bonsai", "single-product", "tijeras-bonsai-ryuga-acero-inoxidable-180mm", "tijeras bonsai ryuga acero inoxidable", "Ryuga Tijeras de Pinzado Acero Inoxidable 180 mm: Análisis", ["Ryuga Tijera Pinzado 180 mm", "Wazakura Ashinaga Inox", "TianBonsai Tijera 180 mm"], false, null],
  ["herramientas-poda-bonsai", "single-product", "gancho-raices-bonsai-ryuga-ergonomico", "gancho desenredador raices bonsai ryuga", "Ryuga Gancho Desenredador de Raíces Ergonómico: Análisis", ["Ryuga Root Hook", "Wazakura Rastrillo 3 Púas", "TianBonsai Gancho Raíces"], false, null],
  ["herramientas-poda-bonsai", "single-product", "sierra-plegable-bonsai-ars-300l-analisis", "sierra plegable bonsai ars", "ARS Sierra Plegable de Precisión para Prebonsái y Raíces", ["ARS IK-10 / 210DX", "Wazakura Sierra Bonsái", "Silky Pocketboy 130"], false, null],
  ["herramientas-poda-bonsai", "single-product", "piedra-sabitori-aceite-camelia-kurobara-bonsai", "piedra sabitori aceite camelia bonsai", "Wazakura Piedra Sabitori y Aceite de Camelia Kurobara: Análisis", ["Wazakura Sabitori Rust Eraser", "Kurobara Aceite de Camelia 100%", "Wazakura Kit Limpieza"], false, null],
  ["herramientas-poda-bonsai", "product-type", "mejores-tijeras-pinzado-defoliado-bonsai", "mejores tijeras pinzado bonsai", "Mejores Tijeras de Pinzado y Defoliado para Bonsái en Amazon", ["Wazakura Satsuki S58C", "Wazakura Ashinaga 200 mm", "Ryuga Inox 180 mm", "TianBonsai 180 mm"], false, null],
  ["herramientas-poda-bonsai", "product-type", "mejores-podadoras-concavas-bonsai-amazon", "mejores podadoras concavas bonsai", "Mejores Podadoras Cóncavas para Bonsái: Guía de Compra", ["Wazakura Cóncava 200 mm", "TianBonsai Master 205 mm", "Ryuga Cóncava Inox", "Kaneshin No. 3"], false, null],
  ["herramientas-poda-bonsai", "product-type", "mejores-podadoras-esfericas-vaciadoras-bonsai", "mejores podadoras esfericas bonsai", "Mejores Podadoras Esféricas (Vaciadoras) para Bonsái en Amazon", ["Wazakura Knob Cutter 210 mm", "TianBonsai Esférica 205 mm", "Ryuga Vaciadora Inox"], false, null],
  ["herramientas-poda-bonsai", "product-type", "mejores-rastrillos-ganchos-raices-bonsai", "mejores rastrillos ganchos raices bonsai", "Mejores Rastrillos y Ganchos de Raíces para Trasplantar Bonsáis", ["Wazakura Rastrillo 3 Púas", "Ryuga Root Hook", "TianBonsai Rastrillo Inox"], false, null],
  ["herramientas-poda-bonsai", "product-type", "mejores-herramientas-madera-muerta-jin-shari", "herramientas madera muerta jin shari bonsai", "Mejores Alicates Jin y Gubias para Madera Muerta Shari", ["Wazakura Alicate Jin", "TianBonsai Kit Gubias Madera Muerta", "Ryuga Alicate Jin"], false, null],
  ["herramientas-poda-bonsai", "product-type", "mejores-podadoras-raices-gruesas-sierras-bonsai", "podadora raices gruesas sierra bonsai", "Mejores Podadoras de Raíces Gruesas y Sierras de Bonsái", ["TianBonsai Podadora Raíces 205 mm", "Wazakura Cortarraíces", "ARS Sierra Plegable"], false, null],
  ["herramientas-poda-bonsai", "product-type", "mejores-productos-mantenimiento-afilado-bonsai", "mantenimiento afilado herramientas bonsai", "Mejores Piedras Sabitori, Afiladores y Aceites de Camelia", ["Wazakura Sabitori", "Kurobara Aceite Camelia", "Piedra Afilado Grano 1000/3000"], false, null],
  ["herramientas-poda-bonsai", "brand", "mejores-herramientas-tianbonsai-estandar-master", "herramientas tianbonsai opiniones", "Herramientas TianBonsai: Serie Estándar vs Master en Amazon", ["TianBonsai Master 4Cr13MoV", "TianBonsai Standard 3Cr13", "TianBonsai Kit 6 Piezas"], false, null],
  ["herramientas-poda-bonsai", "brand", "mejores-herramientas-ryuga-kaneshin-amazon", "herramientas bonsai ryuga kaneshin", "Herramientas Ryuga y Kaneshin: Guía de Gamas y Modelos", ["Ryuga Inox Series", "Ryuga Carbon Series", "Kaneshin Seki Japan"], false, null],
  ["herramientas-poda-bonsai", "vs-comparison", "tianbonsai-vs-ryuga-herramientas-bonsai", "tianbonsai vs ryuga", "TianBonsai vs Ryuga: Comparativa de Calidad-Precio en Amazon", ["TianBonsai Master 205 mm", "Ryuga Inoxidable 205 mm"], false, null],
  ["herramientas-poda-bonsai", "vs-comparison", "herramientas-bonsai-acero-inoxidable-vs-carbono", "herramientas bonsai acero inoxidable vs carbono", "Herramientas de Bonsái: Acero Inoxidable vs Acero al Carbono", ["Wazakura S58C Carbono", "TianBonsai 4Cr13MoV Inox", "Ryuga Inox"], false, null],
  ["herramientas-poda-bonsai", "vs-comparison", "podadora-concava-vs-esferica-cual-comprar", "podadora concava vs esferica bonsai", "Podadora Cóncava vs Esférica (Knob Cutter): Cuál Comprar Primero", ["Wazakura Cóncava 200 mm", "Wazakura Esférica 210 mm", "TianBonsai 205 mm"], false, null],

  // =========================================================================
  // CLUSTER 2: arboles-kits-bonsai (30 TX: 2 top, 15 single, 6 type, 3 brand, 4 vs)
  // Day-1 TX target: 6 (incl. 4 with image)
  // =========================================================================
  ["arboles-kits-bonsai", "top-ranking", "mejores-arboles-bonsai-naturales-amazon", "mejores arboles bonsai naturales comprar", "Mejores Árboles Bonsái Naturales para Comprar en Amazon", ["Mistral Bonsai Ficus Retusa", "Mistral Bonsai Olmo Chino", "Brussel's Bonsai Green Mound Juniper", "Kentis Zelkova"], true, "Healthy mature miniature Ficus Retusa and Chinese Elm bonsai trees arranged side by side on a sunlit slatted cedar veranda bench"],
  ["arboles-kits-bonsai", "top-ranking", "mejores-kits-cultivo-bonsai-principiantes", "mejores kits cultivo bonsai principiantes", "Mejores Kits de Cultivo de Bonsái para Principiantes y Regalo", ["Planters' Choice Bonsai Starter Kit", "Avergo Bonsai Tree Kit", "Garden Republic Bonsai Kit", "Cultivea Kit Bonsái Bio"], true, "Complete beginner bonsai seed starter box open on a bright oak table showing biodegradable pots, compressed soil discs, wooden plant markers, and mini shears"],
  ["arboles-kits-bonsai", "single-product", "mistral-bonsai-ficus-retusa-analisis-opiniones", "mistral bonsai ficus retusa opiniones", "Mistral Bonsai Ficus Retusa 5–8 Años: Análisis y Opiniones", ["Mistral Bonsai Ficus Retusa", "DECOALIVE Ficus Ginseng", "Brussel's Ginseng Grafted Ficus"], true, "Sculpted Ficus Retusa indoor bonsai with thick aerial roots planted in a dark blue oval ceramic pot next to a bright sunlit apartment window"],
  ["arboles-kits-bonsai", "single-product", "lego-icons-bonsai-10281-analisis-opiniones", "lego bonsai 10281 opiniones", "LEGO Icons Bonsái 10281 (878 Piezas): Análisis y Alternativas", ["LEGO Icons Bonsái 10281", "LEGO Icons Jardín Japonés 10315", "LEGO Icons Arce Japonés 10348"], true, "Detailed miniature botanical brick-built cherry blossom bonsai tree resting on a slatted wood display stand on a modern minimalist desk in soft daylight"],
  ["arboles-kits-bonsai", "single-product", "planters-choice-bonsai-starter-kit-analisis", "planters choice bonsai starter kit opiniones", "Planters' Choice Bonsai Starter Kit: Análisis Real de Germinación", ["Planters' Choice Bonsai Kit 4 Árboles", "Avergo Bonsai Tree Kit", "Garden Republic Kit"], true, null],
  ["arboles-kits-bonsai", "vs-comparison", "bonsai-vivo-formado-vs-kit-semillas-comprar", "bonsai vivo vs kit de semillas", "Bonsái Vivo Formado vs Kit de Semillas: Qué Conviene Comprar", ["Mistral Bonsai Ficus Retusa", "Planters' Choice Bonsai Starter Kit", "Brussel's Bonsai Juniper"], true, null],

  ["arboles-kits-bonsai", "single-product", "mistral-bonsai-olmo-chino-ulmus-parvifolia", "mistral bonsai olmo chino comprar", "Mistral Bonsai Olmo Chino (Ulmus parvifolia): Análisis y Cuidados", ["Mistral Bonsai Olmo Chino", "Kentis Zelkova / Olmo", "Brussel's Chinese Elm"], false, null],
  ["arboles-kits-bonsai", "single-product", "mistral-bonsai-carmona-microphylla-opiniones", "mistral bonsai carmona microphylla", "Mistral Bonsai Carmona (Árbol del Té): Análisis y Floración", ["Mistral Bonsai Carmona", "Brussel's Fukien Tea Bonsai", "DECOALIVE Carmona"], false, null],
  ["arboles-kits-bonsai", "single-product", "mistral-bonsai-olivo-mediterraneo-opiniones", "mistral bonsai olivo comprar amazon", "Mistral Bonsai Olivo (Olea europaea): Análisis y Resistencia", ["Mistral Bonsai Olivo 8 Años", "Kentis Bonsái Olivo", "PurPlant Olivo Bonsái"], false, null],
  ["arboles-kits-bonsai", "single-product", "brussels-bonsai-green-mound-juniper-analisis", "brussels bonsai green mound juniper", "Brussel's Bonsai Green Mound Juniper (Enebro): Análisis Amazon", ["Brussel's Green Mound Juniper", "9GreenBox Juniper Bonsai", "Mistral Bonsai Enebro"], false, null],
  ["arboles-kits-bonsai", "single-product", "brussels-bonsai-ginseng-grafted-ficus-analisis", "brussels bonsai ginseng ficus", "Brussel's Bonsai Ginseng Grafted Ficus: Análisis para Interior", ["Brussel's Ginseng Ficus", "DECOALIVE Ficus Ginseng", "Mistral Ficus Retusa"], false, null],
  ["arboles-kits-bonsai", "single-product", "brussels-bonsai-dwarf-jade-portulacaria-afra", "brussels bonsai dwarf jade portulacaria", "Brussel's Bonsai Dwarf Jade (Portulacaria afra): Análisis", ["Brussel's Dwarf Jade Bonsai", "Mistral Portulacaria afra", "9GreenBox Jade Bonsai"], false, null],
  ["arboles-kits-bonsai", "single-product", "brussels-bonsai-satsuki-azalea-opiniones", "brussels bonsai satsuki azalea", "Brussel's Bonsai Satsuki Azalea con Flor: Análisis en Amazon", ["Brussel's Satsuki Azalea", "Mistral Azalea Bonsái", "Kanuma Sustrato Ácido"], false, null],
  ["arboles-kits-bonsai", "single-product", "avergo-bonsai-tree-kit-deluxe-opiniones", "avergo bonsai tree kit opiniones", "Avergo Bonsai Tree Kit Deluxe (5 Semillas): Análisis Completo", ["Avergo Bonsai Tree Kit", "Planters' Choice Bonsai Kit", "Garden Republic Bonsai Kit"], false, null],
  ["arboles-kits-bonsai", "single-product", "garden-republic-bonsai-seed-starter-kit", "garden republic bonsai kit opiniones", "Garden Republic Bonsai Seed Starter Kit: Análisis y Contenido", ["Garden Republic Bonsai Kit", "Planters' Choice Kit", "Cultivea Kit Bonsái Bio"], false, null],
  ["arboles-kits-bonsai", "single-product", "cultivea-kit-cultivo-bonsai-bio-opiniones", "cultivea kit bonsai bio amazon", "Cultivea Kit Cultivo Bonsái Bio (Amazon España): Análisis", ["Cultivea Kit Bonsái Bio", "Natureit Bonsai Kit", "Planters' Choice Kit"], false, null],
  ["arboles-kits-bonsai", "single-product", "lego-icons-jardin-meditativo-japones-10315", "lego jardin japones 10315 bonsai", "LEGO Icons Jardín Meditativo Japonés 10315: Análisis", ["LEGO Icons 10315", "LEGO Icons Bonsái 10281", "LEGO Icons Arce Japonés 10348"], false, null],
  ["arboles-kits-bonsai", "single-product", "decoalive-bonsai-ficus-ginseng-maceta-ceramica", "decoalive bonsai ficus ginseng", "DECOALIVE Bonsái Ficus Ginseng en Maceta Cerámica: Análisis", ["DECOALIVE Ficus Ginseng", "Mistral Ficus Retusa", "Kentis Ficus Ginseng"], false, null],
  ["arboles-kits-bonsai", "product-type", "mejores-bonsais-interior-resistentes-amazon", "mejores bonsais de interior resistentes", "Mejores Bonsáis de Interior Resistentes para Piso en Amazon", ["Mistral Ficus Retusa", "DECOALIVE Ficus Ginseng", "Brussel's Dwarf Jade", "Mistral Carmona"], false, null],
  ["arboles-kits-bonsai", "product-type", "mejores-bonsais-exterior-todo-el-ano-amazon", "mejores bonsais de exterior resistentes", "Mejores Bonsáis de Exterior Todo el Año en Amazon", ["Mistral Olmo Chino", "Mistral Olivo Mediterráneo", "Brussel's Green Mound Juniper", "Kentis Arce Japonés"], false, null],
  ["arboles-kits-bonsai", "product-type", "mejores-bonsais-flores-frutos-comprar-amazon", "mejores bonsais con flores y frutos", "Mejores Bonsáis con Flores y Frutos para Comprar en Amazon", ["Mistral Carmona Microphylla", "Brussel's Satsuki Azalea", "Mistral Granado", "Mistral Manzano Malus"], false, null],
  ["arboles-kits-bonsai", "product-type", "mejores-semillas-bonsai-certificadas-amazon", "mejores semillas de bonsai comprar", "Mejores Semillas de Bonsái Certificadas (Arce, Pino, Jacaranda)", ["Planters' Choice Semillas", "Avergo Pack Semillas", "Semillas Arce Japonés / Pino Negro"], false, null],
  ["arboles-kits-bonsai", "product-type", "mejores-prebonsais-plantones-para-formar", "comprar prebonsai plantones amazon", "Mejores Prebonsáis y Plantones Jóvenes para Modelar desde Cero", ["Mistral Prebonsái Olmo", "Kentis Prebonsái Olivo", "PurPlant Prebonsái Arce"], false, null],
  ["arboles-kits-bonsai", "product-type", "mejores-bonsais-artificiales-decorativos-escritorio", "mejores bonsais artificiales realistas", "Mejores Bonsáis Decorativos sin Mantenimiento y Sets Botánicos", ["LEGO Icons Bonsái 10281", "LEGO Jardín Japonés 10315", "Bonsái Artificial Pino Realista"], false, null],
  ["arboles-kits-bonsai", "brand", "mejores-bonsais-mistral-bonsai-amazon-espana", "mistral bonsai catalogo opiniones", "Mistral Bonsai en Amazon España: Mejores Especies y Precios", ["Mistral Ficus Retusa", "Mistral Olmo Chino", "Mistral Olivo", "Mistral Carmona"], false, null],
  ["arboles-kits-bonsai", "brand", "mejores-bonsais-brussels-bonsai-amazon-usa", "brussels bonsai catalogo opiniones", "Brussel's Bonsai en Amazon: Guía de Árboles Vivos USA/Latam", ["Brussel's Green Mound Juniper", "Brussel's Ginseng Ficus", "Brussel's Dwarf Jade", "Brussel's Azalea"], false, null],
  ["arboles-kits-bonsai", "brand", "lego-botanicals-bonsai-coleccion-completa", "lego bonsai coleccion modelos", "Colección LEGO Botanicals Bonsái y Jardín Japonés: Comparativa", ["LEGO Icons Bonsái 10281", "LEGO Icons Jardín Japonés 10315", "LEGO Icons Arce Japonés 10348"], false, null],
  ["arboles-kits-bonsai", "vs-comparison", "planters-choice-vs-avergo-bonsai-kit", "planters choice vs avergo bonsai kit", "Planters' Choice vs Avergo Bonsai Kit: Comparativa de Semillas", ["Planters' Choice Bonsai Kit", "Avergo Bonsai Tree Kit"], false, null],
  ["arboles-kits-bonsai", "vs-comparison", "ficus-retusa-vs-ficus-ginseng-cual-comprar", "bonsai ficus retusa vs ficus ginseng", "Bonsái Ficus Retusa vs Ficus Ginseng: Diferencias y Cuál Elegir", ["Mistral Ficus Retusa", "DECOALIVE Ficus Ginseng", "Brussel's Ginseng Ficus"], false, null],
  ["arboles-kits-bonsai", "vs-comparison", "lego-bonsai-10281-vs-jardin-japones-10315", "lego 10281 vs lego 10315", "LEGO Bonsái 10281 vs Jardín Japonés 10315: Cuál Regalar", ["LEGO Icons Bonsái 10281", "LEGO Icons Jardín Japonés 10315"], false, null],

  // =========================================================================
  // CLUSTER 3: sustratos-tierras-bonsai (20 TX: 2 top, 10 single, 4 type, 1 brand, 3 vs)
  // Day-1 TX target: 4 (incl. 3 with image)
  // =========================================================================
  ["sustratos-tierras-bonsai", "top-ranking", "mejores-sustratos-tierras-bonsai-amazon", "mejores sustratos para bonsai", "Mejores Sustratos y Tierras para Bonsái en Amazon (Guía Real)", ["Akadama Ibaraki Hard Quality", "Kiryuzuna Japonesa", "Superfly Boon Mix", "Tinyroots All Purpose"], true, "Three neat wooden bowls filled with Japanese volcanic akadama clay granules, light gray pumice, and dark red lava gravel arranged on a potting bench"],
  ["sustratos-tierras-bonsai", "single-product", "akadama-ibaraki-hard-quality-doble-linea-roja", "akadama ibaraki hard quality comprar", "Akadama Ibaraki Hard Quality Doble Línea Roja: Análisis Completo", ["Akadama Ibaraki Hard Quality 14L", "Akadama Shohin Grano Fino", "Kiryuzuna Japonesa"], true, "Macro close-up of warm terracotta-ochre hard Japanese akadama clay soil granules poured from a stainless steel bonsai scoop into a glazed tray"],
  ["sustratos-tierras-bonsai", "single-product", "tamiz-triple-acero-inoxidable-sustrato-bonsai", "tamiz sustrato bonsai acero inoxidable", "Tamiz Triple de Acero Inoxidable para Sustrato Bonsái: Análisis", ["Tamiz Triple Inox Wazakura 21 cm", "Ryuga Tamiz 3 Mallas", "Set Palas Dosificadoras Inox"], true, "Round stainless steel bonsai soil sifter with three interchangeable mesh screens sifting dry volcanic akadama granules over a dark potting mat"],
  ["sustratos-tierras-bonsai", "vs-comparison", "akadama-ibaraki-vs-sustrato-universal-bonsai", "akadama vs tierra universal bonsai", "Akadama Ibaraki vs Sustrato Universal de Bonsái: Comparativa", ["Akadama Ibaraki Hard Quality", "Compo Sana Sustrato Bonsái", "Flower Tierra Bonsái"], true, null],

  ["sustratos-tierras-bonsai", "top-ranking", "mejores-mezclas-listas-akadama-pomice-bonsai", "mejores mezclas sustrato bonsai listas", "Mejores Mezclas Listas de Akadama, Pómice y Volcánica en Amazon", ["Superfly Bonsai Boon Mix", "Tinyroots All Purpose Blend", "Harris Bonsai Soil Mix", "Bonsai Boy Soil"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "kiryuzuna-japonesa-sustrato-coniferas-bonsai", "kiryuzuna sustrato bonsai coniferas", "Kiryuzuna Japonesa Grano Medio para Pinos y Coníferas: Análisis", ["Kiryuzuna Japonesa 16L / 5L", "Akadama Ibaraki Hard Quality", "Piedra Pómez 3-6 mm"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "kanuma-sustrato-acido-japones-azaleas-bonsai", "sustrato kanuma bonsai azalea", "Kanuma Japonesa: Sustrato Ácido para Azaleas Satsuki y Camelias", ["Kanuma Japonesa Grano Medio", "Akadama Ibaraki", "Turba Rubia Ácida"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "compo-sana-sustrato-bonsai-analisis-honesto", "compo sana sustrato bonsai opiniones", "Compo Sana Sustrato Bonsái: Análisis Honesto y Cómo Mejorarlo", ["Compo Sana Bonsái 5L", "Piedra Pómez 2-5 mm", "Akadama Ibaraki 5L"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "superfly-bonsai-boon-mix-analisis-opiniones", "superfly bonsai boon mix opiniones", "Superfly Bonsai Boon Mix (Akadama, Pómice y Lava): Análisis", ["Superfly Bonsai Boon Mix", "Tinyroots Conifer Blend", "Harris Bonsai Soil"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "tinyroots-all-purpose-bonsai-soil-analisis", "tinyroots bonsai soil mix opiniones", "Tinyroots All Purpose Bonsai Soil Mix: Análisis en Amazon", ["Tinyroots All Purpose Soil", "Superfly Boon Mix", "Harris Bonsai Soil Mix"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "harris-bonsai-soil-mix-analisis-amazon", "harris bonsai soil mix opiniones", "Harris Bonsai Soil Mix (2 qt / 4 qt): Análisis Calidad-Precio", ["Harris Bonsai Soil Mix", "Hoffman Bonsai Soil", "Tinyroots All Purpose"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "musgo-sphagnum-besgrow-spagmoss-bonsai", "musgo sphagnum besgrow bonsai acodo", "Besgrow Spagmoss Musgo Sphagnum Fibra Larga: Análisis Bonsái", ["Besgrow Spagmoss Chile/NZ", "Zoo Med Sphagnum Moss", "Keto Tsuchi"], false, null],
  ["sustratos-tierras-bonsai", "single-product", "keto-tsuchi-barro-japones-roca-bosques-bonsai", "keto tsuchi barro bonsai roca", "Keto Tsuchi Barro Negro Japonés para Bosques y Lajas: Análisis", ["Keto Tsuchi Japonés 2L/4L", "Akadama Fina Shohin", "Musgo Sphagnum"], false, null],
  ["sustratos-tierras-bonsai", "product-type", "akadama-grano-fino-shohin-vs-grano-medio", "akadama grano fino shohin comprar", "Akadama por Granulometría: Shohin Fino (1–3 mm) y Medio (3–6 mm)", ["Akadama Ibaraki Fina Shohin", "Akadama Ibaraki Grano Medio", "Tamiz Triple Inox"], false, null],
  ["sustratos-tierras-bonsai", "product-type", "mejores-piedra-pomez-grava-volcanica-bonsai", "piedra pomez grava volcanica bonsai", "Mejores Sacos de Piedra Pómez (Pómice) y Grava Volcánica Bonsái", ["Piedra Pómez 3-6 mm", "Grava Volcánica Roja Lapilli", "Akadama Ibaraki"], false, null],
  ["sustratos-tierras-bonsai", "product-type", "mejores-palas-dosificadoras-tamices-sustrato", "palas dosificadoras sustrato bonsai", "Mejores Palas Dosificadoras (Scoops) y Tamices de Sustrato", ["Set 3 Palas Inox Bonsái", "Tamiz Triple Wazakura", "Pala Plástica Japonesa"], false, null],
  ["sustratos-tierras-bonsai", "product-type", "mejores-musgos-sphagnum-superficie-bonsai", "comprar musgo vivo sphagnum bonsai", "Mejores Musgos Sphagnum y Cobertura Natural para Bonsáis", ["Besgrow Spagmoss Fibra Larga", "Musgo Seco Decorativo", "Keto Tsuchi"], false, null],
  ["sustratos-tierras-bonsai", "brand", "sustratos-superfly-bonsai-tinyroots-amazon", "sustratos superfly bonsai tinyroots", "Sustratos Superfly Bonsai y Tinyroots: Comparativa de Mezclas", ["Superfly Boon Mix", "Superfly Organic Mix", "Tinyroots Tropical Blend"], false, null],
  ["sustratos-tierras-bonsai", "vs-comparison", "akadama-kiryuzuna-vs-akadama-pomice-mezcla", "akadama kiryuzuna vs akadama pomice", "Akadama + Kiryuzuna vs Akadama + Pómice: Qué Mezcla Comprar", ["Akadama Ibaraki + Kiryuzuna", "Akadama Ibaraki + Pómice"], false, null],
  ["sustratos-tierras-bonsai", "vs-comparison", "kanuma-vs-akadama-azaleas-acidofilas", "kanuma vs akadama bonsai", "Kanuma vs Akadama para Azaleas y Acidófilas: Diferencias Clave", ["Kanuma Japonesa pH 5.5", "Akadama Ibaraki Hard Quality"], false, null],

  // =========================================================================
  // CLUSTER 4: macetas-accesorios-trasplante (18 TX: 2 top, 8 single, 5 type, 1 brand, 2 vs)
  // Day-1 TX target: 4 (incl. 2 with image)
  // =========================================================================
  ["macetas-accesorios-trasplante", "top-ranking", "mejores-macetas-bonsai-ceramica-yixing-amazon", "mejores macetas para bonsai", "Mejores Macetas para Bonsái en Amazon (Cerámica, Yixing y Mica)", ["Maceta Yixing Sin Esmaltar", "Maceta Cerámica Esmaltada Cobalto", "Bonsai Boy Glazed Pot", "Set Entrenamiento Mica"], true, "Collection of authentic unglazed terracotta Yixing and cobalt-blue glazed ceramic bonsai pots arranged by shape on a sunlit wooden studio table"],
  ["macetas-accesorios-trasplante", "top-ranking", "mejores-tornos-giratorios-mesas-trabajo-bonsai", "mejores tornos giratorios bonsai", "Mejores Tornos Giratorios y Mesas de Trabajo para Bonsái", ["Torno Giratorio Heavy Duty 30 cm", "Green-T Basic Pollice Verde", "RETON Plato Giratorio Acero"], true, "Heavy-duty rotating bonsai turntable with steel ball bearings supporting a wired juniper bonsai inside a tidy natural-wood workshop"],
  ["macetas-accesorios-trasplante", "single-product", "maceta-yixing-rectangular-sin-esmaltar-bonsai", "maceta bonsai yixing sin esmaltar", "Maceta Yixing Rectangular Sin Esmaltar para Coníferas: Análisis", ["Maceta Yixing Zisha 20-25 cm", "Bonsai Boy Unglazed Pot", "Mud King Yixing"], true, null],
  ["macetas-accesorios-trasplante", "vs-comparison", "maceta-bonsai-esmaltada-vs-sin-esmaltar", "maceta bonsai esmaltada vs sin esmaltar", "Maceta Esmaltada vs Sin Esmaltar para Bonsái: Cuál Comprar", ["Cerámica Esmaltada Cobalto", "Gres Sin Esmaltar Yixing"], true, null],

  ["macetas-accesorios-trasplante", "single-product", "set-macetas-ceramica-esmaltada-ovaladas-bonsai", "maceta bonsai ceramica esmaltada ovalada", "Macetas de Cerámica Esmaltada Ovaladas con Bandeja: Análisis", ["Set Macetas Esmaltadas 15-20 cm", "Bonsai Boy Oval Glazed", "Maceta Azul Cobalto"], false, null],
  ["macetas-accesorios-trasplante", "single-product", "maceta-cascada-profunda-kengai-ceramica-gres", "maceta bonsai cascada kengai", "Maceta Cascada Profunda (Kengai) de Gres Cerámico: Análisis", ["Maceta Kengai Hexagonal Gres", "Yixing Cascada Sin Esmaltar", "Bonsai Boy Cascade Pot"], false, null],
  ["macetas-accesorios-trasplante", "single-product", "set-macetas-entrenamiento-bonsai-plastico-mica", "macetas entrenamiento bonsai plastico", "Set Macetas de Entrenamiento Plásticas y de Mica: Análisis", ["Pack 4-6 Macetas Entrenamiento", "Mica Bonsai Training Pot", "Colador Engorde Raíces"], false, null],
  ["macetas-accesorios-trasplante", "single-product", "rejillas-drenaje-maceta-bonsai-wazakura", "rejillas drenaje maceta bonsai", "Wazakura Rejillas de Drenaje con Clips para Bonsái: Análisis", ["Wazakura Rejillas Drenaje Pack", "Rollo Malla Drenaje Bonsái", "Alambre Anclaje 2 mm"], false, null],
  ["macetas-accesorios-trasplante", "single-product", "torno-giratorio-heavy-duty-30cm-rodamientos", "torno giratorio heavy duty bonsai 30cm", "Torno Giratorio Heavy Duty 30 cm con Rodamientos de Acero", ["Plato Giratorio Heavy Duty 30 cm", "RETON Turntable 12 Pulgadas", "Green-T Basic"], false, null],
  ["macetas-accesorios-trasplante", "single-product", "soporte-madera-expositor-bonsai-shohin-mame", "soporte madera expositor bonsai shohin", "Soportes y Mesas de Madera Expositoras para Bonsái Shohin", ["Mesa Expositora Madera Shohin", "Bandeja Jiita Madera", "Estantería Escalera Bonsái"], false, null],
  ["macetas-accesorios-trasplante", "single-product", "palillos-desenredado-raices-bambu-acero-bonsai", "palillos desenredado raices bonsai", "Palillos de Desenredado y Compactación de Sustrato: Análisis", ["Palillos Bambú Bonsái Pack", "Wazakura Palillo Acero", "Rastrillo Raíces 3 Púas"], false, null],
  ["macetas-accesorios-trasplante", "product-type", "mejores-macetas-esmaltadas-bonsai-caduco-tropical", "macetas esmaltadas bonsai caduco", "Mejores Macetas Esmaltadas para Bonsáis Caducos y Tropicales", ["Cerámica Cobalto Ovalada", "Celadón Verde Bonsái", "Bonsai Boy Glazed"], false, null],
  ["macetas-accesorios-trasplante", "product-type", "mejores-macetas-gres-sin-esmaltar-coniferas", "macetas sin esmaltar coniferas pinos", "Mejores Macetas de Gres Sin Esmaltar para Pinos y Enebros", ["Yixing Rectangular Zisha", "Tokoname Estilo Clásico", "Mud King Unglazed"], false, null],
  ["macetas-accesorios-trasplante", "product-type", "mejores-macetas-pequenas-bonsai-shohin-mame", "macetas pequenas bonsai shohin mame", "Mejores Macetas Pequeñas para Bonsái Shohin y Mame en Amazon", ["Set Macetas Shohin 8-12 cm", "Mini Macetas Esmaltadas Mame", "Yixing Shohin"], false, null],
  ["macetas-accesorios-trasplante", "product-type", "mejores-coladores-engorde-macetas-entrenamiento", "coladores engorde prebonsai entrenamiento", "Mejores Coladores de Engorde y Macetas de Entrenamiento", ["Pond Basket Colador Engorde", "Mica Training Pot", "Maceta Plástica Profunda"], false, null],
  ["macetas-accesorios-trasplante", "product-type", "mejores-lajas-bandejas-bosques-bonsai-yose-ue", "lajas bandejas bosques bonsai", "Mejores Lajas y Bandejas Planas para Bosques Bonsái (Yose-ue)", ["Bandeja Ovalada Plana Cerámica", "Laja Piedra Pizarra Natural", "Keto Tsuchi"], false, null],
  ["macetas-accesorios-trasplante", "brand", "ceramica-yixing-vs-estilo-tokoname-amazon", "macetas bonsai yixing tokoname amazon", "Cerámica Yixing y Estilo Tokoname en Amazon: Guía de Marcas", ["Yixing Zisha Clay", "Wazakura Tokoname", "Bonsai Boy Ceramics"], false, null],
  ["macetas-accesorios-trasplante", "vs-comparison", "maceta-entrenamiento-mica-vs-colador-engorde", "maceta entrenamiento vs colador engorde bonsai", "Maceta de Entrenamiento vs Colador de Engorde: Cuál Elegir", ["Mica Training Pot", "Colador Pond Basket Raíces"], false, null],

  // =========================================================================
  // CLUSTER 5: alambrado-modelado-cicatrizantes (18 TX: 2 top, 9 single, 4 type, 0 brand, 3 vs)
  // Day-1 TX target: 4 (incl. 2 with image)
  // =========================================================================
  ["alambrado-modelado-cicatrizantes", "top-ranking", "mejores-alambres-bonsai-aluminio-cobre-amazon", "mejores alambres para bonsai", "Mejores Alambres para Bonsái en Amazon (Aluminio y Cobre)", ["Wazakura Alambre Aluminio Anodizado", "Pack 5 Calibres 1-3 mm", "Ryuga Alambre 500 g", "Alambre Cobre Recocido"], true, "Spools of brown anodized aluminum bonsai training wire in graduated gauges arranged next to a precision Japanese round-nose wire cutter on oak wood"],
  ["alambrado-modelado-cicatrizantes", "single-product", "pasta-cicatrizante-kiyonal-bonsai-analisis", "pasta cicatrizante kiyonal bonsai", "Pasta Cicatrizante Japonesa Kiyonal 100 g: Análisis y Uso", ["Pasta Cicatrizante Kiyonal 100 g", "Masilla Cut Paste Tapa Verde", "Masilla Cut Paste Tapa Blanca"], true, "Close-up of a neatly sealed bonsai pruning cut treated with smooth protective wound sealant beside clean Japanese pruning shears in natural daylight"],
  ["alambrado-modelado-cicatrizantes", "top-ranking", "mejores-pastas-masillas-cicatrizantes-bonsai", "mejores pastas cicatrizantes bonsai", "Mejores Pastas y Masillas Cicatrizantes para Bonsái en Amazon", ["Pasta Kiyonal 100 g", "Cut Paste Tapa Verde Coníferas", "Cut Paste Tapa Blanca Caducos", "Lac Balsam"], true, null],
  ["alambrado-modelado-cicatrizantes", "vs-comparison", "alambre-aluminio-anodizado-vs-cobre-recocido", "alambre aluminio vs cobre bonsai", "Alambre de Aluminio Anodizado vs Cobre Recocido para Bonsái", ["Wazakura Aluminio Anodizado", "Alambre Cobre Recocido Bonsái"], true, null],

  ["alambrado-modelado-cicatrizantes", "single-product", "wazakura-alambre-aluminio-anodizado-japones", "wazakura alambre aluminio anodizado bonsai", "Wazakura Alambre de Aluminio Anodizado Japonés: Análisis", ["Wazakura Alambre Aluminio 150g/500g", "Ryuga Aluminio Anodizado", "Pack 5 Rollos Iniciación"], false, null],
  ["alambrado-modelado-cicatrizantes", "single-product", "pack-5-rollos-alambre-aluminio-bonsai-iniciacion", "kit rollos alambre bonsai 1mm 3mm", "Pack 5 Rollos de Alambre Aluminio (1.0 a 3.0 mm): Análisis", ["Set 5 Calibres Aluminio + Alicate", "Wazakura Alambre Japonés", "Ryuga Bobina 500 g"], false, null],
  ["alambrado-modelado-cicatrizantes", "single-product", "cortaalambres-bonsai-wazakura-punta-roma-195mm", "cortaalambres bonsai wazakura 195mm", "Wazakura Cortaalambres Punta Redondeada 195 mm S58C: Análisis", ["Wazakura Wire Cutter 195 mm", "TianBonsai Cortaalambres Master", "Ryuga Cortaalambres Inox"], false, null],
  ["alambrado-modelado-cicatrizantes", "single-product", "cortaalambres-tianbonsai-master-205mm-inox", "cortaalambres tianbonsai master 205mm", "TianBonsai Cortaalambres Serie Master 205 mm Inox: Análisis", ["TianBonsai Wire Cutter Master 205 mm", "Wazakura Wire Cutter 195 mm", "Ryuga Wire Cutter"], false, null],
  ["alambrado-modelado-cicatrizantes", "single-product", "masilla-cicatrizante-japonesa-cut-paste-verde-blanca", "masilla cicatrizante cut paste bonsai", "Masilla Cicatrizante Japonesa Cut Paste (Verde y Blanca): Análisis", ["Cut Paste Tapa Verde 160 g", "Cut Paste Tapa Blanca 190 g", "Pasta Kiyonal 100 g"], false, null],
  ["alambrado-modelado-cicatrizantes", "single-product", "doblador-ramas-tronco-bonsai-branch-bender", "doblador ramas tronco bonsai", "Doblador Mecánico de Troncos y Ramas (Branch Bender): Análisis", ["Branch Bender Acero Forjado", "TianBonsai Doblador Tronco", "Tensor de Ramas Bonsái"], false, null],
  ["alambrado-modelado-cicatrizantes", "single-product", "alicate-doblador-alambre-wazakura-200mm", "alicate doblador alambre bonsai wazakura", "Wazakura Alicate Doblador de Alambre (Wire Pliers) 200 mm", ["Wazakura Wire Pliers 200 mm", "TianBonsai Alicate Alambre", "Ryuga Wire Pliers"], false, null],
  ["alambrado-modelado-cicatrizantes", "single-product", "alambre-cobre-recocido-coniferas-bonsai-amazon", "alambre cobre recocido bonsai comprar", "Alambre de Cobre Recocido para Pinos y Juníperos: Análisis", ["Bobina Cobre Recocido 1-4 mm", "Wazakura Aluminio Anodizado", "Cortaalambres Punta Roma"], false, null],
  ["alambrado-modelado-cicatrizantes", "product-type", "mejores-cortaalambres-punta-roma-bonsai-amazon", "mejores cortaalambres bonsai", "Mejores Cortaalambres de Punta Redondeada para Bonsái", ["Wazakura 195 mm S58C", "TianBonsai Master 205 mm", "Ryuga Inox 180 mm"], false, null],
  ["alambrado-modelado-cicatrizantes", "product-type", "mejores-dobladores-tronco-tensores-bonsai", "dobladores tronco tensores bonsai", "Mejores Dobladores de Tronco, Gatos Mecánicos y Tensores", ["Branch Bender Acero", "Tensor Roscado Ramas", "Rafia Natural Humedecible"], false, null],
  ["alambrado-modelado-cicatrizantes", "product-type", "mejores-rafias-cintas-proteccion-doblado-injerto", "rafia natural cinta injerto bonsai", "Mejores Rafias Naturales y Cintas para Doblados Extremos e Injertos", ["Rafia Natural Bonsái", "Cinta Parafilm Injerto", "Cinta Autovulcanizante"], false, null],
  ["alambrado-modelado-cicatrizantes", "product-type", "mejores-bobinas-alambre-bonsai-por-calibre", "alambre bonsai por grosor calibre", "Guía de Bobinas de Alambre por Calibre (1 mm a 5 mm) en Amazon", ["Wazakura Aluminio 500 g", "Ryuga Aluminio 1 kg", "Pack 5 Calibres Iniciación"], false, null],
  ["alambrado-modelado-cicatrizantes", "vs-comparison", "pasta-kiyonal-vs-masilla-cut-paste-bonsai", "kiyonal vs cut paste bonsai", "Pasta Líquida Kiyonal vs Masilla Cut Paste: Cuál Sellador Elegir", ["Kiyonal Tubo 100 g", "Cut Paste Bote Tapa Blanca/Verde"], false, null],
  ["alambrado-modelado-cicatrizantes", "vs-comparison", "cortaalambres-bonsai-vs-alicate-corte-normal", "cortaalambres bonsai vs alicate normal", "Cortaalambres Específico de Bonsái vs Alicate Común: Comparativa", ["Wazakura Cortaalambres 195 mm", "TianBonsai Cortaalambres 205 mm"], false, null],

  // =========================================================================
  // CLUSTER 6: abonos-fertilizantes-fitosanitarios (20 TX: 2 top, 10 single, 4 type, 1 brand, 3 vs)
  // Day-1 TX target: 4 (incl. 2 with image)
  // =========================================================================
  ["abonos-fertilizantes-fitosanitarios", "top-ranking", "mejores-abonos-fertilizantes-bonsai-amazon", "mejores abonos para bonsai", "Mejores Abonos y Fertilizantes para Bonsái en Amazon", ["Biogold Original", "Hanagokoro Pellets", "Lombrico Bonsái", "Bonsai Focus Growth Technology"], true, "Japanese organic solid fertilizer pellets placed in small breathable mesh baskets over mossy akadama bonsai soil in soft morning garden light"],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "biogold-original-abono-organico-japones-bonsai", "biogold original abono bonsai opiniones", "Biogold Original Abono Orgánico Japonés: Análisis y Dosis", ["Biogold Original 900 g / 240 g", "Hanagokoro Abono Japonés", "Cestas Porta-Abono"], true, "Close-up of triangular Japanese organic solid fertilizer pellets in a small ceramic dish beside a lush green bonsai maple canopy on cedar wood"],
  ["abonos-fertilizantes-fitosanitarios", "top-ranking", "mejores-insecticidas-fungicidas-preventivos-bonsai", "mejores insecticidas fungicidas bonsai", "Mejores Insecticidas, Fungicidas y Preventivos para Bonsái", ["Aceite de Neem Puro", "Jabón Potásico Concentrado", "Líquido de Jin Polisulfuro", "Fungicida Cobre/Azufre"], true, null],
  ["abonos-fertilizantes-fitosanitarios", "vs-comparison", "biogold-original-vs-hanagokoro-abonos-bonsai", "biogold vs hanagokoro bonsai", "Biogold Original vs Hanagokoro: Comparativa de Abonos Japoneses", ["Biogold Original NPK 5.5-6.5-3.5", "Hanagokoro NPK 4-5-1"], true, null],

  ["abonos-fertilizantes-fitosanitarios", "single-product", "hanagokoro-fertilizante-organico-japones-bonsai", "hanagokoro abono bonsai opiniones", "Hanagokoro Fertilizante Orgánico Japonés en Pellets: Análisis", ["Hanagokoro 1 kg / 5 kg", "Biogold Original 900 g", "Cestas Porta-Abono"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "hb-101-vitalizador-natural-japones-bonsai", "hb 101 vitalizador bonsai opiniones", "HB-101 Vitalizador Natural Japonés 100 ml: Análisis en Bonsáis", ["HB-101 100 ml Japón", "Superthrive Vitamin Solution", "Lombrico Aminoácidos"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "superthrive-vitamin-solution-post-trasplante", "superthrive bonsai trasplante opiniones", "Superthrive Vitamin Solution Recuperador Post-Trasplante: Análisis", ["Superthrive 120 ml / 4 oz", "HB-101 Vitalizador", "Enraizante Bonsái"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "growth-technology-bonsai-focus-fertilizante", "bonsai focus growth technology opiniones", "Growth Technology Bonsai Focus Líquido: Análisis y Dosificación", ["Bonsai Focus 300 ml / 1L", "Compo Fertilizante Bonsái", "Lombrico Primavera"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "compo-fertilizante-liquido-bonsai-analisis", "compo fertilizante liquido bonsai", "Compo Fertilizante Líquido para Bonsáis 250 ml: Análisis Real", ["Compo Abono Bonsái 250 ml", "Bonsai Focus", "Flower Abono Bonsái"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "liquido-de-jin-polisulfuro-calcio-bonsai", "liquido de jin polisulfuro calcio bonsai", "Líquido de Jin (Polisulfuro de Calcio) para Madera Muerta: Análisis", ["Líquido de Jin 250 ml / 500 ml", "Pincel Aplicación Jin", "Alicate Jin Wazakura"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "aceite-de-neem-ecologico-plagas-bonsai", "aceite de neem bonsai plagas", "Aceite de Neem Puro Prensado en Frío para Bonsáis: Análisis", ["Aceite de Neem Ecológico", "Jabón Potásico Castalia", "Pulverizador Flairosol"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "jabon-potasico-concentrado-pulgon-cochinilla", "jabon potasico bonsai pulgon cochinilla", "Jabón Potásico Concentrado Anti-Pulgón y Cochinilla en Bonsái", ["Jabón Potásico Concentrado", "Aceite de Neem Ecológico", "Pulverizador Presión Previa"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "single-product", "micorrizas-en-polvo-trasplante-pinos-coniferas", "micorrizas bonsai pinos trasplante", "Micorrizas en Polvo para Trasplante de Pinos y Coníferas: Análisis", ["Micorrizas Dynomyco / Agrobacterias", "Kiryuzuna Japonesa", "HB-101"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "product-type", "mejores-abonos-solidos-organicos-liberacion-lenta", "abonos solidos organicos bonsai", "Mejores Abonos Sólidos Orgánicos de Liberación Lenta para Bonsái", ["Biogold Original", "Hanagokoro", "Tamahi", "Green King"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "product-type", "mejores-abonos-otono-bajos-nitrogeno-pk-bonsai", "abono otono bonsai pk bajo nitrogeno", "Mejores Abonos de Otoño Bajos en Nitrógeno (PK) para Lignificar", ["Lombrico Bonsái Otoño", "Abono PK 0-10-10 Bonsái", "Biogold"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "product-type", "mejores-enraizantes-bioestimulantes-post-trasplante", "enraizantes bioestimulantes bonsai trasplante", "Mejores Enraizantes, Hormonas y Bioestimulantes Post-Trasplante", ["HB-101", "Superthrive", "Hormona Enraizamiento Esquejes", "Lombrico Aminoácidos"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "product-type", "mejores-cestas-porta-abono-bonsai-con-tapa", "cestas porta abono bonsai amazon", "Mejores Cestas Porta-Abono Sólido con Tapa Anti-Pájaros", ["Pack 30 Cestas Abono Grandes", "Mini Cestas Shohin", "Biogold Original"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "brand", "mejores-productos-lombrico-bonsai-amazon", "lombrico bonsai opiniones productos", "Lombrico Bonsái en Amazon: Guía de Primavera, Otoño y Escudo", ["Lombrico Bonsái Primavera", "Lombrico Bonsái Otoño", "Lombrico Escudo", "Lombrico Aminoácidos"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "vs-comparison", "abono-solido-organico-vs-fertilizante-liquido-bonsai", "abono solido vs liquido bonsai", "Abono Sólido Orgánico vs Fertilizante Líquido en Bonsái", ["Biogold / Hanagokoro", "Bonsai Focus / Compo Líquido"], false, null],
  ["abonos-fertilizantes-fitosanitarios", "vs-comparison", "hb-101-vs-superthrive-recuperacion-bonsai", "hb 101 vs superthrive bonsai", "HB-101 vs Superthrive tras un Trasplante Drástico: Comparativa", ["HB-101 Vitalizador Japonés", "Superthrive Vitamin Solution"], false, null],

  // =========================================================================
  // CLUSTER 7: riego-iluminacion-clima-bonsai (18 TX: 2 top, 7 single, 5 type, 2 brand, 2 vs)
  // Day-1 TX target: 4 (incl. 2 with image)
  // =========================================================================
  ["riego-iluminacion-clima-bonsai", "top-ranking", "mejores-regaderas-cuello-largo-bonsai-amazon", "mejores regaderas cuello largo bonsai", "Mejores Regaderas de Cuello Largo y Lanzas de Riego para Bonsái", ["Regadera Cuello Largo Roseta Latón 4L", "Haws Regadera Interior", "Lanza Japonesa Takagi / Dramm"], true, "Long-spout Japanese style bonsai watering can with fine perforated brass rose gently showering mist droplets onto a mossy bonsai maple on a garden bench"],
  ["riego-iluminacion-clima-bonsai", "top-ranking", "mejores-lamparas-led-cultivo-bonsai-interior", "mejores lamparas led cultivo bonsai interior", "Mejores Lámparas LED de Cultivo para Bonsáis de Interior", ["SANSI Bombilla LED 36W E27", "SANSI Foco Pinza Doble", "Spider Farmer SF300", "Barrina T5 Grow Lights"], true, "Tropical indoor Ficus bonsai glowing beneath a sleek warm-white full-spectrum LED grow lamp on a minimalist Scandinavian wooden sideboard"],
  ["riego-iluminacion-clima-bonsai", "single-product", "gardena-kit-riego-automatico-vacaciones-bonsai", "gardena riego automatico vacaciones bonsai", "Gardena Kit Riego Automático de Vacaciones para Bonsáis: Análisis", ["Gardena Micro-Drip Vacaciones", "Claber Aqua-Magic Solar", "Bomba Goteo USB Temporizador"], true, null],
  ["riego-iluminacion-clima-bonsai", "single-product", "sansi-bombilla-led-cultivo-36w-bonsai-interior", "sansi bombilla led 36w bonsai interior", "SANSI Bombilla LED Cultivo 36W E27 Full Spectrum: Análisis Bonsái", ["SANSI LED 36W E27", "SANSI LED 24W E27", "Spider Farmer SF300"], true, null],

  ["riego-iluminacion-clima-bonsai", "single-product", "regadera-haws-tradicional-precision-bonsai", "regadera haws bonsai precision", "Regadera Haws Tradicional de Cuello Largo para Bonsái: Análisis", ["Haws Handy Indoor 0.7L / 1L", "Regadera 4L Roseta Latón", "Takagi Bonsai Can"], false, null],
  ["riego-iluminacion-clima-bonsai", "single-product", "lanza-riego-japonesa-microperforada-takagi-dramm", "lanza riego japonesa bonsai microperforada", "Lanza de Riego Microperforada Estilo Japonés Takagi / Dramm", ["Lanza Riego Microperforada 50 cm", "Dramm 1000PL Water Breaker", "Regadera 4L Latón"], false, null],
  ["riego-iluminacion-clima-bonsai", "single-product", "spider-farmer-sf300-panel-led-bonsai-interior", "spider farmer sf300 bonsai interior", "Spider Farmer SF300 / SF1000 Panel LED Samsung LM301H: Análisis", ["Spider Farmer SF300", "Spider Farmer SF1000", "SANSI 36W E27"], false, null],
  ["riego-iluminacion-clima-bonsai", "single-product", "bandeja-humedad-grava-bonsai-interior-ficus", "bandeja humedad grava bonsai interior", "Bandeja de Humedad con Grava para Bonsái de Interior: Análisis", ["Bandeja Humedad Resina 25-35 cm", "Grava Decorativa Volcánica", "Termohigrómetro Govee"], false, null],
  ["riego-iluminacion-clima-bonsai", "single-product", "pulverizador-nebulizador-continuo-flairosol-bonsai", "pulverizador nebulizador bonsai flairosol", "Pulverizador Nebulizador Continuo Flairosol para Follaje y Musgo", ["Pulverizador Flairosol 300 ml", "Hozelock Presión Previa 1.25L", "Regadera Roseta Fina"], false, null],
  ["riego-iluminacion-clima-bonsai", "product-type", "mejores-sistemas-riego-automatico-vacaciones-bonsai", "riego automatico vacaciones bonsai amazon", "Mejores Sistemas de Riego Automático por Goteo para Vacaciones", ["Gardena Micro-Drip Vacaciones", "Claber Aqua-Magic Solar", "Kit Goteo Programable 15 Macetas"], false, null],
  ["riego-iluminacion-clima-bonsai", "product-type", "mejores-bandejas-humedad-humidificadores-bonsai", "bandejas humedad humidificadores bonsai", "Mejores Bandejas de Humedad y Humidificadores para Tropicales", ["Bandeja Humedad con Rejilla", "Humidificador Ultrasónico Niebla Fría", "Higrómetro Digital"], false, null],
  ["riego-iluminacion-clima-bonsai", "product-type", "mejores-invernaderos-mantas-antiheladas-bonsai", "invernadero manta antiheladas bonsai", "Mejores Mini Invernaderos y Mantas Térmicas Anti-Heladas Bonsái", ["Invernadero Estantería 4 Niveles", "Manta Térmica Velo 30g/m²", "Cable Calefactor Sustrato"], false, null],
  ["riego-iluminacion-clima-bonsai", "product-type", "mejores-mallas-sombreo-verano-arces-bonsai", "malla sombreo bonsai verano arce", "Mejores Mallas de Sombreo 50% Anti-UV para Verano en Bonsáis", ["Malla Sombreo 50% Verde/Negra", "Clips Sujeción Malla", "Pulverizador Nebulizador"], false, null],
  ["riego-iluminacion-clima-bonsai", "product-type", "mejores-sensores-humedad-ph-luxometros-bonsai", "medidor humedad ph luz bonsai", "Mejores Sensores de Humedad, pH del Agua y Luxómetros Bonsái", ["XLUX Sensor Humedad Sustrato", "Medidor pH Digital Agua", "Govee Termohigrómetro Bluetooth"], false, null],
  ["riego-iluminacion-clima-bonsai", "brand", "mejores-luces-led-cultivo-sansi-bonsai", "luces led sansi bonsai interior", "Luces LED SANSI para Bonsáis en Casa: Guía de Potencias y Modelos", ["SANSI 36W E27", "SANSI 24W E27", "SANSI Pinza 20W/30W"], false, null],
  ["riego-iluminacion-clima-bonsai", "brand", "sistemas-micro-riego-gardena-colecciones-bonsai", "gardena micro drip bonsai", "Sistemas Gardena Micro-Drip para Colecciones de Bonsái", ["Gardena Vacaciones Macetas", "Gardena Programador Grifo", "Goteros Regulables Gardena"], false, null],
  ["riego-iluminacion-clima-bonsai", "vs-comparison", "regadera-cuello-largo-vs-lanza-manguera-bonsai", "regadera cuello largo vs lanza riego bonsai", "Regadera de Cuello Largo vs Lanza Microperforada: Cuál Comprar", ["Regadera 4L Roseta Latón", "Lanza Japonesa Takagi / Dramm"], false, null],
  ["riego-iluminacion-clima-bonsai", "vs-comparison", "bombilla-led-sansi-vs-panel-spider-farmer-bonsai", "sansi 36w vs spider farmer sf300 bonsai", "SANSI 36W E27 vs Spider Farmer SF300: Mejor Luz LED Bonsái", ["SANSI Bombilla 36W E27", "Spider Farmer SF300"], false, null],

  // =========================================================================
  // CLUSTER 8: libros-formacion-regalos-bonsai (12 TX: 2 top, 5 single, 4 type, 0 brand, 1 vs)
  // Day-1 TX target: 3 (incl. 1 with image)
  // =========================================================================
  ["libros-formacion-regalos-bonsai", "top-ranking", "mejores-libros-bonsai-espanol-principiantes-avanzados", "mejores libros de bonsai en espanol", "Mejores Libros de Bonsái en Español para Principiantes y Avanzados", ["El Libro del Bonsái (Peter Warren DK)", "Técnicas del Bonsái (John Naka)", "Manual Práctico del Bonsái (Kawollek)"], true, "Open hardcover illustrated bonsai cultivation manual resting on a warm walnut table beside a miniature green elm tree and traditional brass tea cup"],
  ["libros-formacion-regalos-bonsai", "top-ranking", "mejores-regalos-originales-amantes-bonsai", "regalos originales amantes bonsai", "Mejores Regalos Originales para Amantes del Bonsái en Amazon", ["Wazakura Kit 3 Piezas Japón", "LEGO Icons Bonsái 10281", "El Libro del Bonsái DK", "Delantal Lona Encerada"], true, null],
  ["libros-formacion-regalos-bonsai", "single-product", "libro-del-bonsai-peter-warren-dk-analisis", "el libro del bonsai peter warren opiniones", "El Libro del Bonsái de Peter Warren (DK): Análisis y Reseña", ["El Libro del Bonsái Peter Warren DK", "Manual Práctico Bonsái Kawollek", "Técnicas del Bonsái John Naka"], true, null],

  ["libros-formacion-regalos-bonsai", "single-product", "tecnicas-del-bonsai-john-naka-analisis-resena", "tecnicas del bonsai john naka libro", "Técnicas del Bonsái de John Naka (Vol. 1 y 2): Reseña Completa", ["Técnicas del Bonsái John Naka", "El Libro del Bonsái Peter Warren", "Bonsái Arte y Naturaleza"], false, null],
  ["libros-formacion-regalos-bonsai", "single-product", "manual-practico-bonsai-kawollek-tomlinson", "manual practico del bonsai libro", "Manual Práctico del Bonsái (Kawollek / Tomlinson): Reseña", ["Manual Práctico del Bonsái", "El Libro del Bonsái DK", "Guía de Especies Bonsái"], false, null],
  ["libros-formacion-regalos-bonsai", "single-product", "estuche-enrollable-lona-encerada-herramientas-bonsai", "estuche enrollable herramientas bonsai", "Estuche Enrollable de Lona Encerada para Herramientas Bonsái", ["Estuche Enrollable Lona 10 Bolsillos", "Maletín Cremallera TianBonsai", "Funda Cuero Wazakura"], false, null],
  ["libros-formacion-regalos-bonsai", "single-product", "escobilla-japonesa-shuro-houki-palma-wazakura", "escobilla palma shuro houki bonsai", "Escobilla Japonesa Shuro Houki de Fibra de Palma Wazakura", ["Wazakura Shuro Houki Palma", "Escobilla Coco Bonsái", "Kit Limpieza Superficie"], false, null],
  ["libros-formacion-regalos-bonsai", "product-type", "mejores-estuches-maletines-organizadores-bonsai", "estuches maletines herramientas bonsai", "Mejores Estuches, Rollos de Lona y Maletines Porta-Herramientas", ["Rollo Lona Encerada 10 Huecos", "Estuche Rígido Cremallera", "Organizador Cuero Sintético"], false, null],
  ["libros-formacion-regalos-bonsai", "product-type", "mejores-delantales-trabajo-jardineria-bonsai", "delantal lona trabajo bonsai", "Mejores Delantales de Lona Encerada para Taller de Bonsái", ["Delantal Lona Encerada Bolsillos", "Delantal Impermeable Jardín", "Guantes Finos Trasplante"], false, null],
  ["libros-formacion-regalos-bonsai", "product-type", "mejores-accesorios-exposicion-tokonoma-tenpai", "accesorios exposicion bonsai tokonoma tenpai", "Mejores Accesorios de Exposición Tokonoma: Esterillas, Jiita y Tenpai", ["Figuras Tenpai Bronce/Cerámica", "Esterilla Bambú Exposición", "Base Madera Jiita"], false, null],
  ["libros-formacion-regalos-bonsai", "product-type", "mejores-kits-kokedama-saikei-paisajismo-amazon", "kits kokedama saikei bonsai amazon", "Mejores Kits de Kokedama y Paisajismo Japonés Saikei en Amazon", ["Kit Kokedama Completo", "Keto Tsuchi + Musgo", "Laja Paisaje Saikei"], false, null],
  ["libros-formacion-regalos-bonsai", "vs-comparison", "regalar-bonsai-natural-vs-set-herramientas-japonesas", "regalar bonsai o herramientas japonesas", "Regalar un Bonsái Natural vs un Set de Herramientas Japonesas", ["Mistral Bonsai Ficus Retusa", "Wazakura Kit 3 Piezas Japón"], false, null],
];

// =========================================================================
// INFORMATIONAL ARTICLES (170 unique Google Trends guides across the 8 clusters)
// Format: [cluster, slug, primaryKeyword, title, amazonRefModel, day1Priority]
// Counts per cluster: C1=24, C2=30, C3=20, C4=20, C5=20, C6=24, C7=20, C8=12 -> Total = 170
// Day-1 INFO target = 32 (4 per cluster except C2=6, C6=5, C7=3, C8=2 -> let's sum exact 68 Day-1 total!)
// Day-1 TX so far: C1=7, C2=6, C3=4, C4=4, C5=4, C6=4, C7=4, C8=3 => 36 Day-1 TX!
// So Day-1 INFO needed per cluster:
// C1: 11-7 = 4 | C2: 12-6 = 6 | C3: 8-4 = 4 | C4: 8-4 = 4 | C5: 8-4 = 4 | C6: 9-4 = 5 | C7: 7-4 = 3 | C8: 5-3 = 2
// Sum Day-1 INFO = 4+6+4+4+4+5+3+2 = 32! Total Day-1 = 36 + 32 = 68 (EXACTLY 20% of 340)!
// =========================================================================
const INFO_RAW = [
  // CLUSTER 1: herramientas-poda-bonsai (24 INFO, 4 Day-1)
  ["herramientas-poda-bonsai", "como-podar-un-bonsai-por-primera-vez-guia", "como podar un bonsai", "Cómo Podar un Bonsái por Primera Vez sin Debilitarlo", "Wazakura Tijeras Satsuki S58C 180 mm", true],
  ["herramientas-poda-bonsai", "diferencia-poda-estructural-y-pinzado-bonsai", "diferencia poda y pinzado bonsai", "Diferencia entre Poda Estructural y Pinzado de Mantenimiento", "Wazakura Podadora Cóncava 200 mm", true],
  ["herramientas-poda-bonsai", "como-hacer-defoliado-bonsai-reducir-hojas", "defoliado bonsai cuando hacerlo", "Defoliado Total y Parcial en Bonsáis: Cómo Reducir el Tamaño de Hoja", "TianBonsai Tijeras de Pinzado 180 mm", true],
  ["herramientas-poda-bonsai", "como-limpiar-afilar-aceitar-herramientas-bonsai", "como afilar limpiar herramientas bonsai", "Cómo Desinfectar, Afilar y Aceitar Herramientas Japonesas de Bonsái", "Wazakura Piedra Sabitori y Aceite de Camelia", true],

  ["herramientas-poda-bonsai", "tecnica-mekiri-pino-negro-corte-velas", "tecnica mekiri pino negro bonsai", "Técnica Mekiri en Pino Negro Japonés: Corte de Velas Paso a Paso", "Wazakura Tijeras Ashinaga 200 mm", false],
  ["herramientas-poda-bonsai", "limpieza-aciculas-viejas-momiage-pinos-otono", "momiage limpieza aciculas pino bonsai", "Limpieza de Acículas Viejas (Momiage) en Pinos Bonsái en Otoño", "Wazakura Pinzas Inoxidables 220 mm", false],
  ["herramientas-poda-bonsai", "como-crear-jin-y-shari-madera-muerta-bonsai", "como hacer jin y shari bonsai", "Cómo Crear Madera Muerta Jin y Shari en Coníferas sin Dañar Venas", "Wazakura Alicate Jin 210 mm", false],
  ["herramientas-poda-bonsai", "como-usar-podadora-concava-cicatrizacion-plana", "como usar podadora concava bonsai", "Cómo Usar la Podadora Cóncava para Evitar Bultos de Cicatrización", "TianBonsai Podadora Cóncava Master 205 mm", false],
  ["herramientas-poda-bonsai", "cuando-usar-podadora-esferica-vaciadora-tronco", "como usar podadora esferica bonsai", "Cuándo Usar la Vaciadora Esférica (Knob Cutter) en Ramas Gruesas", "Wazakura Podadora Esférica 210 mm", false],
  ["herramientas-poda-bonsai", "errores-comunes-poda-bonsai-conicidad-inversa", "como evitar conicidad inversa bonsai", "Cómo Evitar la Conicidad Inversa y Ramas Opuestas al Podar", "Ryuga Podadora Cóncava Inox 205 mm", false],
  ["herramientas-poda-bonsai", "como-ramificar-fino-caducos-poda-dos-yemas", "como conseguir ramificacion fina bonsai", "Cómo Lograr Ramificación Fina y Densa en Bonsáis Caducos", "Wazakura Tijeras Satsuki S58C", false],
  ["herramientas-poda-bonsai", "pinzado-metsumi-enebros-y-juniperos-guia", "como pinzar enebro junipero bonsai", "Pinzado Correcto en Enebros y Juníperos: Tijera vs Pellizco", "Wazakura Ashinaga 200 mm", false],
  ["herramientas-poda-bonsai", "poda-de-otono-vs-poda-de-primavera-bonsai", "cuando podar bonsai primavera otono", "Poda de Otoño vs Poda de Primavera: Qué Cortar en Cada Estación", "Wazakura Podadora Cóncava 200 mm", false],
  ["herramientas-poda-bonsai", "como-recuperar-bonsai-con-ramas-largas-sin-hojas", "bonsai ramas largas sin hojas atras", "Cómo Provocar Brotación Trasera en Bonsáis con Ramas Alargadas", "Biogold Original Abono Japonés", false],
  ["herramientas-poda-bonsai", "poda-ramas-sacrificio-engordar-tronco-bonsai", "rama de sacrificio bonsai engordar tronco", "Uso de Ramas de Sacrificio para Engordar el Tronco Rápidamente", "TianBonsai Podadora Cóncava 205 mm", false],
  ["herramientas-poda-bonsai", "como-cortar-brotes-florales-azalea-satsuki", "cuando podar azalea satsuki bonsai", "Cuándo y Cómo Podar una Azalea Satsuki Después de la Floración", "Wazakura Tijeras Satsuki 180 mm", false],
  ["herramientas-poda-bonsai", "desinfeccion-herramientas-bonsai-evitar-hongos", "desinfectar tijeras bonsai hongos", "Cómo Desinfectar Tijeras y Podadoras entre Árboles para Evitar Virus", "Wazakura Piedra Sabitori", false],
  ["herramientas-poda-bonsai", "poda-drastica-tronco-olivos-ficus-chop", "poda drastica tronco bonsai chop", "Poda Drástica de Tronco (Trunk Chop) en Olivos y Ficus Paso a Paso", "ARS Sierra Plegable Bonsái", false],
  ["herramientas-poda-bonsai", "como-eliminar-chupones-y-brotes-base-bonsai", "chupones base tronco bonsai", "Por Qué Eliminar Chupones y Brotes Axilares en la Base del Tronco", "TianBonsai Tijera Pinzado 180 mm", false],
  ["herramientas-poda-bonsai", "herramientas-basicas-minimas-para-empezar-bonsai", "que herramientas necesito para empezar bonsai", "Las 3 Herramientas Mínimas para Empezar en Bonsái sin Malgastar", "Wazakura Kit Iniciación 3 Piezas", false],
  ["herramientas-poda-bonsai", "como-quitar-oxido-y-resina-tijeras-acero-carbono", "quitar oxido resina herramientas bonsai", "Cómo Eliminar Resina de Pino y Óxido en Acero al Carbono S58C", "Wazakura Piedra Sabitori y Aceite Camelia", false],
  ["herramientas-poda-bonsai", "como-tallar-uro-hueco-natural-tronco-bonsai", "como hacer uro hueco tronco bonsai", "Cómo Tallar un Uro (Hueco Natural) para Ocultar Cortes Grandes", "Wazakura Podadora Esférica 210 mm", false],
  ["herramientas-poda-bonsai", "poda-de-verano-en-arces-japoneses-sin-sangrado", "como podar arce japones sin sangrado", "Cómo Podar Arces Japoneses Evitando el Sangrado de Savia", "Pasta Cicatrizante Kiyonal 100 g", false],
  ["herramientas-poda-bonsai", "como-aclarar-copa-bonsai-entrada-luz-interior", "aclarar copa bonsai luz interior", "Aclareo de Copa para Que Entre Luz a las Ramas Interiores", "Wazakura Tijeras Ashinaga 200 mm", false],

  // CLUSTER 2: arboles-kits-bonsai (30 INFO, 6 Day-1)
  ["arboles-kits-bonsai", "cuidados-bonsai-ficus-retusa-riego-poda", "cuidados bonsai ficus retusa", "Cuidados del Bonsái Ficus Retusa: Luz, Riego, Poda y Trasplante", "Mistral Bonsai Ficus Retusa", true],
  ["arboles-kits-bonsai", "cuidados-bonsai-olmo-chino-ulmus-parvifolia", "cuidados bonsai olmo chino", "Cuidados del Bonsái Olmo Chino (Ulmus parvifolia) Todo el Año", "Mistral Bonsai Olmo Chino", true],
  ["arboles-kits-bonsai", "cuidados-bonsai-arce-japones-acer-palmatum", "cuidados bonsai arce japones", "Cuidados del Bonsái Arce Japonés (Acer palmatum): Sol, Agua y Otoño", "Akadama Ibaraki Hard Quality", true],
  ["arboles-kits-bonsai", "cuidados-bonsai-carmona-microphylla", "cuidados bonsai carmona arbol del te", "Cuidados del Bonsái Carmona (Árbol del Té): Humedad y Floración", "Bandeja de Humedad con Grava Bonsái", true],
  ["arboles-kits-bonsai", "cuidados-bonsai-olivo-olea-europaea", "cuidados bonsai olivo", "Cuidados del Bonsái Olivo y Acebuche: Sol Directo, Poda y Riego", "Mistral Bonsai Olivo Mediterráneo", true],
  ["arboles-kits-bonsai", "como-transformar-planta-vivero-en-prebonsai", "como hacer un bonsai desde planta vivero", "Cómo Transformar una Planta de Vivero Barata en tu Primer Prebonsái", "Wazakura Kit Iniciación 3 Piezas", true],

  ["arboles-kits-bonsai", "cuidados-bonsai-pino-negro-japones-thunbergii", "cuidados bonsai pino negro japones", "Cuidados del Bonsái Pino Negro Japonés (Pinus thunbergii)", "Kiryuzuna Japonesa Grano Medio", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-enebro-junipero-exterior", "cuidados bonsai enebro junipero", "Cuidados del Bonsái Enebro (Juniperus): Por Qué Muere en Interior", "Brussel's Green Mound Juniper", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-azalea-satsuki-kanuma", "cuidados bonsai azalea satsuki", "Cuidados del Bonsái Azalea Satsuki: Sustrato Kanuma y Agua Blanda", "Kanuma Japonesa Grano Medio", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-zelkova-serrata", "cuidados bonsai zelkova serrata", "Cuidados del Bonsái Zelkova Serrata y Diferencias con el Olmo Chino", "Akadama Ibaraki Hard Quality", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-buganvilla-floracion", "cuidados bonsai buganvilla", "Cuidados del Bonsái Buganvilla para Lograr Floraciones Intensas", "Lombrico Bonsái Otoño PK", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-granado-punica-granatum", "cuidados bonsai granado", "Cuidados del Bonsái Granado Enano (Nejikan): Flor y Fruto", "Biogold Original Abono Japonés", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-serissa-foetida-hojas", "cuidados bonsai serissa foetida", "Cuidados del Bonsái Serissa Foetida sin Que Tire las Hojas", "SANSI Bombilla LED Cultivo 36W", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-sageretia-theezans", "cuidados bonsai sageretia", "Cuidados del Bonsái Sageretia (Ciruelo Dulce Chino) en Casa", "Regadera Cuello Largo Roseta Latón", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-portulacaria-afra-jade", "cuidados bonsai portulacaria afra jade", "Cuidados del Bonsái Portulacaria afra (Jade Enano): Riego y Esquejes", "Piedra Pómez y Grava Volcánica", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-manzano-malus-frutos", "cuidados bonsai manzano malus", "Cuidados del Bonsái Manzano (Malus): Polinización y Mini Frutos", "Aceite de Neem Ecológico", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-ginkgo-biloba", "cuidados bonsai ginkgo biloba", "Cuidados del Bonsái Ginkgo Biloba: Hojas en Abanico y Otoño Dorado", "Akadama Ibaraki Hard Quality", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-wisteria-glicinia-flor", "cuidados bonsai glicinia wisteria", "Cuidados del Bonsái Glicinia (Wisteria): Riego en Bandeja y Racimos", "Lombrico Bonsái Primavera", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-higuera-ficus-carica", "cuidados bonsai higuera ficus carica", "Cuidados del Bonsái Higuera (Ficus carica): Reducción de Hoja", "Wazakura Podadora Cóncava 200 mm", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-roble-quercus-encina", "cuidados bonsai roble encina", "Cuidados del Bonsái Roble y Encina Mediterránea en Maceta", "Kiryuzuna y Akadama Ibaraki", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-haya-fagus-sylvatica", "cuidados bonsai haya fagus", "Cuidados del Bonsái Haya (Fagus sylvatica): Sombra y Humedad", "Akadama Ibaraki + Pómice", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-cotoneaster-bayas-rojas", "cuidados bonsai cotoneaster", "Cuidados del Bonsái Cotoneaster: Flores Blancas y Bayas Rojas", "Wazakura Tijeras Satsuki 180 mm", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-pyracantha-espino-fuego", "cuidados bonsai pyracantha", "Cuidados del Bonsái Pyracantha (Espino de Fuego) con Frutos", "Biogold Original Abono Japonés", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-cipres-calvo-taxodium", "cuidados bonsai cipres calvo taxodium", "Cuidados del Bonsái Ciprés Calvo (Taxodium distichum) y Raíces", "Bandeja de Humedad Profunda", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-podocarpus-pino-budista", "cuidados bonsai podocarpus", "Cuidados del Bonsái Podocarpus (Pino Budista) en Interior y Terraza", "Mistral Bonsai Podocarpus", false],
  ["arboles-kits-bonsai", "cuidados-bonsai-jacaranda-desde-semilla", "cuidados bonsai jacaranda", "Cuidados del Bonsái Jacaranda: Cultivo desde Semilla y Clima Cálido", "Planters' Choice Bonsai Starter Kit", false],
  ["arboles-kits-bonsai", "estratificacion-en-frio-semillas-bonsai-tiempos", "estratificacion en frio semillas bonsai", "Estratificación en Frío de Semillas de Bonsái: Tiempos y Pasos", "Avergo Bonsai Tree Kit Deluxe", false],
  ["arboles-kits-bonsai", "como-hacer-esquejes-bonsai-ficus-olmo-olivo", "como hacer esquejes de bonsai", "Cómo Reproducir Bonsáis por Esqueje Leñoso y Semileñoso", "Hormona Enraizante y Pómice", false],
  ["arboles-kits-bonsai", "como-hacer-acodo-aereo-bonsai-paso-a-paso", "acodo aereo bonsai paso a paso", "Cómo Hacer un Acodo Aéreo en Bonsái para Obtener un Tronco Grueso", "Besgrow Spagmoss Musgo Sphagnum", false],
  ["arboles-kits-bonsai", "que-es-yamadori-bonsai-etica-recuperacion", "que es yamadori bonsai recuperacion", "Qué Es el Yamadori en Bonsái: Permisos y Recuperación en Pómice", "Piedra Pómez 3-6 mm Bonsái", false],

  // CLUSTER 3: sustratos-tierras-bonsai (20 INFO, 4 Day-1)
  ["sustratos-tierras-bonsai", "que-es-la-akadama-y-por-que-es-imprescindible", "que es la akadama bonsai", "Qué Es la Akadama Japonesa y Por Qué Salva las Raíces de tu Bonsái", "Akadama Ibaraki Hard Quality", true],
  ["sustratos-tierras-bonsai", "por-que-tamizar-polvo-sustrato-bonsai", "por que tamizar akadama bonsai", "Por Qué Hay Que Tamizar el Polvo de la Akadama Antes de Trasplantar", "Tamiz Triple Acero Inoxidable Wazakura", true],
  ["sustratos-tierras-bonsai", "proporciones-sustrato-bonsai-segun-clima", "mezcla sustrato bonsai segun clima", "Proporciones Exactas de Sustrato para Bonsái Según tu Clima Local", "Superfly Bonsai Boon Mix", true],
  ["sustratos-tierras-bonsai", "como-cultivar-musgo-aterciopelado-bonsai", "como hacer musgo para bonsai", "Cómo Cultivar Musgo Aterciopelado sobre la Maceta del Bonsái", "Pulverizador Nebulizador Flairosol", true],

  ["sustratos-tierras-bonsai", "que-es-la-kiryuzuna-y-como-mezclarla-pinos", "que es kiryuzuna bonsai", "Qué Es la Kiryuzuna Japonesa y Por Qué la Aman los Pinos y Enebros", "Kiryuzuna Japonesa Grano Medio", false],
  ["sustratos-tierras-bonsai", "que-es-la-kanuma-ph-acido-azaleas", "que es kanuma bonsai", "Qué Es la Kanuma: Sustrato Ácido Indispensable para Azaleas y Camelias", "Kanuma Japonesa Grano Medio", false],
  ["sustratos-tierras-bonsai", "piedra-pomez-en-bonsai-ventajas-enraizamiento", "piedra pomez bonsai usos", "Piedra Pómez (Pómice) en Bonsái: Ventajas para Engorde y Acodos", "Piedra Pómez 3-6 mm Bonsái", false],
  ["sustratos-tierras-bonsai", "grava-volcanica-lapilli-drenaje-bonsai", "grava volcanica bonsai drenaje", "Grava Volcánica (Lapilli) en Mezclas de Bonsái: Aireación y Drenaje", "Grava Volcánica Roja 3-6 mm", false],
  ["sustratos-tierras-bonsai", "cuando-reutilizar-o-descartar-akadama-vieja", "se puede reutilizar la akadama bonsai", "Cómo Saber Cuándo la Akadama Está Degradada y Si Se Puede Reutilizar", "Akadama Ibaraki Hard Quality", false],
  ["sustratos-tierras-bonsai", "granulometria-sustrato-bonsai-shohin-chuhin", "granulometria sustrato bonsai tamano", "Granulometría del Sustrato Bonsái: Grano Fino, Medio y Capa de Drenaje", "Tamiz Triple de Acero Inoxidable", false],
  ["sustratos-tierras-bonsai", "como-usar-barro-keto-tsuchi-lajas-rocas", "como usar barro keto bonsai", "Cómo Amasar y Aplicar Barro Keto Tsuchi en Plantaciones sobre Roca", "Keto Tsuchi Barro Japonés", false],
  ["sustratos-tierras-bonsai", "tierra-universal-en-bonsai-por-que-pudre-raices", "puedo usar tierra universal en bonsai", "Por Qué la Tierra Universal de Jardinería Asfixia a los Bonsáis", "Tinyroots All Purpose Bonsai Soil", false],
  ["sustratos-tierras-bonsai", "sustrato-ideal-bonsais-tropicales-interior", "mejor sustrato bonsai interior ficus", "Sustrato Ideal para Bonsáis Tropicales de Interior (Ficus y Carmona)", "Akadama Ibaraki + Pómice", false],
  ["sustratos-tierras-bonsai", "sustrato-ideal-bonsais-mediterraneos-olivo", "sustrato ideal bonsai olivo mediterraneo", "Sustrato Drenante para Bonsáis Mediterráneos: Olivo, Granado y Romero", "Piedra Pómez + Grava Volcánica", false],
  ["sustratos-tierras-bonsai", "capa-de-drenaje-fondo-maceta-bonsai-es-necesaria", "capa drenaje fondo maceta bonsai", "Capa de Drenaje en el Fondo de la Maceta: Cuándo Es Obligatoria", "Wazakura Rejillas de Drenaje", false],
  ["sustratos-tierras-bonsai", "humus-lombriz-y-turba-en-bonsai-dosis-segura", "humus de lombriz en bonsai", "Cuándo Añadir un 10% de Materia Orgánica sin Perder Drenaje", "Compo Sana Bonsái + Pómice", false],
  ["sustratos-tierras-bonsai", "carbon-activo-en-sustrato-bonsai-hongos", "carbon activo sustrato bonsai", "Carbón Vegetal Activo en el Sustrato del Bonsái: Mitos y Usos Reales", "Superfly Bonsai Boon Mix", false],
  ["sustratos-tierras-bonsai", "como-conservar-sacos-akadama-evitar-heladas", "como guardar akadama sin que se deshaga", "Cómo Almacenar Sacos de Akadama para Evitar Que el Hielo la Pulverice", "Akadama Ibaraki Hard Quality 14L", false],
  ["sustratos-tierras-bonsai", "sustrato-para-germinar-semillas-bonsai-esteril", "sustrato para germinar semillas bonsai", "Mejor Sustrato Estéril para Germinar Semillas de Bonsái sin Hongos", "Besgrow Spagmoss y Vermiculita", false],
  ["sustratos-tierras-bonsai", "moho-blanco-sustrato-bonsai-vs-micorrizas", "moho blanco tierra bonsai micorrizas", "Moho Blanco en el Sustrato del Bonsái vs Micorrizas Beneficiosas", "Micorrizas en Polvo para Bonsái", false],

  // CLUSTER 4: macetas-accesorios-trasplante (20 INFO, 4 Day-1)
  ["macetas-accesorios-trasplante", "cuando-y-como-trasplantar-un-bonsai-paso-a-paso", "cuando y como trasplantar un bonsai", "Cuándo y Cómo Trasplantar un Bonsái Paso a Paso sin Estrés", "Wazakura Rastrillo de Raíces 3 Púas", true],
  ["macetas-accesorios-trasplante", "como-anclar-sujetar-bonsai-maceta-con-alambre", "como sujetar bonsai a la maceta alambre", "Cómo Sujetar y Anclar el Bonsái a la Maceta con Alambre al Trasplantar", "Wazakura Rejillas Drenaje + Alambre 2 mm", true],
  ["macetas-accesorios-trasplante", "como-elegir-tamano-color-maceta-bonsai-reglas", "como elegir maceta para bonsai", "Cómo Elegir Tamaño, Forma y Color de Maceta Según el Estilo del Bonsái", "Maceta Yixing Rectangular Sin Esmaltar", true],
  ["macetas-accesorios-trasplante", "cuidados-30-dias-despues-trasplantar-bonsai", "cuidados despues de trasplantar bonsai", "Cuidados Críticos Durante los 30 Días Posteriores al Trasplante", "HB-101 Vitalizador Natural Japonés", true],

  ["macetas-accesorios-trasplante", "senales-de-que-tu-bonsai-necesita-trasplante", "como saber si mi bonsai necesita trasplante", "6 Señales Claras de Que tu Bonsái Necesita un Trasplante Urgente", "Akadama Ibaraki Hard Quality", false],
  ["macetas-accesorios-trasplante", "trasplante-de-emergencia-fuera-de-epoca-bonsai", "trasplante de emergencia bonsai", "Trasplante de Emergencia Fuera de Época: Cómo Salvarlo sin Tocar Raíces", "Superthrive Vitamin Solution", false],
  ["macetas-accesorios-trasplante", "cuanta-raiz-cortar-al-trasplantar-un-bonsai", "cuanta raiz cortar al trasplantar bonsai", "Cuánta Raíz Cortar al Trasplantar Caducos vs Coníferas y Tropicales", "TianBonsai Podadora de Raíces", false],
  ["macetas-accesorios-trasplante", "como-mejorar-ensanchar-nebari-raices-superficiales", "como mejorar el nebari de un bonsai", "Cómo Mejorar y Ensanchar el Nebari (Raíces Superficiales Radiales)", "Maceta Entrenamiento Plana Mica", false],
  ["macetas-accesorios-trasplante", "como-palillear-compactar-sustrato-sin-bolsas-aire", "como palillear sustrato bonsai", "Técnica del Palilleo en el Trasplante para Eliminar Bolsas de Aire", "Palillos de Desenredado de Bambú", false],
  ["macetas-accesorios-trasplante", "como-colocar-rejillas-drenaje-maceta-bonsai", "como poner rejilla drenaje maceta bonsai", "Cómo Colocar Rejillas de Drenaje y Horquillas de Alambre Correctamente", "Wazakura Rejillas de Drenaje", false],
  ["macetas-accesorios-trasplante", "como-limpiar-cal-y-sarro-macetas-ceramica-bonsai", "como limpiar cal macetas bonsai", "Cómo Limpiar Manchas de Cal y Sarro en Macetas Cerámicas sin Rayarlas", "Aceite de Camelia Kurobara", false],
  ["macetas-accesorios-trasplante", "como-engordar-prebonsai-en-colador-pond-basket", "engordar bonsai en colador pond basket", "Cultivo en Colador (Pond Basket): Cómo Acelerar el Engorde de Raíces", "Colador Engorde Pond Basket", false],
  ["macetas-accesorios-trasplante", "trasplante-de-bosque-bonsai-yose-ue-paso-a-paso", "como hacer bosque bonsai yose ue", "Cómo Diseñar y Plantar un Bosque de Bonsáis (Yose-ue) con Perspectiva", "Bandeja Ovalada Plana + Keto Tsuchi", false],
  ["macetas-accesorios-trasplante", "plantacion-bonsai-sobre-roca-sekijoju-ishitsuki", "bonsai sobre roca sekijoju ishitsuki", "Plantación de Bonsái sobre Roca (Estilos Sekijoju e Ishitsuki)", "Keto Tsuchi Barro Japonés", false],
  ["macetas-accesorios-trasplante", "macetas-sin-agujero-drenaje-peligro-bonsai", "maceta bonsai sin agujero drenaje", "Por Qué Jamás Debes Plantar un Bonsái en una Maceta sin Drenaje", "Maceta Cerámica Esmaltada con Bandeja", false],
  ["macetas-accesorios-trasplante", "como-usar-torno-giratorio-en-poda-y-alambrado", "ventajas torno giratorio bonsai", "Cómo Trabajar a la Altura de los Ojos con un Torno Giratorio de Bonsái", "Torno Giratorio Heavy Duty 30 cm", false],
  ["macetas-accesorios-trasplante", "frecuencia-trasplante-bonsai-joven-vs-maduro", "cada cuantos anos trasplantar bonsai", "Cada Cuántos Años Trasplantar un Bonsái Joven frente a un Ejemplar Maduro", "Akadama Ibaraki Hard Quality", false],
  ["macetas-accesorios-trasplante", "macetas-resistentes-heladas-gres-alta-coccion", "macetas bonsai resistentes a heladas", "Por Qué Se Rompen las Macetas Baratas con las Heladas y Cómo Evitarlo", "Maceta Yixing Gres Alta Cocción", false],
  ["macetas-accesorios-trasplante", "como-descompactar-cepellon-barro-bonsai-comercial", "quitar barro cepellon bonsai recien comprado", "Cómo Eliminar el Cepellón de Barro Compacto en Bonsáis de Supermercado", "Ryuga Gancho de Raíces", false],
  ["macetas-accesorios-trasplante", "trasplante-de-coniferas-conservar-micorrizas", "como trasplantar pino bonsai micorrizas", "Trasplante Seguro de Pinos y Enebros Conservando sus Micorrizas", "Kiryuzuna + Micorrizas en Polvo", false],

  // CLUSTER 5: alambrado-modelado-cicatrizantes (20 INFO, 4 Day-1)
  ["alambrado-modelado-cicatrizantes", "como-alambrar-un-bonsai-45-grados-paso-a-paso", "como alambrar un bonsai", "Cómo Alambrar un Bonsái a 45 Grados sin Cruzar Alambres ni Dañar", "Wazakura Alambre Aluminio Anodizado", true],
  ["alambrado-modelado-cicatrizantes", "que-grosor-calibre-alambre-elegir-bonsai", "que grosor de alambre usar en bonsai", "Qué Calibre de Alambre Elegir Según el Grosor de la Rama (Regla 1/3)", "Pack 5 Rollos Alambre 1.0 a 3.0 mm", true],
  ["alambrado-modelado-cicatrizantes", "cuando-retirar-alambre-bonsai-marcas-corteza", "cuando quitar alambre bonsai", "Cuándo Retirar el Alambre del Bonsái y Cómo Curar Marcas Clavadas", "Wazakura Cortaalambres 195 mm", true],
  ["alambrado-modelado-cicatrizantes", "como-elegir-frente-y-diseno-de-un-bonsai", "como elegir el frente de un bonsai", "Cómo Elegir el Frente de un Bonsái: Nebari, Conicidad y Ápice", "Torno Giratorio Heavy Duty 30 cm", true],

  ["alambrado-modelado-cicatrizantes", "estilos-clasicos-japoneses-bonsai-moyogi-chokkan", "estilos de bonsai japoneses", "Estilos Clásicos de Bonsái Explicados: Moyogi, Chokkan, Shakan y Kengai", "El Libro del Bonsái (Peter Warren DK)", false],
  ["alambrado-modelado-cicatrizantes", "como-doblar-ramas-gruesas-con-rafia-sin-partir", "como doblar rama gruesa bonsai rafia", "Cómo Proteger Ramas Gruesas con Rafia Húmeda Antes de Doblarlas", "Rafia Natural Protectora Bonsái", false],
  ["alambrado-modelado-cicatrizantes", "como-usar-doblador-mecanico-tronco-branch-bender", "como usar doblador de ramas bonsai", "Cómo Usar un Doblador Mecánico de Troncos (Branch Bender) con Seguridad", "Doblador Mecánico Branch Bender", false],
  ["alambrado-modelado-cicatrizantes", "cuando-aplicar-pasta-cicatrizante-bonsai", "cuando usar pasta cicatrizante bonsai", "Cuándo Aplicar Pasta Cicatrizante en Cortes de Poda y Cuándo No", "Pasta Cicatrizante Kiyonal 100 g", false],
  ["alambrado-modelado-cicatrizantes", "diferencia-masilla-cut-paste-tapa-verde-blanca", "cut paste tapa verde o blanca bonsai", "Masilla Japonesa Cut Paste: Diferencia Real entre Tapa Verde y Blanca", "Masilla Cut Paste Japonesa", false],
  ["alambrado-modelado-cicatrizantes", "como-tensar-ramas-bajas-con-tirantes-bonsai", "como bajar ramas bonsai con tensores", "Cómo Bajar Ramas Rígidas Usando Tensores sin Alambrar Toda la Copa", "Alambre Aluminio Anodizado 2.5 mm", false],
  ["alambrado-modelado-cicatrizantes", "errores-frecuentes-al-alambrar-bonsais-principiantes", "errores al alambrar bonsai", "Los 7 Errores Más Comunes al Alambrar Bonsáis y Cómo Corregirlos", "Wazakura Alicate Doblador 200 mm", false],
  ["alambrado-modelado-cicatrizantes", "como-formar-bonsai-estilo-cascada-kengai", "como hacer bonsai estilo cascada kengai", "Cómo Formar un Bonsái Estilo Cascada (Kengai) y Equilibrar el Vigor", "Maceta Cascada Profunda Kengai", false],
  ["alambrado-modelado-cicatrizantes", "como-formar-bonsai-estilo-escoba-hokidachi", "estilo escoba hokidachi bonsai", "Cómo Crear un Bonsái Estilo Escoba (Hokidachi) en Olmo y Zelkova", "Wazakura Tijeras Satsuki S58C", false],
  ["alambrado-modelado-cicatrizantes", "como-formar-bonsai-estilo-literati-bunjin", "estilo literati bunjin bonsai", "Estilo Literati (Bunjin) en Bonsái: Elegancia Minimalista en Pinos", "Alambre de Cobre Recocido", false],
  ["alambrado-modelado-cicatrizantes", "como-disenar-nubes-almohadillas-follaje-bonsai", "como hacer almohadillas follaje bonsai", "Cómo Diseñar Almohadillas de Follaje Triangulares con Espacios Negativos", "TianBonsai Tijera Pinzado 180 mm", false],
  ["alambrado-modelado-cicatrizantes", "injertos-por-aproximacion-taladro-bonsai", "como hacer injertos en bonsai", "Injertos por Aproximación y de Taladro para Crear Ramas Donde Faltan", "Cinta Parafilm de Injerto", false],
  ["alambrado-modelado-cicatrizantes", "como-curar-rama-rota-o-agrietada-al-alambrar", "que hacer si se rompe rama bonsai", "Qué Hacer Si Se Agrieta o Parte una Rama al Alambrar un Bonsái", "Pasta Cicatrizante Kiyonal + Rafia", false],
  ["alambrado-modelado-cicatrizantes", "alambrado-en-invierno-vs-verano-flexibilidad", "mejor epoca para alambrar bonsai", "Mejor Época del Año para Alambrar Caducos, Coníferas y Tropicales", "Wazakura Alambre Aluminio", false],
  ["alambrado-modelado-cicatrizantes", "como-usar-doble-alambre-ramas-rebeldes", "como poner doble alambre bonsai", "Técnica del Doble Alambre Paralelo para Sujetar Ramas Rebeldes", "Pack 5 Rollos Alambre Aluminio", false],
  ["alambrado-modelado-cicatrizantes", "formacion-por-poda-clip-and-grow-sin-alambre", "tecnica clip and grow bonsai sin alambre", "Técnica Clip and Grow: Formar Bonsáis Solo con Poda sin Usar Alambre", "Wazakura Podadora Cóncava 200 mm", false],

  // CLUSTER 6: abonos-fertilizantes-fitosanitarios (24 INFO, 5 Day-1)
  ["abonos-fertilizantes-fitosanitarios", "por-que-se-caen-las-hojas-de-mi-bonsai", "por que se caen las hojas de mi bonsai", "Por Qué Se Caen las Hojas de mi Bonsái: Diagnóstico Rápido por Color", "HB-101 Vitalizador Natural Japonés", true],
  ["abonos-fertilizantes-fitosanitarios", "como-revivir-un-bonsai-seco-prueba-cambium", "como revivir un bonsai seco", "Cómo Revivir un Bonsái Seco o Deshidratado: Prueba del Cambium", "Superthrive Vitamin Solution", true],
  ["abonos-fertilizantes-fitosanitarios", "hojas-amarillas-en-bonsai-causas-y-solucion", "hojas amarillas bonsai solucion", "Hojas Amarillas en tu Bonsái: Exceso de Riego, Luz o Clorosis Férrica", "Lombrico Bonsái Primavera", true],
  ["abonos-fertilizantes-fitosanitarios", "calendario-anual-abonado-bonsai-npk-estaciones", "cuando abonar un bonsai calendario", "Calendario Anual de Abonado en Bonsáis: Nitrógeno en Primavera y PK en Otoño", "Biogold Original Abono Japonés", true],
  ["abonos-fertilizantes-fitosanitarios", "arana-roja-en-bonsai-deteccion-tratamiento", "arana roja en bonsai como eliminar", "Araña Roja en Bonsáis: Prueba del Papel Blanco y Tratamiento Efectivo", "Aceite de Neem Ecológico", true],

  ["abonos-fertilizantes-fitosanitarios", "sintomas-exceso-riego-pudricion-raices-bonsai", "exceso de riego bonsai pudricion raices", "Exceso de Riego y Pudrición de Raíces en Bonsáis: Cómo Actuar a Tiempo", "Piedra Pómez 3-6 mm Drenante", false],
  ["abonos-fertilizantes-fitosanitarios", "cochinilla-algodonosa-lapa-bonsai-tratamiento", "cochinilla en bonsai como eliminar", "Cómo Eliminar Cochinilla Algodonosa y Cochinilla Lapa en Bonsáis", "Jabón Potásico Concentrado", false],
  ["abonos-fertilizantes-fitosanitarios", "pulgon-en-brotes-tiernos-bonsai-primavera", "pulgon en bonsai tratamiento ecologico", "Pulgón en Brotes Tiernos de Bonsái: Control Ecológico y Preventivo", "Jabón Potásico + Aceite de Neem", false],
  ["abonos-fertilizantes-fitosanitarios", "oidio-polvo-blanco-hojas-olmo-roble-bonsai", "oidio hongos hojas bonsai", "Oídio (Polvo Blanco) en Olmos, Robles y Arces Bonsái: Prevención y Cura", "Fungicida Ecológico para Bonsái", false],
  ["abonos-fertilizantes-fitosanitarios", "clorosis-ferrica-bonsai-quelato-hierro-ph", "clorosis ferrica bonsai quelato hierro", "Clorosis Férrica en Bonsáis: Cómo Corregir el pH y Aplicar Quelatos", "Kanuma y Quelato de Hierro", false],
  ["abonos-fertilizantes-fitosanitarios", "hojas-negras-puntas-quemadas-bonsai-causas", "puntas quemadas hojas negras bonsai", "Hojas Negras o Puntas Quemadas en Bonsái: Viento Seco, Sales o Abono", "Malla de Sombreo 50% Anti-UV", false],
  ["abonos-fertilizantes-fitosanitarios", "por-que-no-abonar-bonsai-recien-trasplantado", "cuando abonar bonsai despues trasplante", "Por Qué Nunca Debes Abonar un Bonsái Recién Trasplantado o Enfermo", "HB-101 Vitalizador Natural", false],
  ["abonos-fertilizantes-fitosanitarios", "que-significa-npk-en-abonos-para-bonsai", "que significa npk abono bonsai", "Qué Significan las Siglas NPK y los Micronutrientes en el Abono Bonsái", "Growth Technology Bonsai Focus", false],
  ["abonos-fertilizantes-fitosanitarios", "como-aplicar-biogold-y-hanagokoro-dosis-maceta", "como usar biogold dosis bonsai", "Cómo Dosificar Biogold y Hanagokoro Según el Tamaño de tu Maceta", "Biogold Original + Cestas Abono", false],
  ["abonos-fertilizantes-fitosanitarios", "negrilla-y-melaza-en-bonsai-olivo-citricos", "negrilla hojas pegajosas bonsai", "Negrilla y Hojas Pegajosas en Bonsáis de Olivo y Cítricos: Solución", "Jabón Potásico Concentrado", false],
  ["abonos-fertilizantes-fitosanitarios", "mosca-del-mantillo-larvas-sustrato-bonsai", "mosquitos larvas tierra bonsai", "Mosca del Mantillo y Larvas en el Sustrato del Bonsái: Cómo Erradicarlas", "Aceite de Neem Ecológico", false],
  ["abonos-fertilizantes-fitosanitarios", "por-que-mi-bonsai-carmona-azalea-no-florece", "por que mi bonsai no florece", "Por Qué Mi Bonsái Carmona o Azalea No Florece: Luz, Poda y Fósforo", "Lombrico Bonsái Otoño PK", false],
  ["abonos-fertilizantes-fitosanitarios", "estres-cambio-ubicacion-bonsai-nuevo-casa", "bonsai nuevo pierde hojas estres", "Estrés de Adaptación al Traer un Bonsái Nuevo a Casa: Primeros 15 Días", "Bandeja de Humedad con Grava", false],
  ["abonos-fertilizantes-fitosanitarios", "tratamiento-preventivo-invierno-polisulfuro-calcio", "tratamiento invierno polisulfuro bonsai", "Tratamiento Preventivo de Invierno con Polisulfuro de Calcio Diluido", "Líquido de Jin Polisulfuro", false],
  ["abonos-fertilizantes-fitosanitarios", "como-aplicar-liquido-de-jin-sin-manchar-sustrato", "como aplicar liquido de jin bonsai", "Cómo Aplicar Líquido de Jin en Madera Muerta Protegiendo el Sustrato", "Líquido de Jin 250 ml", false],
  ["abonos-fertilizantes-fitosanitarios", "quemadura-por-exceso-abono-lavado-raices-bonsai", "exceso de abono bonsai lavado raices", "Cómo Salvar un Bonsái Quemado por Exceso de Fertilizante Químico", "Regadera Cuello Largo Roseta Latón", false],
  ["abonos-fertilizantes-fitosanitarios", "hormigas-en-el-bonsai-que-indican-como-quitarlas", "hormigas en bonsai como quitar", "Hormigas Subiendo por el Tronco del Bonsái: Señal de Pulgón o Cochinilla", "Jabón Potásico Concentrado", false],
  ["abonos-fertilizantes-fitosanitarios", "hongos-de-suelo-phytophthora-en-bonsais", "hongos raices bonsai prevencion", "Hongos Vasculares y de Raíz en Bonsáis: Prevención con Drenaje Mineral", "Akadama + Pómice + Kiryuzuna", false],
  ["abonos-fertilizantes-fitosanitarios", "aminoacidos-y-extracto-algas-recuperar-bonsais", "aminoacidos algas bonsai recuperacion", "Aminoácidos y Extracto de Algas para Recuperar Bonsáis tras Olas de Calor", "Lombrico Bonsái Aminoácidos", false],

  // CLUSTER 7: riego-iluminacion-clima-bonsai (20 INFO, 3 Day-1)
  ["riego-iluminacion-clima-bonsai", "como-regar-un-bonsai-correctamente-guia", "como regar un bonsai", "Cómo Regar un Bonsái Correctamente: Doble Pasada vs Inmersión", "Regadera Cuello Largo Roseta Latón 4L", true],
  ["riego-iluminacion-clima-bonsai", "mito-bonsai-de-interior-luz-real-necesaria", "bonsai de interior o exterior mito", "El Mito del Bonsái de Interior: Qué Especies Sobreviven y Cuánta Luz Exigen", "SANSI Bombilla LED Cultivo 36W", true],
  ["riego-iluminacion-clima-bonsai", "como-mantener-bonsais-vivos-en-vacaciones", "como regar bonsai en vacaciones", "Cómo Mantener Vivos tus Bonsáis Cuando Te Vas de Vacaciones", "Gardena Kit Riego Automático Vacaciones", true],

  ["riego-iluminacion-clima-bonsai", "riego-por-inmersion-bonsai-cuando-sirve-riesgos", "riego por inmersion bonsai es bueno", "Riego por Inmersión en Bonsáis: Cuándo Es Útil y Por Qué No Abusar", "Regadera Haws de Precisión", false],
  ["riego-iluminacion-clima-bonsai", "calidad-agua-riego-bonsai-cal-cloro-ph", "que agua usar para regar bonsai cal", "Agua del Grifo con Cal y Cloro en Bonsáis: Cómo Medir pH y Corregirlo", "Medidor Digital pH y Humedad", false],
  ["riego-iluminacion-clima-bonsai", "como-proteger-bonsais-olas-de-calor-verano", "proteger bonsai olas de calor verano", "Cómo Proteger tus Bonsáis de Olas de Calor (>35 °C) y Viento Seco", "Malla de Sombreo 50% Anti-UV", false],
  ["riego-iluminacion-clima-bonsai", "como-invernar-bonsais-exterior-heladas-nieve", "como proteger bonsai heladas invierno", "Cómo Invernar Bonsáis de Exterior Bajo Heladas sin Congelar Raíces", "Mini Invernadero y Manta Térmica", false],
  ["riego-iluminacion-clima-bonsai", "cuantas-horas-luz-led-necesita-bonsai-interior", "horas luz led bonsai interior", "Cuántas Horas y Distancia de Luz LED Necesita un Bonsái Tropical", "SANSI Bombilla LED 36W E27", false],
  ["riego-iluminacion-clima-bonsai", "calendario-tareas-bonsai-primavera", "cuidados bonsai primavera calendario", "Calendario de Tareas de Bonsái en Primavera: Brotación, Trasplante y Abono", "Biogold Original Abono Japonés", false],
  ["riego-iluminacion-clima-bonsai", "calendario-tareas-bonsai-verano", "cuidados bonsai verano calendario", "Calendario de Tareas de Bonsái en Verano: Riego, Sombra y Plagas", "Malla de Sombreo 50% Anti-UV", false],
  ["riego-iluminacion-clima-bonsai", "calendario-tareas-bonsai-otono", "cuidados bonsai otono calendario", "Calendario de Tareas de Bonsái en Otoño: Lignificación y Abono PK", "Lombrico Bonsái Otoño PK", false],
  ["riego-iluminacion-clima-bonsai", "calendario-tareas-bonsai-invierno", "cuidados bonsai invierno calendario", "Calendario de Tareas de Bonsái en Invierno: Latencia, Podas y Protección", "Invernadero Compacto Anti-Heladas", false],
  ["riego-iluminacion-clima-bonsai", "pulverizar-hojas-bonsai-cuando-ayuda-o-dana", "es bueno pulverizar hojas bonsai", "Pulverizar Hojas del Bonsái: Cuándo Refresca y Cuándo Provoca Hongos", "Pulverizador Continuo Flairosol", false],
  ["riego-iluminacion-clima-bonsai", "como-usar-bandeja-humedad-bonsai-calefaccion", "bandeja de humedad bonsai funciona", "Bandeja de Humedad con Grava para Bonsáis de Interior: Cómo Montarla", "Bandeja de Humedad con Grava", false],
  ["riego-iluminacion-clima-bonsai", "orientacion-ventana-balcon-para-bonsais-norte-sur", "donde colocar un bonsai orientacion sol", "Dónde Colocar un Bonsái Según la Orientación de tu Balcón o Ventana", "Luxómetro y Termohigrómetro Govee", false],
  ["riego-iluminacion-clima-bonsai", "agua-de-lluvia-y-osmosis-para-azaleas-arces", "agua de lluvia osmosis bonsai", "Agua de Lluvia y Ósmosis Inversa en Bonsáis Sensibles a la Cal", "Medidor pH Digital Agua", false],
  ["riego-iluminacion-clima-bonsai", "por-que-importa-roseta-fina-al-regar-bonsai", "por que usar regadera cuello largo bonsai", "Por Qué una Roseta Microperforada Evita Deslavar la Akadama y el Musgo", "Lanza de Riego Microperforada Takagi", false],
  ["riego-iluminacion-clima-bonsai", "riego-en-dias-de-lluvia-debo-regar-bonsai", "regar bonsai dias de lluvia", "Si Llueve Todo el Día, ¿Hay Que Regar Igualmente los Bonsáis de Exterior?", "XLUX Sensor Humedad Sustrato", false],
  ["riego-iluminacion-clima-bonsai", "efecto-aire-acondicionado-calefaccion-bonsais", "aire acondicionado calefaccion bonsai interior", "Cómo Afectan el Aire Acondicionado y la Calefacción a un Bonsái en Casa", "Bandeja Humedad + Flairosol", false],
  ["riego-iluminacion-clima-bonsai", "programar-micro-riego-goteo-coleccion-bonsai", "como instalar riego goteo bonsai", "Cómo Instalar y Calibrar un Riego por Goteo para una Colección de Bonsáis", "Gardena Micro-Drip Vacaciones", false],

  // CLUSTER 8: libros-formacion-regalos-bonsai (12 INFO, 2 Day-1)
  ["libros-formacion-regalos-bonsai", "clasificacion-tamanos-bonsai-mame-shohin-omono", "tamanos de bonsai shohin mame", "Clasificación Oficial de Tamaños de Bonsái: Mame, Shohin, Chuhin y Omono", "El Libro del Bonsái (Peter Warren DK)", true],
  ["libros-formacion-regalos-bonsai", "glosario-vocabulario-japones-bonsai-nebari-jin", "diccionario vocabulario japones bonsai", "Vocabulario Japonés de Bonsái Esencial: Nebari, Tachiagari, Jin y Shari", "Técnicas del Bonsái (John Naka)", true],

  ["libros-formacion-regalos-bonsai", "historia-del-bonsai-penjing-chino-a-japon", "historia del bonsai origen penjing", "Historia del Bonsái: Del Antiguo Penjing Chino al Arte Japonés Moderno", "El Libro del Bonsái (Peter Warren DK)", false],
  ["libros-formacion-regalos-bonsai", "que-es-kusamono-shitakusa-planta-acento-bonsai", "que es kusamono shitakusa bonsai", "Qué Son Kusamono y Shitakusa: Plantas de Acento en Exposiciones Bonsái", "Accesorios Exposición Tokonoma", false],
  ["libros-formacion-regalos-bonsai", "como-preparar-bonsai-para-exposicion-tokonoma", "como exponer bonsai tokonoma", "Cómo Preparar un Bonsái, su Mesa y Tokonoma para una Exposición", "Soporte Madera Expositor Shohin", false],
  ["libros-formacion-regalos-bonsai", "como-hacer-kokedama-paso-a-paso-en-casa", "como hacer una kokedama paso a paso", "Cómo Hacer una Kokedama Japonesa Paso a Paso con Keto y Musgo", "Kit Kokedama Completo + Keto", false],
  ["libros-formacion-regalos-bonsai", "que-es-suiseki-piedras-paisaje-bonsai", "que es suiseki piedras bonsai", "Qué Es el Suiseki: El Arte de las Piedras Paisaje Junto al Bonsái", "Accesorios Exposición Tokonoma", false],
  ["libros-formacion-regalos-bonsai", "como-organizar-estanteria-banco-bonsais-terraza", "como hacer banco estanteria bonsais", "Cómo Organizar un Banco o Estantería de Bonsáis en Balcón o Jardín", "Torno Giratorio Heavy Duty 30 cm", false],
  ["libros-formacion-regalos-bonsai", "cuanto-vive-un-bonsai-edad-real-mitos", "cuanto vive un bonsai edad", "Cuánto Vive un Bonsái y Cómo Estimar su Edad Real sin Engaños", "Manual Práctico del Bonsái", false],
  ["libros-formacion-regalos-bonsai", "cuanto-cuesta-mantener-bonsai-presupuesto-anual", "cuanto cuesta mantener un bonsai", "Cuánto Cuesta Empezar y Mantener un Bonsái al Año (Presupuesto Real)", "Wazakura Kit Iniciación 3 Piezas", false],
  ["libros-formacion-regalos-bonsai", "como-fotografiar-bonsais-fondo-neutro-luz", "como fotografiar bonsais en casa", "Cómo Fotografiar tus Bonsáis en Casa con Fondo Neutro y Luz Natural", "Soporte Madera Expositor Bonsái", false],
  ["libros-formacion-regalos-bonsai", "reglas-esteticas-wabi-sabi-triangulo-bonsai", "reglas esteticas wabi sabi bonsai", "Wabi-Sabi y Regla del Triángulo Escaleno en la Composición del Bonsái", "Técnicas del Bonsái (John Naka)", false],
];

// Build full objects
const allItems = [];
let nextId = 1;

function makeMetaDesc(type, subtype, primaryKeyword, models, title) {
  if (type === "transactional") {
    const m0 = models[0] || title;
    const m1 = models[1] || "alternativas líderes";
    if (subtype === "single-product") {
      return `Análisis técnico de ${m0}: materiales, rendimiento práctico en bonsái, pros, contras y comparativa frente a ${m1} en Amazon ES y USA.`;
    }
    if (subtype === "vs-comparison") {
      return `Comparativa directa ${m0} vs ${m1}: analizamos durabilidad, resultados reales en bonsái y cuál comprar en Amazon España y USA/Latam.`;
    }
    return `Guía de ${primaryKeyword}: comparamos ${m0}, ${m1} y los modelos reales mejor valorados en Amazon España y USA/Latam con pros y contras.`;
  }
  return `Guía práctica en español sobre ${primaryKeyword}: pasos claros, calendario, errores frecuentes y equipo recomendado en Amazon para tus bonsáis.`;
}

for (const [cluster, subtype, slug, primaryKeyword, title, amazonBrandsModels, day1, visualBrief] of TX_RAW) {
  allItems.push({
    id: nextId++,
    type: "transactional",
    transactionalSubtype: subtype,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      ...amazonBrandsModels.slice(0, 3).map((m) => m.toLowerCase()),
      "amazon espana",
      "cultivo bonsai",
    ],
    searchIntentSummary: `Intención comercial (${subtype}) centrada en ${primaryKeyword} con productos reales en Amazon`,
    title,
    metaDescription: makeMetaDesc("transactional", subtype, primaryKeyword, amazonBrandsModels, title).slice(0, 158),
    relatedClusterSlugs: [],
    amazonBrandsModels,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: Boolean(visualBrief),
    uniqueVisualBrief: visualBrief || null,
    seoStatus: day1 ? "indexed" : "vault",
    releaseAt: day1 ? LAUNCH_DATE : "",
    status: "pending",
  });
}

for (const [cluster, slug, primaryKeyword, title, amazonRefModel, day1] of INFO_RAW) {
  allItems.push({
    id: nextId++,
    type: "informational",
    transactionalSubtype: null,
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      primaryKeyword,
      amazonRefModel.toLowerCase(),
      "cuidados bonsai espanol",
      "guia bonsai",
    ],
    searchIntentSummary: `Intención informativa centrada en ${primaryKeyword} basada en tendencias de cultivo de bonsái`,
    title,
    metaDescription: makeMetaDesc("informational", null, primaryKeyword, [amazonRefModel], title).slice(0, 158),
    relatedClusterSlugs: [],
    amazonBrandsModels: [amazonRefModel],
    minWords: 850,
    targetWords: "900-1300",
    requiresImage: false,
    uniqueVisualBrief: null,
    seoStatus: day1 ? "indexed" : "vault",
    releaseAt: day1 ? LAUNCH_DATE : "",
    status: "pending",
  });
}

// Verify counts before drip scheduling
const indexedItems = allItems.filter((x) => x.seoStatus === "indexed");
const vaultItems = allItems.filter((x) => x.seoStatus === "vault");

if (allItems.length !== 340) {
  throw new Error(`Expected 340 total items, got ${allItems.length}`);
}
if (indexedItems.length !== 68) {
  throw new Error(`Expected 68 Day-1 indexed items, got ${indexedItems.length}`);
}
if (vaultItems.length !== 272) {
  throw new Error(`Expected 272 vault items, got ${vaultItems.length}`);
}

// Order Vault items in Round-Robin across all 8 clusters alternating transactional and informational
const CLUSTERS_ORDER = [
  "herramientas-poda-bonsai",
  "arboles-kits-bonsai",
  "sustratos-tierras-bonsai",
  "macetas-accesorios-trasplante",
  "alambrado-modelado-cicatrizantes",
  "abonos-fertilizantes-fitosanitarios",
  "riego-iluminacion-clima-bonsai",
  "libros-formacion-regalos-bonsai",
];

const bucketsTx = new Map(CLUSTERS_ORDER.map((c) => [c, []]));
const bucketsInfo = new Map(CLUSTERS_ORDER.map((c) => [c, []]));
for (const item of vaultItems) {
  if (item.type === "transactional") bucketsTx.get(item.cluster).push(item);
  else bucketsInfo.get(item.cluster).push(item);
}

const orderedVault = [];
let pickTx = true;
while (orderedVault.length < vaultItems.length) {
  let progressed = false;
  for (const c of CLUSTERS_ORDER) {
    const primary = pickTx ? bucketsTx.get(c) : bucketsInfo.get(c);
    const fallback = pickTx ? bucketsInfo.get(c) : bucketsTx.get(c);
    if (primary.length > 0) {
      orderedVault.push(primary.shift());
      progressed = true;
      pickTx = !pickTx;
    } else if (fallback.length > 0) {
      orderedVault.push(fallback.shift());
      progressed = true;
    }
  }
  if (!progressed) break;
}

// Schedule 272 vault items across 120 days (4 blocks of 30 days = 68 per 30 days)
// In each 30-day block: 22 days get 2 articles, 8 evenly-spaced days get 3 articles (22*2 + 8*3 = 68)
const THREE_ARTICLE_DAY_INDICES = new Set([2, 6, 10, 14, 18, 21, 25, 29]);
let vCursor = 0;
for (let dayOffset = 1; dayOffset <= 120; dayOffset++) {
  const dayInBlock = ((dayOffset - 1) % 30) + 1;
  const quota = THREE_ARTICLE_DAY_INDICES.has(dayInBlock) ? 3 : 2;
  const dateIso = addDaysIso(LAUNCH_DATE, dayOffset);
  for (let k = 0; k < quota && vCursor < orderedVault.length; k++) {
    orderedVault[vCursor].releaseAt = dateIso;
    vCursor++;
  }
}

if (vCursor !== orderedVault.length) {
  throw new Error(`Scheduled ${vCursor}/${orderedVault.length} vault items`);
}

// Build final sorted array: 20 image items first, then remaining 48 Day-1 indexed, then chronological vault
const finalPlan = [
  ...indexedItems.filter((x) => x.requiresImage),
  ...indexedItems.filter((x) => !x.requiresImage),
  ...orderedVault,
].map((item, idx) => ({ ...item, id: idx + 1 }));

// Populate relatedClusterSlugs strictly respecting target.releaseAt <= item.releaseAt
for (const item of finalPlan) {
  const eligibleSameCluster = finalPlan.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  const eligibleCrossCluster = finalPlan.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster !== item.cluster &&
      other.seoStatus === "indexed" &&
      other.requiresImage
  );

  // Prioritize same-cluster Day-1 pillars + opposite type for strong topical authority
  eligibleSameCluster.sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    if ((a.type !== item.type) !== (b.type !== item.type)) return a.type !== item.type ? -1 : 1;
    return a.releaseAt.localeCompare(b.releaseAt);
  });

  const picked = [];
  for (const cand of eligibleSameCluster) {
    picked.push(cand.slug);
    if (picked.length >= 4) break;
  }
  for (const cand of eligibleCrossCluster) {
    if (!picked.includes(cand.slug)) {
      picked.push(cand.slug);
      if (picked.length >= 5) break;
    }
  }
  item.relatedClusterSlugs = picked;
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const compact = "[\n" + finalPlan.map((x) => JSON.stringify(x)).join(",\n") + "\n]\n";
fs.writeFileSync(OUT_PATH, compact, "utf8");
console.log(`Generated ${OUT_PATH} with ${finalPlan.length} entries.`);
