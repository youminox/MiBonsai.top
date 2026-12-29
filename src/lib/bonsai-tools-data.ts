export type ClimateZoneId =
  | "mediterraneo"
  | "continental"
  | "oceanico"
  | "subtropical"
  | "tropical";

export type HemisphereId = "norte" | "sur";

export type BotanicalGroupId =
  | "conifera"
  | "caduco"
  | "acidofila"
  | "tropical"
  | "mediterraneo";

export interface BonsaiSpeciesProfile {
  id: string;
  name: string;
  scientificName: string;
  group: BotanicalGroupId;
  location: "Interior luminoso" | "Exterior" | "Exterior / Interior templado";
  difficulty: "Principiante" | "Intermedio" | "Avanzado";
  careGuideSlug: string;
  substrateSummary: string;
  winterMinTempC: number;
  repotMonthsNorth: number[]; // 1..12
  pruneStructuralMonthsNorth: number[];
  pinchMonthsNorth: number[];
  wireMonthsNorth: number[];
  fertilizeHeavyMonthsNorth: number[];
  fertilizeLightMonthsNorth: number[];
  summerWatering: string;
  winterWatering: string;
  keyTip: string;
  amazonSupplyES: string;
  amazonSupplyUS: string;
  amazonSupplyLabel: string;
}

export const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

export const CLIMATE_ZONES: {
  id: ClimateZoneId;
  label: string;
  shortNote: string;
  wateringAdjustment: string;
  frostAlert: string;
}[] = [
  {
    id: "mediterraneo",
    label: "Mediterráneo (Verano seco y caluroso)",
    shortNote: "Inviernos suaves, picos >35 °C en verano.",
    wateringAdjustment:
      "En verano riega hasta 2 veces al día con malla de sombreo del 50% en arces y caducos; aumenta 10% la proporción de Akadama.",
    frostAlert: "Protege especies tropicales si la noche baja de 8 °C.",
  },
  {
    id: "continental",
    label: "Continental / Interior (Heladas invernales)",
    shortNote: "Gran amplitud térmica, heladas nocturnas y calor seco estival.",
    wateringAdjustment:
      "En invierno protege las raíces en invernadero frío o acolchado bajo 0 °C; en verano evita viento caliente directo.",
    frostAlert: "Riesgo real de helada radicular en macetas pequeñas bajo -2 °C.",
  },
  {
    id: "oceanico",
    label: "Oceánico / Atlántico (Húmedo y lluvioso)",
    shortNote: "Lluvias frecuentes, veranos suaves y alta humedad ambiental.",
    wateringAdjustment:
      "Prioriza drenaje mineral alto (más Kiryuzuna/Pómice) y vigila hongos foliares (oídio) en primavera y otoño.",
    frostAlert: "Vigila encharcamientos continuos durante semanas de lluvia.",
  },
  {
    id: "subtropical",
    label: "Subtropical (Canarias / Latam Templado)",
    shortNote: "Temperaturas suaves casi todo el año (14 °C–28 °C).",
    wateringAdjustment:
      "Las especies tropicales crecen casi sin pausa; las caducas y pinos requieren buena ventilación y horas de fresco invernal.",
    frostAlert: "Sin riesgo de heladas fuertes; vigila araña roja en días cálidos y secos.",
  },
  {
    id: "tropical",
    label: "Tropical Húmedo (Latam cálido)",
    shortNote: "Calor constante y humedad alta durante todo el año.",
    wateringAdjustment:
      "Excelente para Ficus, Carmona, Buganvilla y Portulacaria; usa mezcla ultradrenante (Pómice/Volcánica) para evitar pudrición.",
    frostAlert: "Evita especies que exijan latencia invernal fría (arces/hayas) sin aclimatación.",
  },
];

