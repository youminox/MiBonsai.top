export const SITE_DOMAIN = "MiBonsai.top";
export const SITE_NAME = "MiBonsai.top";
export const SITE_URL = "https://mibonsai.top";
export const SITE_TAGLINE =
  "Guía Especializada en Cultivo de Bonsáis, Calendario Interactivo y Selector de Sustratos";
export const LAUNCH_DATE_ISO = "2026-12-29";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialSite: "https://charlielingan.com",
} as const;

export interface ClusterDefinition {
  id: string;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  icon: string;
}

export const CLUSTERS: ClusterDefinition[] = [
  {
    id: "herramientas-poda-bonsai",
    name: "Herramientas Japonesas, Poda y Madera Muerta",
    shortName: "Herramientas y Poda",
    description:
      "Análisis y comparativas de tijeras Satsuki y Ashinaga, podadoras cóncavas, vaciadoras esféricas, alicates Jin y kits de forja Wazakura Japan, TianBonsai, Ryuga y Kaneshin en Amazon.",
    accent: "#c8101a",
    icon: "✂️",
  },
  {
    id: "arboles-kits-bonsai",
    name: "Árboles Bonsái Vivos, Especies y Kits de Cultivo",
    shortName: "Árboles y Kits",
    description:
      "Guías de cultivo por especie y comparativas de bonsáis vivos Mistral Bonsai y Brussel's Bonsai (Ficus, Olmo, Carmona, Arce, Olivo, Enebro), kits de semillas y sets LEGO Botanicals.",
    accent: "#0a2a9c",
    icon: "🌳",
  },
  {
    id: "sustratos-tierras-bonsai",
    name: "Sustratos Japoneses, Akadama y Mezclas de Drenaje",
    shortName: "Sustratos y Akadama",
    description:
      "Akadama Ibaraki Hard Quality, Kiryuzuna, Kanuma, piedra pómez, grava volcánica, barro Keto, tamices triples de acero y mezclas técnicas drenantes para raíces oxigenadas.",
    accent: "#7a4a00",
    icon: "🪨",
  },
  {
    id: "macetas-accesorios-trasplante",
    name: "Macetas Cerámicas, Tornos Giratorios y Trasplante",
    shortName: "Macetas y Tornos",
    description:
      "Cerámica sin esmaltar Yixing, esmaltes estilo Tokoname, macetas cascada Kengai, bandejas de entrenamiento, coladores de engorde, rejillas de drenaje y tornos giratorios Heavy Duty.",
    accent: "#100d0c",
    icon: "🏺",
  },
  {
    id: "alambrado-modelado-cicatrizantes",
    name: "Alambres de Modelado, Tensores y Cicatrizantes",
    shortName: "Alambre y Sellado",
    description:
      "Alambre de aluminio anodizado japonés, cobre recocido, cortaalambres punta roma, dobladores mecánicos de tronco, rafia, pasta Kiyonal y masilla cicatrizante Cut Paste.",
    accent: "#c8101a",
    icon: "🌀",
  },
  {
    id: "abonos-fertilizantes-fitosanitarios",
    name: "Abonos Japoneses, Bioestimulantes y Control de Plagas",
    shortName: "Abonos y Salud",
    description:
      "Biogold Original, Hanagokoro, HB-101, Superthrive, Lombrico Bonsái, Bonsai Focus, polisulfuro de calcio (Líquido de Jin), aceite de Neem, jabón potásico y diagnóstico fitosanitario.",
    accent: "#7a4a00",
    icon: "🧪",
  },
  {
    id: "riego-iluminacion-clima-bonsai",
    name: "Riego de Precisión, Luces LED e Invernadero",
    shortName: "Riego y Clima",
    description:
      "Regaderas de cuello largo con roseta fina de latón (Haws, Takagi), micro-riego de vacaciones Gardena, lámparas LED de espectro completo SANSI y Spider Farmer, mallas de sombreo y humedad.",
    accent: "#0a2a9c",
    icon: "💧",
  },
  {
    id: "libros-formacion-regalos-bonsai",
    name: "Libros Maestros, Estética Zen y Regalos Bonsái",
    shortName: "Libros y Estética",
    description:
      "Obras de referencia en español (Peter Warren, John Naka, Wolfgang Kawollek), estuches enrollables de lona encerada, delantales de taller, escobillas Shuro Houki y accesorios Tokonoma.",
    accent: "#100d0c",
    icon: "📚",
  },
];

export function getClusterById(id: string): ClusterDefinition | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
