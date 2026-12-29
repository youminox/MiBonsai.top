import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad`,
  description: `Política de privacidad y tratamiento de datos personales de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <h1 className="ravel-h text-4xl text-white sm:text-5xl">Política de privacidad.</h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.address} · {LEGAL_OWNER.email}
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 text-base leading-relaxed text-[#100d0c]/88 shadow-sm sm:p-10">
          <p>
            En <strong>{SITE_DOMAIN}</strong>, sitio web propiedad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address} y con correo
            electrónico{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0a2a9c] underline">
              {LEGAL_OWNER.email}
            </a>
            , respetamos la privacidad de nuestros visitantes y cumplimos con las normativas
            vigentes sobre protección de datos y transparencia digital.
          </p>

          <h2 className="ravel-h pt-2 text-2xl">1. Datos recopilados y finalidad.</h2>
          <p>
            Este sitio web no solicita registro obligatorio ni almacena datos bancarios. Únicamente
            pueden tratarse datos técnicos anónimos de navegación (preferencia local de tienda
            Amazon ES/US guardada en el navegador, mensajes enviados voluntariamente al asistente de
            chat para resolver dudas sobre bonsáis y métricas agregadas de clics hacia productos de
            Amazon).
          </p>

          <h2 className="ravel-h pt-2 text-2xl">2. Publicidad de Google AdSense y Cookies.</h2>
          <p>
            {SITE_DOMAIN} utiliza Google AdSense para mostrar anuncios relevantes. Proveedores
            terceros, incluido Google, utilizan cookies para mostrar anuncios en función de las
            visitas previas del usuario a este u otros sitios web. Puedes gestionar o desactivar la
            publicidad personalizada desde la Configuración de Anuncios de Google.
          </p>

          <h2 className="ravel-h pt-2 text-2xl">3. Enlaces externos y Amazon Afiliados.</h2>
          <p>
            Nuestros artículos contienen enlaces salientes hacia Amazon España (`amazon.es`) y
            Amazon Estados Unidos (`amazon.com`). Al hacer clic en dichos enlaces, el usuario
            abandona {SITE_DOMAIN} y pasa a regirse por la política de privacidad y cookies de
            Amazon.
          </p>

          <h2 className="ravel-h pt-2 text-2xl">4. Derechos del usuario.</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión u oposición escribiendo
            directamente a{" "}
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
