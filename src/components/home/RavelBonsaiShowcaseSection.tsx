"use client";

import { useEffect, useRef } from "react";
import { scrollToCalendar, scrollToSelector } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelBonsaiShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(
          1
        )}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="bonsai-atelier" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Bonsai Shaping Wire */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="showcase-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos pilares.
          <br />
          Un arte vivo.
        </h2>

        {/* Row 1: Visual Left, Copy Right — Japanese Forged Steel */}
        <article id="acero-japones" className="row">
          <div ref={visual1Ref} className="row-visual" data-reveal="">
            <div className="w-full max-w-[540px] rounded-[2.5rem] border border-[#100d0c]/12 bg-[#f7efe9] p-8 shadow-lg sm:p-12">
              <svg
                viewBox="0 0 420 420"
                className="mx-auto h-auto w-full max-w-[360px]"
                role="img"
                aria-label="Ilustración técnica de tijeras Satsuki japonesas de acero al carbono y podadora cóncava para bonsái"
              >
                <defs>
                  <linearGradient id="steelGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2a2624" />
                    <stop offset="55%" stopColor="#100d0c" />
                    <stop offset="100%" stopColor="#463e3a" />
                  </linearGradient>
                </defs>
                <circle cx="210" cy="210" r="172" fill="#ece0d8" />
                <circle cx="210" cy="210" r="144" fill="none" stroke="#c8101a" strokeWidth="2.5" strokeDasharray="6 8" opacity="0.55" />
                {/* Japanese Satsuki butterfly bonsai shears */}
                <g transform="translate(210 210) rotate(-32) translate(-210 -210)">
                  {/* Blades */}
                  <path d="M210 185 L186 78 C196 72 212 72 215 92 L218 185 Z" fill="url(#steelGrad)" />
                  <path d="M210 185 L234 78 C224 72 208 72 205 92 L202 185 Z" fill="#3a332f" />
                  {/* Pivot rivet */}
                  <circle cx="210" cy="188" r="11" fill="#c8101a" />
                  <circle cx="210" cy="188" r="4.5" fill="#ece0d8" />
                  {/* Traditional wide butterfly loops */}
                  <path
                    d="M204 196 L186 248 C142 248 124 294 148 326 C172 356 206 322 204 276 L208 198"
                    fill="none"
                    stroke="#100d0c"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M216 196 L234 248 C278 248 296 294 272 326 C248 356 214 322 216 276 L212 198"
                    fill="none"
                    stroke="#100d0c"
                    strokeWidth="13"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
              <div className="mt-4 flex flex-wrap justify-center gap-2 font-mono text-[11px] font-bold uppercase text-[#100d0c]/75">
                <span className="rounded-full bg-white px-3 py-1">Acero S58C / Inox</span>
                <span className="rounded-full bg-white px-3 py-1">Corte Cóncavo Limpio</span>
                <span className="rounded-full bg-white px-3 py-1">Sanjo · Japón</span>
              </div>
            </div>
          </div>

          <div className="row-copy" data-reveal="">
            <h3>El Acero Japonés.</h3>
            <p>
              Tijeras Satsuki y podadoras cóncavas forjadas para cortar limpio sin aplastar fibras
              ni dejar bultos en el tronco. Cada corte cicatriza más rápido y respeta el diseño de
              tu árbol.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button type="button" onClick={scrollToCalendar} className="btn">
                Ver calendario de poda
              </button>
              <a href="/categoria/herramientas-poda-bonsai/" className="more">
                Ver herramientas
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: Copy Left, Visual Right — Cobalt Ceramic & Akadama Substrate */}
        <article id="macetas-vivas" className="row">
          <div
            className="row-copy row-second-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
            data-reveal=""
          >
            <h3>La Tierra Viva.</h3>
            <p>
              Cerámica esmaltada azul cobalto o gres sin esmaltar Yixing combinada con akadama
              Ibaraki y kiryuzuna tamizada. Drenaje inmediato, raíces oxigenadas y proporciones
              clásicas para cada especie.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button type="button" onClick={scrollToSelector} className="btn">
                Calcular sustrato y maceta
              </button>
              <a href="/categoria/sustratos-tierras-bonsai/" className="more">
                Ver sustratos
              </a>
            </div>
          </div>

          <div
            ref={visual2Ref}
            className="row-visual row-second-visual"
            style={{ order: 2 }}
            data-reveal=""
          >
            <div className="w-full max-w-[540px] rounded-[2.5rem] border border-[#100d0c]/12 bg-[#f7efe9] p-8 shadow-lg sm:p-12">
              <svg
                viewBox="0 0 420 420"
                className="mx-auto h-auto w-full max-w-[360px]"
                role="img"
                aria-label="Ilustración de maceta cerámica azul cobalto de bonsái con capas de sustrato drenante akadama y grava volcánica"
              >
                <circle cx="210" cy="210" r="172" fill="#ece0d8" />
                {/* Substrate cross-section mound */}
                <path d="M90 202 Q210 144 330 202 Z" fill="#7a4a00" opacity="0.88" />
                <circle cx="155" cy="186" r="6" fill="#d9b27c" />
                <circle cx="205" cy="172" r="7" fill="#d9b27c" />
                <circle cx="252" cy="184" r="5" fill="#d9b27c" />
                <circle cx="185" cy="192" r="4.5" fill="#ece0d8" opacity="0.6" />
                <circle cx="235" cy="190" r="5" fill="#ece0d8" opacity="0.55" />
                {/* Sculpted moss accents */}
                <ellipse cx="165" cy="174" rx="34" ry="8" fill="#46633c" />
                <ellipse cx="254" cy="178" rx="30" ry="7" fill="#3a5232" />
                {/* Cobalt glazed ceramic pot */}
                <rect x="74" y="196" width="272" height="18" rx="4" fill="#1039c7" />
                <path d="M84 214 L336 214 L314 304 L106 304 Z" fill="#0a2a9c" />
                {/* Glaze highlight */}
                <path d="M108 230 L312 230" stroke="#ece0d8" strokeWidth="3" opacity="0.35" strokeLinecap="round" />
                {/* Feet & drainage mesh indicator */}
                <rect x="122" y="304" width="38" height="18" rx="3" fill="#071d6e" />
                <rect x="260" y="304" width="38" height="18" rx="3" fill="#071d6e" />
                <circle cx="288" cy="258" r="10" fill="#c8101a" />
              </svg>
              <div className="mt-4 flex flex-wrap justify-center gap-2 font-mono text-[11px] font-bold uppercase text-[#100d0c]/75">
                <span className="rounded-full bg-white px-3 py-1">Akadama 70%</span>
                <span className="rounded-full bg-white px-3 py-1">Kiryuzuna 30%</span>
                <span className="rounded-full bg-white px-3 py-1">Gres Cobalto / Yixing</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