export const BONSAI_SPECIES: BonsaiSpeciesProfile[] = [
  {
    id: "ficus-retusa",
    name: "Ficus Retusa / Ginseng",
    scientificName: "Ficus microcarpa",
    group: "tropical",
    location: "Interior luminoso",
    difficulty: "Principiante",
    careGuideSlug: "cuidados-bonsai-ficus-retusa-riego-poda",
    substrateSummary: "60% Akadama + 30% Pómice + 10% Grava volcánica",
    winterMinTempC: 12,
    repotMonthsNorth: [5, 6],
    pruneStructuralMonthsNorth: [5, 6, 7],
    pinchMonthsNorth: [4, 5, 6, 7, 8, 9],
    wireMonthsNorth: [5, 6, 7, 8, 9],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 7, 8, 9],
    fertilizeLightMonthsNorth: [3, 10],
    summerWatering: "Diario o cada 2 días cuando la superficie de Akadama aclara.",
    winterWatering: "Cada 3–5 días junto a ventana luminosa sin calefacción directa.",
    keyTip: "Admite defoliado parcial en junio si está vigoroso; nunca lo dejes por debajo de 10 °C.",
    amazonSupplyES: "abono bonsai ficus biogold akadama",
    amazonSupplyUS: "bonsai fertilizer biogold akadama ficus",
    amazonSupplyLabel: "Abono Biogold + Akadama para Ficus",
  },
  {
    id: "olmo-chino",
    name: "Olmo Chino",
    scientificName: "Ulmus parvifolia",
    group: "caduco",
    location: "Exterior / Interior templado",
    difficulty: "Principiante",
    careGuideSlug: "cuidados-bonsai-olmo-chino-ulmus-parvifolia",
    substrateSummary: "70% Akadama + 30% Kiryuzuna o Pómice",
    winterMinTempC: -2,
    repotMonthsNorth: [2, 3],
    pruneStructuralMonthsNorth: [2, 3, 11],
    pinchMonthsNorth: [4, 5, 6, 7, 8, 9],
    wireMonthsNorth: [3, 4, 5, 9, 10],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 9, 10],
    fertilizeLightMonthsNorth: [3, 7, 8],
    summerWatering: "1–2 veces al día en exterior con semisombra en horas punta.",
    winterWatering: "Cada 4–7 días; si pierde hoja en exterior reduce riego sin dejar secar.",
    keyTip: "Deja alargar el brote a 6–8 hojas y pinza atrás a 2 hojas para crear ramificación fina.",
    amazonSupplyES: "tijeras pinzado bonsai wazakura satsuki",
    amazonSupplyUS: "wazakura satsuki bonsai pruning scissors",
    amazonSupplyLabel: "Tijeras de Pinzado Wazakura Satsuki",
  },
  {
    id: "carmona",
    name: "Carmona (Árbol del Té)",
    scientificName: "Ehretia microphylla",
    group: "tropical",
    location: "Interior luminoso",
    difficulty: "Intermedio",
    careGuideSlug: "cuidados-bonsai-carmona-microphylla",
    substrateSummary: "65% Akadama + 25% Pómice + 10% Humus tamizado",
    winterMinTempC: 14,
    repotMonthsNorth: [5, 6],
    pruneStructuralMonthsNorth: [5, 6],
    pinchMonthsNorth: [4, 5, 6, 7, 8, 9],
    wireMonthsNorth: [5, 6, 7, 8],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 9],
    fertilizeLightMonthsNorth: [3, 7, 8, 10],
    summerWatering: "Riego frecuente sin encharcar; sensible a sequías bruscas.",
    winterWatering: "Mantén humedad ambiental con bandeja de grava y luz intensa.",
    keyTip: "Odia las corrientes frías y el agua muy calcárea; utiliza agua filtrada o de lluvia.",
    amazonSupplyES: "bandeja humedad bonsai grava agua",
    amazonSupplyUS: "bonsai humidity drip tray pebbles",
    amazonSupplyLabel: "Bandeja de Humedad y Sustrato para Carmona",
  },
  {
    id: "arce-japones",
    name: "Arce Japonés",
    scientificName: "Acer palmatum",
    group: "caduco",
    location: "Exterior",
    difficulty: "Intermedio",
    careGuideSlug: "cuidados-bonsai-arce-japones-acer-palmatum",
    substrateSummary: "70% Akadama Hard Quality + 30% Pómice",
    winterMinTempC: -5,
    repotMonthsNorth: [2, 3],
    pruneStructuralMonthsNorth: [11, 12, 2],
    pinchMonthsNorth: [4, 5, 6],
    wireMonthsNorth: [3, 4, 5, 10],
    fertilizeHeavyMonthsNorth: [4, 5, 9, 10],
    fertilizeLightMonthsNorth: [6],
    summerWatering: "Riego abundante al amanecer y atardecer; malla sombreo 50% obligatorio sobre 30 °C.",
    winterWatering: "Mantén el sustrato ligeramente húmedo en latencia sin congelación.",
    keyTip: "Protege del viento seco estival para evitar puntas quemadas y retira el alambre cada 6 semanas.",
    amazonSupplyES: "malla sombreo 50 bonsai akadama ibaraki",
    amazonSupplyUS: "ibaraki akadama bonsai soil hard quality",
    amazonSupplyLabel: "Akadama Ibaraki Hard Quality + Sombreo",
  },
  {
    id: "olivo",
    name: "Olivo / Acebuche",
    scientificName: "Olea europaea",
    group: "mediterraneo",
    location: "Exterior",
    difficulty: "Principiante",
    careGuideSlug: "cuidados-bonsai-olivo-olea-europaea",
    substrateSummary: "50% Akadama + 30% Pómice + 20% Grava volcánica",
    winterMinTempC: -3,
    repotMonthsNorth: [3, 4],
    pruneStructuralMonthsNorth: [3, 4, 9],
    pinchMonthsNorth: [5, 6, 7, 8, 9],
    wireMonthsNorth: [4, 5, 6, 9, 10],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 9, 10],
    fertilizeLightMonthsNorth: [7, 8],
    summerWatering: "Pleno sol directo y riego generoso dejando secar ligeramente la capa superior.",
    winterWatering: "Espaciado (cada 5–8 días); teme el exceso de humedad invernal.",
    keyTip: "Brota con fuerza de madera vieja; sella siempre los cortes grandes con pasta Kiyonal o masilla.",
    amazonSupplyES: "pasta cicatrizante kiyonal bonsai podadora concava",
    amazonSupplyUS: "kiyonal bonsai wound sealant concave cutter",
    amazonSupplyLabel: "Pasta Cicatrizante Kiyonal + Podadora",
  },
  {
    id: "pino-negro",
    name: "Pino Negro Japonés",
    scientificName: "Pinus thunbergii",
    group: "conifera",
    location: "Exterior",
    difficulty: "Avanzado",
    careGuideSlug: "cuidados-bonsai-pino-negro-japones-thunbergii",
    substrateSummary: "40% Akadama + 40% Kiryuzuna + 20% Pómice",
    winterMinTempC: -8,
    repotMonthsNorth: [3, 4],
    pruneStructuralMonthsNorth: [11, 12, 1, 2],
    pinchMonthsNorth: [6, 7],
    wireMonthsNorth: [10, 11, 12, 1, 2],
    fertilizeHeavyMonthsNorth: [4, 5, 9, 10],
    fertilizeLightMonthsNorth: [3, 6],
    summerWatering: "Pleno sol; riega a fondo y deja airear el sustrato entre riegos.",
    winterWatering: "Moderado; evita encharcar para conservar las micorrizas blancas.",
    keyTip: "Aplica técnica Mekiri (corte de velas) en junio solo en árboles sanos y bien abonados en primavera.",
    amazonSupplyES: "sustrato kiryuzuna bonsai alambre cobre",
    amazonSupplyUS: "kiryuzuna bonsai soil annealed copper bonsai wire",
    amazonSupplyLabel: "Kiryuzuna Japonesa + Alambre para Pinos",
  },
  {
    id: "enebro",
    name: "Enebro / Junípero",
    scientificName: "Juniperus chinensis / procumbens",
    group: "conifera",
    location: "Exterior",
    difficulty: "Intermedio",
    careGuideSlug: "cuidados-bonsai-enebro-junipero-exterior",
    substrateSummary: "50% Akadama + 30% Kiryuzuna + 20% Grava volcánica",
    winterMinTempC: -10,
    repotMonthsNorth: [3, 4],
    pruneStructuralMonthsNorth: [3, 4, 10, 11],
    pinchMonthsNorth: [5, 6, 7, 8, 9],
    wireMonthsNorth: [9, 10, 11, 2, 3],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 9, 10],
    fertilizeLightMonthsNorth: [7, 8],
    summerWatering: "Exterior a pleno sol; pulveriza el follaje al atardecer en olas de calor.",
    winterWatering: "Cada 4–7 días; jamás lo cultives dentro de casa o morirá en meses.",
    keyTip: "No pinces en exceso tirando con los dedos en Juníperos débiles; corta con tijera fina sobre yemas fuertes.",
    amazonSupplyES: "alicate jin bonsai liquido de jin polisulfuro",
    amazonSupplyUS: "bonsai jin pliers lime sulfur bonsai",
    amazonSupplyLabel: "Alicate Jin y Madera Muerta para Enebro",
  },
  {
    id: "azalea-satsuki",
    name: "Azalea Satsuki",
    scientificName: "Rhododendron indicum",
    group: "acidofila",
    location: "Exterior",
    difficulty: "Intermedio",
    careGuideSlug: "cuidados-bonsai-azalea-satsuki-kanuma",
    substrateSummary: "100% Kanuma tamizada (o 80% Kanuma + 20% Akadama)",
    winterMinTempC: -2,
    repotMonthsNorth: [5, 6],
    pruneStructuralMonthsNorth: [5, 6],
    pinchMonthsNorth: [6, 7],
    wireMonthsNorth: [6, 7, 10],
    fertilizeHeavyMonthsNorth: [4, 6, 9, 10],
    fertilizeLightMonthsNorth: [3, 7],
    summerWatering: "Agua blanda ácida (pH 5.0–5.8); nunca dejes secar completamente la Kanuma.",
    winterWatering: "Sustrato húmedo sin helarse; protege los botones florales del frío seco.",
    keyTip: "Poda y trasplanta justo al terminar la floración de mayo-junio y nunca abones durante la flor.",
    amazonSupplyES: "sustrato kanuma bonsai azalea acido",
    amazonSupplyUS: "kanuma bonsai soil azalea acid loving",
    amazonSupplyLabel: "Sustrato Kanuma Japonés para Azalea",
  },
  {
    id: "zelkova",
    name: "Zelkova Serrata",
    scientificName: "Zelkova serrata",
    group: "caduco",
    location: "Exterior",
    difficulty: "Principiante",
    careGuideSlug: "cuidados-bonsai-zelkova-serrata",
    substrateSummary: "70% Akadama + 30% Pómice o Kiryuzuna",
    winterMinTempC: -6,
    repotMonthsNorth: [2, 3],
    pruneStructuralMonthsNorth: [2, 11],
    pinchMonthsNorth: [4, 5, 6, 7, 8],
    wireMonthsNorth: [3, 4, 5, 10],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 9, 10],
    fertilizeLightMonthsNorth: [7, 8],
    summerWatering: "Abundante diario en exterior con sol de mañana y sombra ligera por la tarde.",
    winterWatering: "Espaciado en latencia invernal sin secar por completo.",
    keyTip: "Ideal para estilo escoba (Hokidachi); pinza los brotes centrales antes que los laterales.",
    amazonSupplyES: "hanagokoro abono organico bonsai akadama",
    amazonSupplyUS: "hanagokoro bonsai organic fertilizer akadama",
    amazonSupplyLabel: "Abono Hanagokoro + Akadama para Zelkova",
  },
  {
    id: "buganvilla",
    name: "Buganvilla",
    scientificName: "Bougainvillea glabra",
    group: "mediterraneo",
    location: "Exterior",
    difficulty: "Intermedio",
    careGuideSlug: "cuidados-bonsai-buganvilla-floracion",
    substrateSummary: "60% Akadama + 30% Pómice + 10% Volcánica",
    winterMinTempC: 5,
    repotMonthsNorth: [4, 5],
    pruneStructuralMonthsNorth: [4, 5, 9],
    pinchMonthsNorth: [5, 6, 7, 8, 9],
    wireMonthsNorth: [5, 6, 7],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 7, 8, 9],
    fertilizeLightMonthsNorth: [3, 10],
    summerWatering: "Mucho sol directo y riegos controlados para inducir brácteas coloridas.",
    winterWatering: "Muy moderado por encima de 5 °C; sus raíces son frágiles al trasplantar.",
    keyTip: "Abusa poco del nitrógeno y refuerza fósforo y potasio (PK) desde mayo para floración masiva.",
    amazonSupplyES: "abono floracion bonsai lombrico otono pk",
    amazonSupplyUS: "bonsai bloom fertilizer high phosphorus potassium",
    amazonSupplyLabel: "Abono Rico en PK para Floración",
  },
  {
    id: "granado",
    name: "Granado Enano (Nejikan)",
    scientificName: "Punica granatum",
    group: "mediterraneo",
    location: "Exterior",
    difficulty: "Intermedio",
    careGuideSlug: "cuidados-bonsai-granado-punica-granatum",
    substrateSummary: "65% Akadama + 25% Pómice + 10% Kiryuzuna",
    winterMinTempC: -3,
    repotMonthsNorth: [2, 3],
    pruneStructuralMonthsNorth: [2, 3, 11],
    pinchMonthsNorth: [5, 6, 7, 8],
    wireMonthsNorth: [3, 4, 5],
    fertilizeHeavyMonthsNorth: [4, 5, 8, 9, 10],
    fertilizeLightMonthsNorth: [6, 7],
    summerWatering: "Riego diario en exterior; el estrés hídrico hace caer las flores.",
    winterWatering: "Caduco en invierno; riega cada 5–7 días evitando heladas severas.",
    keyTip: "Deja solo 2 o 3 granadas por árbol para no agotar las reservas del bonsái.",
    amazonSupplyES: "abono organico bonsai biogold cestas abono",
    amazonSupplyUS: "biogold bonsai fertilizer baskets",
    amazonSupplyLabel: "Biogold + Cestas Porta-Abono",
  },
  {
    id: "serissa",
    name: "Serissa (Árbol de las Mil Estrellas)",
    scientificName: "Serissa foetida",
    group: "tropical",
    location: "Interior luminoso",
    difficulty: "Avanzado",
    careGuideSlug: "cuidados-bonsai-serissa-foetida-hojas",
    substrateSummary: "65% Akadama + 35% Pómice fina",
    winterMinTempC: 10,
    repotMonthsNorth: [4, 5],
    pruneStructuralMonthsNorth: [4, 5, 9],
    pinchMonthsNorth: [4, 5, 6, 7, 8, 9],
    wireMonthsNorth: [5, 6, 7],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 9],
    fertilizeLightMonthsNorth: [7, 8, 10],
    summerWatering: "Constante y estable; reacciona tirando hojas si la cambias de sitio.",
    winterWatering: "Ventana muy luminosa o luz LED Full Spectrum SANSI 12 h/día.",
    keyTip: "No la muevas continuamente de habitación; la estabilidad térmica y lumínica es la clave.",
    amazonSupplyES: "lampara led cultivo plantas sansi 36w bonsai",
    amazonSupplyUS: "sansi 36w led grow light bulb indoor bonsai",
    amazonSupplyLabel: "Luz LED Cultivo SANSI para Interior",
  },
  {
    id: "portulacaria",
    name: "Árbol de la Abundancia (Jade Enano)",
    scientificName: "Portulacaria afra",
    group: "tropical",
    location: "Interior luminoso",
    difficulty: "Principiante",
    careGuideSlug: "cuidados-bonsai-portulacaria-afra-jade",
    substrateSummary: "40% Akadama + 40% Pómice + 20% Grava volcánica",
    winterMinTempC: 8,
    repotMonthsNorth: [5, 6],
    pruneStructuralMonthsNorth: [4, 5, 6, 7, 8],
    pinchMonthsNorth: [4, 5, 6, 7, 8, 9],
    wireMonthsNorth: [5, 6, 7, 8],
    fertilizeHeavyMonthsNorth: [5, 6, 7, 8, 9],
    fertilizeLightMonthsNorth: [4, 10],
    summerWatering: "Suculenta leñosa: riega solo cuando el sustrato esté 100% seco.",
    winterWatering: "Cada 7–14 días con máxima luz solar; el exceso de agua pudre el tronco.",
    keyTip: "Cada esqueje podado enraíza con facilidad tras dejar secar el corte 48 horas a la sombra.",
    amazonSupplyES: "piedra pomez bonsai grava volcanica sustrato",
    amazonSupplyUS: "horticultural pumice lava rock bonsai soil",
    amazonSupplyLabel: "Pómice + Grava Volcánica Drenante",
  },
  {
    id: "manzano",
    name: "Manzano Bonsái (Malus)",
    scientificName: "Malus halliana / sylvestris",
    group: "caduco",
    location: "Exterior",
    difficulty: "Intermedio",
    careGuideSlug: "cuidados-bonsai-manzano-malus-frutos",
    substrateSummary: "70% Akadama + 30% Pómice",
    winterMinTempC: -8,
    repotMonthsNorth: [2, 3],
    pruneStructuralMonthsNorth: [2, 11],
    pinchMonthsNorth: [5, 6, 7],
    wireMonthsNorth: [5, 6, 10],
    fertilizeHeavyMonthsNorth: [5, 6, 9, 10],
    fertilizeLightMonthsNorth: [3, 4],
    summerWatering: "Muy bebedor en verano; vigila pulgón y oídio en brotes tiernos.",
    winterWatering: "Necesita frío invernal real para inducir la floración primaveral.",
    keyTip: "No pulverices las flores abiertas para favorecer la polinización de las mini manzanas.",
    amazonSupplyES: "aceite de neem jabon potasico bonsai plagas",
    amazonSupplyUS: "cold pressed neem oil bonsai pest control",
    amazonSupplyLabel: "Aceite de Neem y Preventivo para Frutales",
  },
  {
    id: "sageretia",
    name: "Sageretia (Ciruelo Dulce Chino)",
    scientificName: "Sageretia theezans",
    group: "tropical",
    location: "Interior luminoso",
    difficulty: "Principiante",
    careGuideSlug: "cuidados-bonsai-sageretia-theezans",
    substrateSummary: "70% Akadama + 30% Pómice",
    winterMinTempC: 10,
    repotMonthsNorth: [4, 5],
    pruneStructuralMonthsNorth: [4, 5, 9],
    pinchMonthsNorth: [4, 5, 6, 7, 8, 9],
    wireMonthsNorth: [5, 6, 7, 8],
    fertilizeHeavyMonthsNorth: [4, 5, 6, 7, 8, 9],
    fertilizeLightMonthsNorth: [3, 10],
    summerWatering: "Riego regular sin encharcar; brotes nuevos rojizos decorativos.",
    winterWatering: "Ambiente luminoso y fresco (12–18 °C) lejos de radiadores.",
    keyTip: "Pinza continuamente a 2 pares de hojas para mantener su copa densa y compacta.",
    amazonSupplyES: "regadera cuello largo bonsai roseta laton",
    amazonSupplyUS: "long spout bonsai watering can brass rose",
    amazonSupplyLabel: "Regadera Cuello Largo Roseta Fina",
  },
];

