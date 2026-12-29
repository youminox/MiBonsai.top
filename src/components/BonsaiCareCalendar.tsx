"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BONSAI_SPECIES,
  CLIMATE_ZONES,
  MONTHS_ES,
  type ClimateZoneId,
  type HemisphereId,
} from "@/lib/bonsai-tools-data";
import AmazonButton from "@/components/AmazonButton";

interface BonsaiCareCalendarProps {
  publishedSlugs?: string[];
  compactHeader?: boolean;
}

function getSeasonName(phenoMonth: number): string {
  if (phenoMonth >= 3 && phenoMonth <= 5) return "Primavera";
  if (phenoMonth >= 6 && phenoMonth <= 8) return "Verano";
  if (phenoMonth >= 9 && phenoMonth <= 11) return "Otoño";
  return "Invierno";
}

export default function BonsaiCareCalendar({
  publishedSlugs = [],
  compactHeader = false,
}: BonsaiCareCalendarProps) {
  const [speciesId, setSpeciesId] = useState<string>("ficus-retusa");
  const [climateId, setClimateId] = useState<ClimateZoneId>("mediterraneo");
  const [hemisphere, setHemisphere] = useState<HemisphereId>("norte");
  const [monthIdx, setMonthIdx] = useState<number>(3); // Abril por defecto (0-indexed)

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const species = useMemo(
    () => BONSAI_SPECIES.find((s) => s.id === speciesId) || BONSAI_SPECIES[0],
    [speciesId]
  );

  const climate = useMemo(
    () => CLIMATE_ZONES.find((c) => c.id === climateId) || CLIMATE_ZONES[0],
    [climateId]
  );

  // Phenological month (1..12) shifted +6 months for Southern Hemisphere
  const phenoMonth = useMemo(() => {
    const calendarMonth = monthIdx + 1;
    if (hemisphere === "norte") return calendarMonth;
    return ((calendarMonth + 5) % 12) + 1;
  }, [monthIdx, hemisphere]);

  const seasonLabel = getSeasonName(phenoMonth);

  const monthlyStatus = useMemo(() => {
    const canRepot = species.repotMonthsNorth.includes(phenoMonth);
    const canPruneStructural = species.pruneStructuralMonthsNorth.includes(phenoMonth);
    const canPinch = species.pinchMonthsNorth.includes(phenoMonth);
    const canWire = species.wireMonthsNorth.includes(phenoMonth);
    const fertHeavy = species.fertilizeHeavyMonthsNorth.includes(phenoMonth);
    const fertLight = species.fertilizeLightMonthsNorth.includes(phenoMonth);

    const isSummer = phenoMonth >= 6 && phenoMonth <= 8;
    const isWinter = phenoMonth === 12 || phenoMonth <= 2;

    const wateringText = isSummer
      ? species.summerWatering
      : isWinter
        ? species.winterWatering
        : "Riega a fondo con roseta fina cuando la capa superior de Akadama cambie a tono claro.";

    const fertText = fertHeavy
      ? "Abonado completo (orgánico sólido Biogold/Hanagokoro o líquido equilibrado cada 15 días)."
      : fertLight
        ? "Abonado suave de transición o fórmula baja en nitrógeno (PK) si el árbol está sano."
        : "Pausa de abonado: el árbol está en reposo o estrés térmico extremo.";

    const tasks: {
      title: string;
      status: "Óptimo" | "Permitido" | "Evitar";
      detail: string;
    }[] = [
      {
        title: "Trasplante y poda de raíces",
        status: canRepot ? "Óptimo" : "Evitar",
        detail: canRepot
          ? `Ventana ideal para ${species.name}. Sustrato base: ${species.substrateSummary}.`
          : `Fuera de época para ${species.name}. Solo trasplante de emergencia sin tocar el cepellón.`,
      },
      {
        title: "Poda estructural (ramas gruesas)",
        status: canPruneStructural ? "Óptimo" : "Evitar",
        detail: canPruneStructural
          ? "Buen momento para definir estructura principal y sellar cortes con pasta Kiyonal o Cut Paste."
          : "Evita cortes estructurales severos ahora; reserva la poda fuerte para su ventana de vigor.",
      },
      {
        title: "Pinzado de mantenimiento",
        status: canPinch ? "Óptimo" : "Evitar",
        detail: canPinch
          ? "Recorta brotes nuevos alargados con tijera fina para compactar la copa y densificar hojas."
          : "Deja descansar el follaje sin pinzar para no agotar reservas de la temporada.",
      },
      {
        title: "Alambrado y modelado",
        status: canWire ? "Óptimo" : "Permitido",
        detail: canWire
          ? "Ramas flexibles y buen margen de fijación; revisa cada 4–6 semanas que el alambre no se clave."
          : "Solo ajustes suaves; vigila que la corteza no se marque con el engorde rápido o el frío.",
      },
    ];

    return { wateringText, fertText, tasks, isSummer, isWinter, canRepot };
  }, [species, phenoMonth]);

  return (
    <section
      id="calendario"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Herramienta Interactiva · 15 Especies × 5 Climas
          </span>
          {compactHeader ? (
            <h1 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Calendario interactivo de cuidados de bonsái.
            </h1>
          ) : (
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Calendario interactivo de cuidados.
            </h2>
          )}
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            Selecciona tu especie, tu zona climática, el hemisferio (España/México o Cono Sur) y el
            mes actual para conocer exactamente cuándo regar, abonar, podar, alambrar o trasplantar
            sin poner en riesgo tu árbol.
          </p>
        </div>

        {/* Control Panel */}
        <div className="mt-8 rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <label
                htmlFor="bonsai-species-select"
                className="block font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/70"
              >
                1. Especie de bonsái
              </label>
              <select
                id="bonsai-species-select"
                value={speciesId}
                onChange={(e) => setSpeciesId(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
              >
                {BONSAI_SPECIES.map((sp) => (
                  <option key={sp.id} value={sp.id}>
                    {sp.name} ({sp.scientificName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="bonsai-climate-select"
                className="block font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/70"
              >
                2. Clima local
              </label>
              <select
                id="bonsai-climate-select"
                value={climateId}
                onChange={(e) => setClimateId(e.target.value as ClimateZoneId)}
                className="mt-2 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
              >
                {CLIMATE_ZONES.map((cl) => (
                  <option key={cl.id} value={cl.id}>
                    {cl.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/70">
                3. Hemisferio (estaciones)
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setHemisphere("norte")}
                  className={`rounded-2xl px-3 py-3 text-xs font-black transition-colors ${
                    hemisphere === "norte"
                      ? "bg-[#100d0c] text-[#ece0d8]"
                      : "border border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]"
                  }`}
                >
                  🌍 Norte (ES / MX)
                </button>
                <button
                  type="button"
                  onClick={() => setHemisphere("sur")}
                  className={`rounded-2xl px-3 py-3 text-xs font-black transition-colors ${
                    hemisphere === "sur"
                      ? "bg-[#100d0c] text-[#ece0d8]"
                      : "border border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c]"
                  }`}
                >
                  🌎 Sur (PE / CL / AR)
                </button>
              </div>
            </div>
          </div>

          {/* 12 Month Selector Pills */}
          <div className="mt-6 border-t border-[#100d0c]/10 pt-5">
            <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#100d0c]/70">
              4. Mes de consulta ({MONTHS_ES[monthIdx]} · Estación biológica: {seasonLabel})
            </span>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12">
              {MONTHS_ES.map((mName, idx) => {
                const mPheno = hemisphere === "norte" ? idx + 1 : ((idx + 6) % 12) + 1;
                const isRepot = species.repotMonthsNorth.includes(mPheno);
                return (
                  <button
                    key={mName}
                    type="button"
                    onClick={() => setMonthIdx(idx)}
                    className={`relative rounded-xl px-2 py-2.5 text-xs font-black transition-all ${
                      monthIdx === idx
                        ? "bg-[#c8101a] text-white shadow-md"
                        : "border border-[#100d0c]/12 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]"
                    }`}
                  >
                    {mName.slice(0, 3)}
                    {isRepot && (
                      <span
                        title="Mes óptimo de trasplante"
                        className={`ml-1 inline-block h-1.5 w-1.5 rounded-full ${
                          monthIdx === idx ? "bg-white" : "bg-[#0a2a9c]"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Dashboard */}
          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            {/* Species Snapshot Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#100d0c] p-6 text-[#ece0d8] lg:col-span-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#c8101a] px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                    {seasonLabel} · {MONTHS_ES[monthIdx]}
                  </span>
                  <span className="rounded-full bg-white/12 px-3 py-0.5 font-mono text-[10px] font-bold text-[#ece0d8]">
                    {species.difficulty}
                  </span>
                </div>
                <h3 className="text-2xl font-black tracking-tight text-white">{species.name}</h3>
                <p className="font-mono text-xs text-[#ece0d8]/70">
                  {species.scientificName} · {species.location}
                </p>

                <div className="space-y-2 border-t border-white/12 pt-3 text-xs leading-relaxed text-[#ece0d8]/85">
                  <p>
                    <strong className="text-white">Sustrato ideal:</strong>{" "}
                    {species.substrateSummary}
                  </p>
                  <p>
                    <strong className="text-white">Mínima invernal segura:</strong>{" "}
                    {species.winterMinTempC} °C
                  </p>
                  <p>
                    <strong className="text-white">Ajuste clima {climate.id}:</strong>{" "}
                    {climate.wateringAdjustment}
                  </p>
                  <p className="rounded-xl bg-white/10 p-3 text-[#ffccd0]">
                    <strong>Consejo clave:</strong> {species.keyTip}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-white/12 pt-4">
                <AmazonButton
                  queryES={species.amazonSupplyES}
                  queryUS={species.amazonSupplyUS}
                  label={species.amazonSupplyLabel}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                />
                {publishedSet.has(species.careGuideSlug) && (
                  <Link
                    href={`/${species.careGuideSlug}/`}
                    className="block text-center font-mono text-xs font-bold text-[#ece0d8] underline decoration-[#c8101a] underline-offset-4 hover:text-white"
                  >
                    Leer ficha completa de {species.name} →
                  </Link>
                )}
              </div>
            </div>

            {/* Monthly Operations Grid */}
            <div className="space-y-4 lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#0a2a9c]/20 bg-[#0a2a9c]/[0.04] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                    💧 Pauta de Riego ({MONTHS_ES[monthIdx]})
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#100d0c]/88">
                    {monthlyStatus.wateringText}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#7a4a00]/25 bg-[#7a4a00]/[0.05] p-5">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#7a4a00]">
                    🧪 Pauta de Abonado ({seasonLabel})
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#100d0c]/88">
                    {monthlyStatus.fertText}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {monthlyStatus.tasks.map((task) => (
                  <div
                    key={task.title}
                    className="rounded-2xl border border-[#100d0c]/12 bg-[#faf5f2] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-black text-[#100d0c]">{task.title}</p>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          task.status === "Óptimo"
                            ? "bg-[#0a2a9c] text-white"
                            : task.status === "Permitido"
                              ? "bg-[#7a4a00]/15 text-[#7a4a00]"
                              : "bg-[#c8101a]/12 text-[#c8101a]"
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/80">{task.detail}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#100d0c]/12 bg-white px-4 py-3 text-xs text-[#100d0c]/75">
                <strong>Alerta climática ({climate.label.split(" ")[0]}):</strong>{" "}
                {climate.frostAlert}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
