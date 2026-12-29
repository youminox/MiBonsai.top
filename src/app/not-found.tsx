import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#ece0d8] px-6 py-32">
      <div className="max-w-xl rounded-[2rem] border border-[#100d0c]/15 bg-white p-10 text-center shadow-sm">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Error 404 · MiBonsai.top
        </p>
        <h1 className="ravel-h mt-4 text-5xl sm:text-6xl">Rama no encontrada.</h1>
        <p className="mt-4 text-base text-[#100d0c]/80">
          La página o guía que buscas no existe o fue movida. Puedes volver al inicio, explorar el
          calendario de cuidados o calcular tu mezcla de sustratos.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn">
            Volver al inicio
          </Link>
          <Link
            href="/calendario-cuidados-bonsai/"
            className="inline-flex min-h-[56px] items-center rounded-full border border-[#100d0c]/20 px-6 text-base font-black text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
          >
            Calendario Bonsái
          </Link>
        </div>
      </div>
    </section>
  );
}
