# MiBonsai.top

Guía especializada en español sobre el cultivo y mantenimiento de bonsáis para principiantes y coleccionistas. Incluye una portada interactiva basada en **Ravel Scroll Film** adaptada al arte del bonsái (escenario fijado por scroll a 60fps con curva cúbica monótona de Hermite, riel rotatorio de carrete de alambre y trazo carmesí SVG auto-dibujable), un **Calendario Interactivo de Cuidados por Especie, Clima y Estación**, un **Selector Interactivo de Macetas y Sustratos** y **340 artículos SEO verificados** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Calendario Interactivo de Cuidados (`/calendario-cuidados-bonsai/` y Home `#calendario`):** 15 especies clave (*Ficus Retusa*, *Olmo Chino*, *Carmona*, *Arce Japonés*, *Olivo*, *Pino Negro*, *Enebro*, *Azalea Satsuki*, *Zelkova*, *Buganvilla*, *Granado*, *Serissa*, *Portulacaria afra*, *Manzano*, *Sageretia*) × 5 zonas climáticas × conmutador Hemisferio Norte/Sur × 12 meses.
- **Selector de Macetas y Sustratos (`/selector-macetas-sustratos/` y Home `#selector`):** calcula en tiempo real la proporción exacta en `%` y litros de *Akadama Ibaraki*, *Kiryuzuna*, *Pómice*, *Kanuma* y *Grava Volcánica*, granulometría de tamizado, medidas clásicas de maceta (Yixing sin esmaltar vs cerámica esmaltada) y calibre de alambre de anclaje.
- **340 Artículos Únicos (0% Canibalización · 8 Silos Temáticos):**
  - **170 artículos transaccionales** (`16 top-ranking`, `82 single-product`, `39 product-type`, `11 brand`, `22 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas comparativas, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **170 artículos informativos** basados en tendencias reales de búsqueda en español (cuidados por especie, rescate de hojas amarillas/secas, plagas, poda estructural, pinzado, Mekiri, Jin y Shari, trasplante, riego y alambrado) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **68 artículos activos el Día 1 (20%)** + **272 artículos en bóveda (80%)** liberándose automáticamente en goteo diario uniforme (~2–3/día, 68 cada 30 días = 20% mensual) durante 120 días en orden Round-Robin entre los 8 clusters.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo Global de Clics Amazon (`0 ms` bloqueo):** conectado a Supabase (`mibonsai-chat`, `mibonsai_chat_clicks`) y gestionable desde `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página oficial del propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon, 0 clichés y 0 párrafos duplicados en los 340 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica integral (340 artículos, 20 WebP `< 100 KB`, Amazon, click tracker, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
