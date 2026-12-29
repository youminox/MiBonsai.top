import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial`,
  description: `Conoce la metodología editorial de ${SITE_DOMAIN}: cómo investigamos y evaluamos herramientas japonesas, sustratos volcánicos, abonos y bonsáis disponibles en Amazon.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="ravel-h mt-4 text-4xl text-white sm:text-6xl">
            Cómo investigamos y evaluamos en {SITE_DOMAIN}.
          </h1>
          <p className="mt-4 text-base text-[#ece0d8]/80">
            Guías prácticas basadas en fisiología vegetal real, especificaciones metalúrgicas
            verificables y disponibilidad contrastada en Amazon España y USA/Latinoamérica.
          </p>
        </header>

        <div className="space-y-7 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 text-[17px] leading-[1.7] text-[#100d0c]/90 shadow-sm sm:p-10">
          <section className="space-y-3">
            <h2 className="ravel-h text-3xl">Nuestra misión botánica y práctica.</h2>
            <p>
              <strong>{SITE_DOMAIN}</strong> es una publicación independiente en español fundada por{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-black text-[#c8101a] underline">
                {LEGAL_OWNER.name}
              </Link>{" "}
              (Lima, Perú) dedicada exclusivamente al cultivo, estética y equipamiento del arte del
              bonsái. Escribimos tanto para quien acaba de recibir su primer Ficus u Olmo chino como
              para aficionados avanzados que trabajan pinos, arces japoneses y azaleas Satsuki.
            </p>
          </section>

          <section className="space-y-3 border-t border-[#100d0c]/10 pt-6">
            <h2 className="ravel-h text-3xl">Cómo evaluamos cada producto de Amazon.</h2>
            <ul className="space-y-2.5 text-base">
              <li>
                <strong>1. Verificación de fabricante y materiales reales:</strong> distinguimos el
                acero al carbono japonés (S58C, Yasugi) frente al acero inoxidable (`4Cr13MoV`,
                `3Cr13`), la dureza de cocción de la Akadama Ibaraki Hard Quality y los valores NPK
                reales de abonos orgánicos como Biogold y Hanagokoro.
              </li>
              <li>
                <strong>2. Cero maletines genéricos de baja calidad:</strong> advertimos
                abiertamente cuándo un set económico aplasta ramas o cuándo una tierra comercial con
                demasiada turba necesita mezclarse con piedra pómez.
              </li>
              <li>
                <strong>3. Cobertura para España y Latinoamérica:</strong> adaptamos los enlaces
                afiliados a Amazon España y Amazon USA/Latam, y ajustamos los calendarios
                fenológicos tanto al Hemisferio Norte como al Hemisferio Sur.
              </li>
            </ul>
          </section>

          <section className="space-y-3 border-t border-[#100d0c]/10 pt-6">
            <h2 className="ravel-h text-3xl">Contacto y correcciones.</h2>
            <p>
              Si detectas un cambio de stock, una actualización técnica o quieres sugerir una especie
              para nuestro calendario, escríbenos a{" "}
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="font-black text-[#0a2a9c] underline"
              >
                {LEGAL_OWNER.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
