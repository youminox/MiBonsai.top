import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones`,
  description: `Términos y condiciones de uso del sitio web ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <h1 className="ravel-h text-4xl text-white sm:text-5xl">Términos y condiciones.</h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Sitio web propiedad de {LEGAL_OWNER.name} · {LEGAL_OWNER.address}
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 text-base leading-relaxed text-[#100d0c]/88 shadow-sm sm:p-10">
          <p>
            El acceso y navegación por <strong>{SITE_DOMAIN}</strong> implica la aceptación de los
            presentes términos y condiciones de uso. Este portal es propiedad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo
            electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="ravel-h pt-2 text-2xl">1. Naturaleza informativa y hortícola.</h2>
          <p>
            Las guías de cultivo, calendarios de cuidados, fórmulas de sustratos y recomendaciones
            fitosanitarias publicadas en {SITE_DOMAIN} tienen carácter divulgativo y orientativo. El
            desarrollo de cada árbol vivo depende de factores microclimáticos, calidad local del agua
            y estado sanitario particular.
          </p>

          <h2 className="ravel-h pt-2 text-2xl">2. Precios y disponibilidad en Amazon.</h2>
          <p>
            {SITE_DOMAIN} no vende productos directamente ni gestiona envíos ni garantías. Los
            precios orientativos y especificaciones pueden variar en Amazon España y Amazon USA; el
            importe definitivo aplicable es siempre el mostrado en la ficha oficial de Amazon en el
            momento de la compra.
          </p>

          <h2 className="ravel-h pt-2 text-2xl">3. Propiedad intelectual.</h2>
          <p>
            Todos los textos, herramientas interactivas, ilustraciones originales y código fuente de{" "}
            {SITE_DOMAIN} pertenecen a {LEGAL_OWNER.name}. Queda prohibida su reproducción total o
            parcial sin autorización previa por escrito.
          </p>
        </div>
      </div>
    </section>
  );
}