export interface SubstrateFormulaResult {
  mix: { name: string; pct: number; liters: number; color: string }[];
  grainSize: string;
  potLengthCm: [number, number];
  potDepthCm: [number, number];
  potShape: string;
  potFinish: string;
  wireGaugeMm: string;
  meshSpec: string;
  soilVolumeLiters: number;
  expertNotes: string[];
  amazonPotQueryES: string;
  amazonPotQueryUS: string;
  amazonSoilQueryES: string;
  amazonSoilQueryUS: string;
}

export function calculatePotAndSubstrate(params: {
  group: BotanicalGroupId;
  stage: "engorde" | "mantenimiento" | "exposicion";
  climate: "seco" | "templado" | "humedo";
  treeHeightCm: number;
  trunkDiameterCm: number;
  style: "moyogi" | "shakan" | "kengai" | "bunjin" | "bosque";
}): SubstrateFormulaResult {
  const { group, stage, climate, treeHeightCm, trunkDiameterCm, style } = params;

  // Base mineral ratios by botanical group
  let akadama = 70;
  let kiryuzuna = 0;
  let pomice = 30;
  let kanuma = 0;
  let volcanica = 0;

  if (group === "conifera") {
    akadama = 40;
    kiryuzuna = 40;
    pomice = 20;
  } else if (group === "acidofila") {
    kanuma = 85;
    akadama = 15;
    pomice = 0;
  } else if (group === "tropical") {
    akadama = 60;
    pomice = 30;
    volcanica = 10;
  } else if (group === "mediterraneo") {
    akadama = 50;
    pomice = 30;
    volcanica = 20;
  } else {
    // caduco
    akadama = 70;
    pomice = 30;
  }

  // Climate adjustments
  if (climate === "seco") {
    if (group === "acidofila") {
      kanuma = 90;
      akadama = 10;
    } else {
      akadama = Math.min(80, akadama + 10);
      if (pomice >= 10) pomice -= 10;
      else if (kiryuzuna >= 10) kiryuzuna -= 10;
    }
  } else if (climate === "humedo") {
    if (group === "acidofila") {
      kanuma = 80;
      pomice = 20;
      akadama = 0;
    } else {
      akadama = Math.max(30, akadama - 15);
      pomice += 10;
      volcanica += 5;
    }
  }

  // Stage adjustments (pre-bonsai fattening prioritizes maximum aeration with Pumice/Lava)
  if (stage === "engorde" && group !== "acidofila") {
    akadama = Math.max(30, akadama - 10);
    pomice += 10;
  }

  // Normalize to 100%
  const rawList = [
    { name: "Akadama Ibaraki", pct: akadama, color: "#7a4a00" },
    { name: "Kiryuzuna", pct: kiryuzuna, color: "#c8101a" },
    { name: "Pómice / Piedra Pómez", pct: pomice, color: "#6c625b" },
    { name: "Kanuma (pH Ácido)", pct: kanuma, color: "#c49a3a" },
    { name: "Grava Volcánica", pct: volcanica, color: "#100d0c" },
  ].filter((x) => x.pct > 0);

  // Pot dimensions (Japanese classic proportions)
  let minLen = Math.max(10, Math.round(treeHeightCm * 0.62));
  let maxLen = Math.max(12, Math.round(treeHeightCm * 0.72));
  let minDepth = Math.max(3.5, Number((trunkDiameterCm * 1.0).toFixed(1)));
  let maxDepth = Math.max(4.5, Number((trunkDiameterCm * 1.4).toFixed(1)));
  let potShape = "Ovalada o Rectangular con esquinas suavizadas";

  if (style === "kengai") {
    minLen = Math.max(10, Math.round(treeHeightCm * 0.34));
    maxLen = Math.max(13, Math.round(treeHeightCm * 0.44));
    minDepth = Math.max(14, Math.round(treeHeightCm * 0.48));
    maxDepth = Math.max(18, Math.round(treeHeightCm * 0.62));
    potShape = "Cascada profunda (Kengai) cuadrada, hexagonal o redonda";
  } else if (style === "bunjin") {
    minLen = Math.max(10, Math.round(treeHeightCm * 0.38));
    maxLen = Math.max(14, Math.round(treeHeightCm * 0.48));
    minDepth = Math.max(3, Number((trunkDiameterCm * 0.9).toFixed(1)));
    maxDepth = Math.max(4.5, Number((trunkDiameterCm * 1.2).toFixed(1)));
    potShape = "Redonda baja o tambor artesanal poco profundo";
  } else if (style === "bosque") {
    minLen = Math.max(24, Math.round(treeHeightCm * 0.85));
    maxLen = Math.max(30, Math.round(treeHeightCm * 1.05));
    minDepth = 2.5;
    maxDepth = 4.5;
    potShape = "Bandeja ovalada muy plana o laja de piedra natural";
  } else if (style === "shakan") {
    potShape = "Rectangular robusta que contrapese visualmente la inclinación";
  }

  let potFinish =
    group === "conifera"
      ? "Gres sin esmaltar (Yixing o Tokoname marrón oscuro / arcilla roja) para realzar la corteza."
      : group === "acidofila" || group === "caduco"
        ? "Cerámica esmaltada azul cobalto, celadón o crema suave que contraste con el follaje y flor."
        : "Cerámica esmaltada sobria (azul cobalto, verde musgo o gris grafito) con buen drenaje.";

  if (stage === "engorde") {
    potFinish =
      "Maceta de entrenamiento plástica/mica amplia o colador de engorde transpirable (prioriza volumen radicular antes que estética).";
  }

  const avgLen = (minLen + maxLen) / 2;
  const avgWidth = style === "kengai" || style === "bunjin" ? avgLen : avgLen * 0.72;
  const avgDepth = (minDepth + maxDepth) / 2;
  const soilVolumeLiters = Math.max(
    0.6,
    Number(((avgLen * avgWidth * avgDepth * 0.88) / 1000).toFixed(1))
  );

  const grainSize =
    treeHeightCm <= 20
      ? "Grano Fino Shohin (1–3 mm) tamizado sin polvo"
      : treeHeightCm <= 45
        ? "Grano Medio Estándar (3–6 mm) + capa drenaje 5–7 mm"
        : "Grano Grueso Omono (5–8 mm) para máxima oxigenación";

  const wireGaugeMm =
    treeHeightCm <= 20
      ? "1.5 mm (aluminio anodizado de anclaje)"
      : treeHeightCm <= 45
        ? "2.0 mm (aluminio anodizado de anclaje)"
        : "2.5 – 3.0 mm (doble anclaje en cruz)";

  const meshSpec =
    treeHeightCm <= 20
      ? "Rejilla plástica 1.5–2 mm fijada con horquilla de alambre"
      : "Rejilla plástica 3 mm sobre cada agujero de drenaje";

  const mix = rawList.map((item) => ({
    ...item,
    liters: Number(((soilVolumeLiters * item.pct) / 100).toFixed(2)),
  }));

  const expertNotes = [
    "Tamiza SIEMPRE el sustrato en seco antes de mezclar para eliminar el polvo fino que forma barro y pudre las raíces.",
    `Reserva al menos ${(soilVolumeLiters * 1.25).toFixed(1)} L totales de mezcla preparada para compactar bien con palillo de bambú sin bolsas de aire.`,
    stage === "engorde"
      ? "En fase de engorde, no cortes más del 25% de raíces finas y usa abono orgánico sólido desde que veas brotación activa."
      : "Ancla firmemente el cepellón a los agujeros de drenaje con alambre de aluminio para evitar que el viento rompa las nuevas raicillas.",
  ];

  const amazonPotQueryES =
    stage === "engorde"
      ? "maceta entrenamiento bonsai plastico mica"
      : style === "kengai"
        ? "maceta bonsai cascada kengai ceramica"
        : group === "conifera"
          ? "maceta bonsai yixing sin esmaltar rectangular"
          : "maceta bonsai ceramica esmaltada ovalada azul";

  const amazonPotQueryUS =
    stage === "engorde"
      ? "bonsai training pot mica plastic"
      : style === "kengai"
        ? "cascade bonsai pot deep ceramic"
        : group === "conifera"
          ? "yixing unglazed bonsai pot rectangular"
          : "glazed ceramic bonsai pot oval cobalt blue";

  const amazonSoilQueryES =
    group === "acidofila"
      ? "sustrato kanuma bonsai japones"
      : group === "conifera"
        ? "akadama ibaraki kiryuzuna bonsai"
        : "akadama ibaraki hard quality bonsai sustrato";

  const amazonSoilQueryUS =
    group === "acidofila"
      ? "kanuma bonsai soil japan"
      : group === "conifera"
        ? "ibaraki akadama kiryuzuna bonsai soil"
        : "ibaraki akadama hard quality bonsai soil";

  return {
    mix,
    grainSize,
    potLengthCm: [minLen, maxLen],
    potDepthCm: [minDepth, maxDepth],
    potShape,
    potFinish,
    wireGaugeMm,
    meshSpec,
    soilVolumeLiters,
    expertNotes,
    amazonPotQueryES,
    amazonPotQueryUS,
    amazonSoilQueryES,
    amazonSoilQueryUS,
  };
}
