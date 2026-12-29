import type { Metadata } from "next";
import BonsaiPotSubstrateSelector from "@/components/BonsaiPotSubstrateSelector";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Selector Interactivo de Macetas y Sustratos para Bonsái (Akadama, Kiryuzuna, Kanuma)`,
  description:
    "Calcula la fórmula exacta de sustrato drenante en litros, la granulometría según tamaño Shohin o Chuhin y las medidas clásicas de maceta cerámica para tu bonsái.",
  alternates: { canonical: `${SITE_URL}/selector-macetas-sustratos/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/selector-macetas-sustratos/`,
    title: `Selector de Macetas y Sustratos para Bonsái | ${SITE_DOMAIN}`,
    description:
      "Calculadora de proporciones de Akadama Ibaraki, Kiryuzuna, Pómice y Kanuma junto con medidas exactas de maceta Yixing o esmaltada.",
  },
};

export default function SelectorMacetasSustratosPage() {
  return (
    <div className="pt-14">
      <BonsaiPotSubstrateSelector compactHeader />
    </div>
  );
}
