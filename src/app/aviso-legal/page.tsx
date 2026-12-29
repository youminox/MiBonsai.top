import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto`,
  description: `Datos identificativos del titular legal de ${SITE_DOMAIN}: ${LEGAL_OWNER.name}, ${LEGAL_OWNER.address}, ${LEGAL_OWNER.email}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="bg-[#ece0d8] pb-20 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-12">
          <h1 className="ravel-h text-4xl text-white sm:text-5xl">Aviso legal y contacto.</h1>
          <p className="mt-3 text-sm text-[#ece0d8]/75">
            Información oficial del titular de {SITE_DOMAIN}
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-7 text-base leading-relaxed text-[#100d0c]/88 shadow-sm sm:p-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#f5ede7] p-5">
              <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">
                Propietario Legal
              </p>
              <p className="mt-1 font-black text-[#100d0c]">{LEGAL_OWNER.name}</p>
            </div>
            <div className="rounded-2xl bg-[#f5ede7] p-5">
              <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">Domicilio</p>
              <p className="mt-1 font-black text-[#100d0c]">{LEGAL_OWNER.address}</p>
            </div>
            <div className="rounded-2xl bg-[#f5ede7] p-5">
              <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">Dominio</p>
              <p className="mt-1 font-black text-[#100d0c]">{SITE_DOMAIN}</p>
            </div>
            <div className="rounded-2xl bg-[#f5ede7] p-5">
              <p className="font-mono text-xs font-bold uppercase text-[#c8101a]">
                Correo Electrónico
              </p>
              <p className="mt-1 font-black text-[#0a2a9c]">
                <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
                  {LEGAL_OWNER.email}
                </a>
              </p>
            </div>
          </div>

          <p>
            Puedes conocer más sobre el titular y responsable editorial visitando la página oficial{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-black text-[#c8101a] underline"
            >
              {LEGAL_OWNER.name}
            </Link>
            . Para consultas editoriales, derechos de autor, protección de datos o colaboraciones,
            escribe directamente a{" "}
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
