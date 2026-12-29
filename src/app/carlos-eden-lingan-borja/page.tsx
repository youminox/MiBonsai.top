import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}) — Propietario y Fundador`,
  description: `Perfil oficial y declaración de titularidad de ${LEGAL_OWNER.name} (${LEGAL_OWNER.shortName}), fundador y responsable editorial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    title: `${LEGAL_OWNER.name} — Propietario de ${SITE_DOMAIN}`,
    description: `Responsable editorial y fundador de ${SITE_DOMAIN}, guía independiente en español de cultivo de bonsáis.`,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: LEGAL_OWNER.shortName,
      email: `mailto:${LEGAL_OWNER.email}`,
      homeLocation: {
        "@type": "Place",
        name: LEGAL_OWNER.address,
      },
      url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      sameAs: [LEGAL_OWNER.officialSite],
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
        <div className="wrap max-w-4xl space-y-10">
          <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
            <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Propietario Legal y Responsable Editorial
            </span>
            <h1
              className="mt-5 font-black tracking-[-0.05em] text-white"
              style={{ fontSize: "clamp(34px, 5.2vw, 62px)", lineHeight: 0.94 }}
            >
              {LEGAL_OWNER.name}.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#ece0d8]/82">
              Fundador, propietario legal y responsable editorial de <strong>{SITE_DOMAIN}</strong>,
              con domicilio en {LEGAL_OWNER.address}. Esta página acredita con total claridad la
              titularidad, autoría y compromiso de transparencia del proyecto ante nuestros lectores,
              Google AdSense y el Programa de Afiliados de Amazon.
            </p>
          </header>

          <div className="space-y-8 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 shadow-sm sm:p-10">
            <section className="space-y-4">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Por qué creé {SITE_DOMAIN}: la visión editorial de Charlie Lingan.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Empezar a cuidar un primer bonsái o perfeccionar una colección madura suele generar
                frustración por consejos contradictorios: árboles de exterior vendidos como si
                fuesen de interior, sustratos de turba que asfixian las raíces, kits de herramientas
                baratas que desgarran la corteza y calendarios de poda pensados para un solo clima.
                Creé <strong>{SITE_DOMAIN}</strong> con un propósito muy claro y cercano: ayudar a
                principiantes y coleccionistas hispanohablantes a resolver sus dudas reales de riego,
                poda, trasplante y formación, y tomar mejores decisiones de compra mediante guías
                claras y comparativas honestas.
              </p>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Además de analizar herramientas japonesas, sustratos volcánicos, abonos orgánicos,
                macetas cerámicas y árboles disponibles en Amazon, hemos construido un{" "}
                <Link
                  href="/calendario-cuidados-bonsai/"
                  className="font-bold text-[#c8101a] underline"
                >
                  Calendario Interactivo de Cuidados
                </Link>{" "}
                y un{" "}
                <Link
                  href="/selector-macetas-sustratos/"
                  className="font-bold text-[#0a2a9c] underline"
                >
                  Selector de Macetas y Sustratos
                </Link>{" "}
                para que cada lector adapte las técnicas a su especie y clima local.
              </p>
            </section>

            <section className="space-y-4 border-t border-[#100d0c]/10 pt-8">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Trayectoria y respaldo empresarial.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Mi trabajo como emprendedor digital y responsable editorial se apoya en años de
                experiencia creando marcas, operaciones comerciales y plataformas especializadas de
                utilidad práctica. Como referencia profesional, he impulsado y desarrollado
                proyectos como <strong>You Minox</strong>, <strong>Venzzio</strong> y{" "}
                <strong>Proflimsa</strong>, trasladando a cada iniciativa el mismo nivel de rigor
                técnico, honestidad comercial y foco en el usuario.
              </p>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Si quieres conocer más sobre mi trayectoria, mis publicaciones o mis proyectos
                principales, puedes visitar mi web oficial en{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-black text-[#c8101a] underline decoration-2 underline-offset-4 hover:text-[#100d0c]"
                >
                  charlielingan.com
                </a>
                .
              </p>
            </section>

            <section className="space-y-4 border-t border-[#100d0c]/10 pt-8">
              <h2 className="ravel-h text-3xl sm:text-4xl">
                Contacto directo y compromiso con los lectores.
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#100d0c]/90">
                Si tienes dudas sobre el cultivo de tu bonsái, sugerencias de mejora o cualquier
                consulta editorial o legal relacionada con {SITE_DOMAIN}, puedes escribirme
                directamente al correo{" "}
                <a
                  href={`mailto:${LEGAL_OWNER.email}`}
                  className="font-black text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a]"
                >
                  {LEGAL_OWNER.email}
                </a>
                .
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Titular Legal
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.name}</p>
                </div>
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Domicilio
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.address}</p>
                </div>
                <div className="rounded-2xl bg-[#f5ede7] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    Correo Directo
                  </p>
                  <p className="mt-1 text-sm font-black text-[#100d0c]">{LEGAL_OWNER.email}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
