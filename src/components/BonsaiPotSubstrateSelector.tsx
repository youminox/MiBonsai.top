"use client";

import { useMemo, useState } from "react";
import {
  calculatePotAndSubstrate,
  type BotanicalGroupId,
} from "@/lib/bonsai-tools-data";
import AmazonButton from "@/components/AmazonButton";

interface BonsaiPotSubstrateSelectorProps {
  compactHeader?: boolean;
}

export default function BonsaiPotSubstrateSelector({
  compactHeader = false,
}: BonsaiPotSubstrateSelectorProps) {
  const [group, setGroup] = useState<BotanicalGroupId>("caduco");
  const [stage, setStage] = useState<"engorde" | "mantenimiento" | "exposicion">("mantenimiento");
  const [climate, setClimate] = useState<"seco" | "templado" | "humedo">("templado");
  const [style, setStyle] = useState<"moyogi" | "shakan" | "kengai" | "bunjin" | "bosque">("moyogi");
  const [treeHeightCm, setTreeHeightCm] = useState<number>(30);
  const [trunkDiameterCm, setTrunkDiameterCm] = useState<number>(4);

  const result = useMemo(
    () =>
      calculatePotAndSubstrate({
        group,
        stage,
        climate,
        treeHeightCm,
        trunkDiameterCm,
        style,
      }),
    [group, stage, climate, treeHeightCm, trunkDiameterCm, style]
  );

  return (
    <section
      id="selector"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Calculadora Botánica · Proporciones Japonesas
          </span>
          {compactHeader ? (
            <h1 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Selector de macetas y sustratos para bonsái.
            </h1>
          ) : (
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Selector de macetas y sustratos.
            </h2>
          )}
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            Introduce el grupo botánico, el clima, la fase de cultivo y las medidas de tu árbol para
            obtener la mezcla exacta de Akadama, Kiryuzuna, Pómice o Kanuma en litros, la
            granulometría de tamizado y las medidas clásicas de maceta.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Inputs Panel */}
          <div className="space-y-5 rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <label
                htmlFor="sel-group"
                className="block font-mono text-xs font-bold uppercase text-[#100d0c]/70"
              >
                Grupo de especie
              </label>
              <select
                id="sel-group"
                value={group}
                onChange={(e) => setGroup(e.target.value as BotanicalGroupId)}
                className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-3 text-sm font-bold text-[#100d0c] focus:border-[#c8101a] focus:outline-none"
              >
                <option value="caduco">Caducos (Arce, Olmo, Zelkova, Manzano)</option>
                <option value="conifera">Coníferas (Pino Negro, Enebro / Junípero)</option>
                <option value="tropical">Tropicales de Interior (Ficus, Carmona, Serissa)</option>
                <option value="acidofila">Acidófilas (Azalea Satsuki, Camelia, Gardenia)</option>
                <option value="mediterraneo">Mediterráneos y Frutales (Olivo, Granado, Buganvilla)</option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sel-stage"
                  className="block font-mono text-xs font-bold uppercase text-[#100d0c]/70"
                >
                  Fase de cultivo
                </label>
                <select
                  id="sel-stage"
                  value={stage}
                  onChange={(e) =>
                    setStage(e.target.value as "engorde" | "mantenimiento" | "exposicion")
                  }
                  className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-3 py-2.5 text-sm font-bold text-[#100d0c]"
                >
                  <option value="engorde">Prebonsái / Engorde</option>
                  <option value="mantenimiento">Mantenimiento</option>
                  <option value="exposicion">Árbol Maduro / Exposición</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="sel-climate"
                  className="block font-mono text-xs font-bold uppercase text-[#100d0c]/70"
                >
                  Humedad del clima
                </label>
                <select
                  id="sel-climate"
                  value={climate}
                  onChange={(e) => setClimate(e.target.value as "seco" | "templado" | "humedo")}
                  className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-3 py-2.5 text-sm font-bold text-[#100d0c]"
                >
                  <option value="seco">Seco / Caluroso</option>
                  <option value="templado">Templado medio</option>
                  <option value="humedo">Húmedo / Lluvioso</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="sel-style"
                className="block font-mono text-xs font-bold uppercase text-[#100d0c]/70"
              >
                Estilo del bonsái
              </label>
              <select
                id="sel-style"
                value={style}
                onChange={(e) =>
                  setStyle(
                    e.target.value as "moyogi" | "shakan" | "kengai" | "bunjin" | "bosque"
                  )
                }
                className="mt-1.5 w-full rounded-2xl border border-[#100d0c]/20 bg-[#faf5f2] px-4 py-2.5 text-sm font-bold text-[#100d0c]"
              >
                <option value="moyogi">Moyogi / Chokkan (Vertical informal o formal)</option>
                <option value="shakan">Shakan (Inclinado / Azotado por el viento)</option>
                <option value="kengai">Kengai (Cascada o Semicascada)</option>
                <option value="bunjin">Bunjin (Literati esbelto)</option>
                <option value="bosque">Yose-ue (Bosque en bandeja o laja)</option>
              </select>
            </div>

            <div className="space-y-4 border-t border-[#100d0c]/10 pt-4">
              <div>
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <label htmlFor="sel-height" className="uppercase text-[#100d0c]/70">
                    Altura del árbol (sin maceta)
                  </label>
                  <span className="text-[#c8101a]">{treeHeightCm} cm</span>
                </div>
                <input
                  id="sel-height"
                  type="range"
                  min={12}
                  max={75}
                  step={1}
                  value={treeHeightCm}
                  onChange={(e) => setTreeHeightCm(Number(e.target.value))}
                  className="mt-2 w-full accent-[#c8101a]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <label htmlFor="sel-trunk" className="uppercase text-[#100d0c]/70">
                    Grosor del tronco en la base (Nebari)
                  </label>
                  <span className="text-[#0a2a9c]">{trunkDiameterCm} cm</span>
                </div>
                <input
                  id="sel-trunk"
                  type="range"
                  min={1.5}
                  max={12}
                  step={0.5}
                  value={trunkDiameterCm}
                  onChange={(e) => setTrunkDiameterCm(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0a2a9c]"
                />
              </div>
            </div>
          </div>

          {/* Calculated Output Panel */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {/* Substrate Proportion Bar */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-2xl font-black tracking-tight text-[#100d0c]">
                  Fórmula exacta de sustrato ({result.soilVolumeLiters} L estimados)
                </h3>
                <span className="rounded-full bg-[#7a4a00]/12 px-3 py-1 font-mono text-xs font-bold text-[#7a4a00]">
                  {result.grainSize}
                </span>
              </div>

              {/* Visual stacked bar */}
              <div className="mt-4 flex h-5 w-full overflow-hidden rounded-full bg-[#ece0d8]">
                {result.mix.map((part) => (
                  <div
                    key={part.name}
                    style={{ width: `${part.pct}%`, backgroundColor: part.color }}
                    title={`${part.name}: ${part.pct}%`}
                  />
                ))}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {result.mix.map((part) => (
                  <div
                    key={part.name}
                    className="rounded-2xl border border-[#100d0c]/10 bg-[#faf5f2] p-3.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: part.color }}
                      />
                      <span className="text-xs font-black text-[#100d0c]">{part.name}</span>
                    </div>
                    <p className="mt-1.5 font-mono text-lg font-black text-[#100d0c]">
                      {part.pct}%{" "}
                      <span className="text-xs font-semibold text-[#100d0c]/65">
                        (~{part.liters} L)
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pot Dimensions & Aesthetics */}
            <div className="grid gap-4 border-t border-[#100d0c]/10 pt-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#100d0c] p-5 text-[#ece0d8]">
                <p className="font-mono text-[11px] font-bold uppercase text-[#ff878e]">
                  Medidas ideales de maceta
                </p>
                <p className="mt-2 text-2xl font-black text-white">
                  Largo: {result.potLengthCm[0]}–{result.potLengthCm[1]} cm
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-[#ece0d8]/85">
                  Profundidad: {result.potDepthCm[0]}–{result.potDepthCm[1]} cm
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#ece0d8]/75">
                  <strong>Forma:</strong> {result.potShape}
                </p>
              </div>

              <div className="rounded-2xl border border-[#100d0c]/12 bg-[#f6eee9] p-5">
                <p className="font-mono text-[11px] font-bold uppercase text-[#0a2a9c]">
                  Acabado, Rejilla y Anclaje
                </p>
                <p className="mt-2 text-sm font-bold leading-snug text-[#100d0c]">
                  {result.potFinish}
                </p>
                <p className="mt-2 text-xs text-[#100d0c]/80">
                  <strong>Rejilla:</strong> {result.meshSpec}
                </p>
                <p className="mt-1 text-xs text-[#100d0c]/80">
                  <strong>Alambre de fijación:</strong> {result.wireGaugeMm}
                </p>
              </div>
            </div>

            {/* Expert Notes */}
            <ul className="space-y-1.5 rounded-2xl bg-[#faf5f2] p-4 text-xs leading-relaxed text-[#100d0c]/80">
              {result.expertNotes.map((n) => (
                <li key={n} className="flex gap-2">
                  <span className="font-black text-[#c8101a]">•</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>

            {/* Direct Geolocated Amazon CTAs */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#100d0c]/10 pt-4">
              <AmazonButton
                queryES={result.amazonSoilQueryES}
                queryUS={result.amazonSoilQueryUS}
                label="Ver sustratos en Amazon"
              />
              <AmazonButton
                queryES={result.amazonPotQueryES}
                queryUS={result.amazonPotQueryUS}
                label="Ver macetas recomendadas"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#100d0c] px-6 py-2.5 text-sm font-black tracking-tight text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#0a2a9c]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
