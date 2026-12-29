import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon`,
  description: `Declaración de participación de ${SITE_DOMAIN} en el Programa de Afiliados de Amazon España y Amazon USA.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosAmazonPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <h1 className="ravel-h text-4xl text-white sm:text-5xl">
            Aviso de afiliados de Amazon.
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Cumplimiento del Acuerdo Operativo del Programa de Afiliados de Amazon
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 text-base leading-relaxed text-[#100d0c]/88 shadow-sm sm:p-10">
          <p className="rounded-2xl border-l-4 border-[#c8101a] bg-[#faf5f2] p-5 font-bold text-[#100d0c]">
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} (propiedad de {LEGAL_OWNER.name})
            obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </p>

          <p>
            <strong>{SITE_DOMAIN}</strong> participa en el Programa de Afiliados de Amazon EU
            (Amazon España) y Amazon Services LLC Associates Program (Amazon Estados Unidos y
            Latinoamérica), programas de publicidad diseñados para ofrecer a los sitios web un modo
            de obtener comisiones por publicidad mediante la inclusión de enlaces directos hacia{" "}
            <code>amazon.es</code> y <code>amazon.com</code>.
          </p>

          <p>
            El precio que pagas en Amazon es exactamente el mismo independientemente de si accedes a
            través de nuestros enlaces o directamente. Las comisiones nos permiten financiar el
            mantenimiento del sitio, el desarrollo de herramientas gratuitas como el Calendario de
            Cuidados y el Selector de Macetas y Sustratos, y la actualización constante de nuestras
            comparativas técnicas sin influir en la objetividad de nuestros análisis.
          </p>

          <p>
            Amazon y el logotipo de Amazon son marcas registradas de Amazon.com, Inc. o de sus
            sociedades afiliadas. Para consultas relacionadas con este aviso, escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
