"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a 16:9 tactile scroll film frame (1600x900 virtual coordinates)
 * faithful to Ravel's 5-act visual cadence adapted to MiBonsai.top:
 * 0-3.5s: Cream hills of akadama & moss swept by a crimson bonsai shaping wire & branch silhouette
 * 3.5-6.2s: Deep cobalt glazed Tokoname/Yixing ceramic glaze wave (#0a2a9c) & brass-rose rain mist ("Cobalto.")
 * 6.2-9.2s: Warm ochre volcanic akadama dunes & autumn Japanese maple foliage (#7a4a00) ("Akadama.")
 * 9.2-12.2s: Macro close-up pullback of a clean concave pruning cut & 45-degree spiral wire on bark ("Espera.")
 * 12.2-15.0s: Atelier reveal of a sculpted Moyogi bonsai in a cobalt tray framed between "Un solo" and "árbol."
 */
function renderBonsaiSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pOchre = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pReveal = seg(t, 11.1, 14.3);

  // Subtle Zen garden raked gravel (Karesansui) ripples in the backdrop
  ctx.save();
  ctx.strokeStyle = "rgba(16, 13, 12, 0.055)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    const cy = 200 + i * 92;
    for (let x = 0; x <= W; x += 40) {
      const y = cy + Math.sin(x * 0.0028 + t * 0.35 + i) * 22;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // ACT 0: Cream mineral hills & moss mounds (fades as reveal takes over)
  const hillsAlpha = 1 - seg(t, 9.6, 11.8);
  if (hillsAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha;

    // Far cream hill
    ctx.fillStyle = "#dfd1c7";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 32) {
      const shift = t * 55;
      const y = 515 + Math.sin((x + shift) * 0.0038) * 62 + Math.cos((x + shift) * 0.0019) * 34;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Foreground warm mineral-cream slope with fine soil grain dots
    ctx.fillStyle = "#d4c2b5";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 28) {
      const shift = t * 88;
      const y = 635 + Math.sin((x + shift) * 0.0046 + 1.1) * 58;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Soft sculpted moss pad silhouettes on hills
    ctx.fillStyle = "rgba(77, 94, 62, 0.28)";
    for (let k = 0; k < 5; k++) {
      const mx = ((k * 360 - t * 90) % (W + 400) + (W + 400)) % (W + 400) - 200;
      const my = 650 + Math.sin(k * 1.7) * 40;
      ctx.beginPath();
      ctx.ellipse(mx, my, 125, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant sculpted bonsai pine silhouette on left ridge
    const pineX = 290 - t * 55;
    if (pineX > -220 && pineX < W + 220) {
      ctx.strokeStyle = "#5c4a3e";
      ctx.lineWidth = 14;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(pineX, 620);
      ctx.bezierCurveTo(pineX - 24, 560, pineX + 46, 515, pineX + 18, 455);
      ctx.stroke();

      ctx.fillStyle = "#3f5339";
      ctx.beginPath();
      ctx.ellipse(pineX + 18, 442, 74, 28, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(pineX - 38, 488, 52, 22, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(pineX + 68, 492, 48, 20, -0.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ACT 1: Deep Cobalt Ceramic Glaze Wave & Brass-Rose Watering Mist (#0a2a9c)
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveOffset = (1 - pCobalt) * 180;

    // Glazed cobalt wave crest
    const grad = ctx.createLinearGradient(0, 440, 0, H);
    grad.addColorStop(0, "#0a2a9c");
    grad.addColorStop(0.55, "#081f73");
    grad.addColorStop(1, "#051247");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y =
        500 +
        waveOffset +
        Math.sin(x * 0.0055 - t * 2.2) * 74 +
        Math.cos(x * 0.011 + t * 1.4) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Ceramic rim glaze sheen highlight
    ctx.strokeStyle = "rgba(236, 224, 216, 0.45)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 28) {
      const y =
        505 +
        waveOffset +
        Math.sin(x * 0.0055 - t * 2.2) * 74 +
        Math.cos(x * 0.011 + t * 1.4) * 24;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Fine watering droplets falling softly from brass rose
    ctx.strokeStyle = "rgba(236, 224, 216, 0.55)";
    ctx.lineWidth = 2.5;
    for (let d = 0; d < 28; d++) {
      const dx = 180 + d * 48;
      const dy = 220 + ((d * 67 + t * 170) % 340);
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(dx - 8, dy + 22);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ACT 2: Warm Ochre Akadama Dunes & Japanese Maple Canopy (#7a4a00)
  if (pOchre > 0.01) {
    ctx.save();
    ctx.globalAlpha = pOchre;

    const ochreGrad = ctx.createLinearGradient(0, 420, 0, H);
    ochreGrad.addColorStop(0, "#c89242");
    ochreGrad.addColorStop(0.5, "#9c6718");
    ochreGrad.addColorStop(1, "#7a4a00");
    ctx.fillStyle = ochreGrad;

    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 26) {
      const y = 515 + Math.sin(x * 0.0042 + t * 1.2) * 68 + Math.cos(x * 0.0085 - t) * 22;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Volcanic akadama mineral granules texture
    ctx.fillStyle = "rgba(236, 224, 216, 0.34)";
    for (let g = 0; g < 46; g++) {
      const gx = (g * 97 + t * 35) % W;
      const gy = 590 + ((g * 53) % 280);
      const gr = 3 + (g % 5);
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Floating autumn Acer palmatum maple silhouettes
    ctx.fillStyle = "#c8101a";
    for (let l = 0; l < 11; l++) {
      const lx = (l * 155 + t * 70) % (W + 100) - 50;
      const ly = 260 + Math.sin(t * 1.6 + l) * 75 + (l % 3) * 65;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(t * 0.6 + l);
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 6, 0, 0, Math.PI * 2);
      ctx.ellipse(0, 0, 14, 6, 1.05, 0, Math.PI * 2);
      ctx.ellipse(0, 0, 14, 6, -1.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // Continuous Crimson Shaping Wire Trail & Rolling Copper-Red Spool (Acts 0..3)
  const wireAlpha = 1 - seg(t, 10.6, 12.2);
  if (wireAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = wireAlpha;

    const headX = 160 + clamp(t / 10.5, 0, 1) * 1240;
    const headY =
      520 -
      Math.sin(t * 1.05) * 115 +
      pCobalt * -40 +
      pOchre * 30;

    // Crimson shaping wire trailing across the landscape
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-20, 660);
    const steps = 42;
    for (let i = 1; i <= steps; i++) {
      const u = i / steps;
      const px = -20 + u * (headX + 20);
      const py =
        660 +
        (headY - 660) * u +
        Math.sin(u * Math.PI * 3.2 - t * 1.1) * 58 * (1 - u * 0.35);
      ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Rolling bonsai wire coil / spool orb
    const radius = 46 * (1 - pPullback * 0.45);
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(t * 2.4);

    const orbGrad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, 4, 0, 0, radius);
    orbGrad.addColorStop(0, "#e82c36");
    orbGrad.addColorStop(0.7, "#c8101a");
    orbGrad.addColorStop(1, "#7d070d");
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Coiled wire strands on orb
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 2.6;
    for (let s = -2; s <= 2; s++) {
      ctx.beginPath();
      ctx.arc(s * 6, 0, radius * 0.72, -0.8, 0.8);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  // ACT 3: Macro Bark & 45-degree Spiral Wire + Clean Concave Cut Close-Up ("Espera.")
  const macroAlpha = seg(t, 8.6, 10.6) * (1 - seg(t, 11.4, 12.8));
  if (macroAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = macroAlpha;
    ctx.fillStyle = "#2b211c";
    ctx.fillRect(0, 0, W, H);

    // Sculpted bark branch diagonal
    ctx.strokeStyle = "#5c473b";
    ctx.lineWidth = 150;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(120, 820);
    ctx.bezierCurveTo(540, 620, 920, 440, 1480, 180);
    ctx.stroke();

    // Bark grain highlights
    ctx.strokeStyle = "rgba(236, 224, 216, 0.14)";
    ctx.lineWidth = 8;
    for (let b = -3; b <= 3; b++) {
      ctx.beginPath();
      ctx.moveTo(120 + b * 14, 820 + b * 16);
      ctx.bezierCurveTo(540 + b * 14, 620 + b * 16, 920 + b * 14, 440 + b * 16, 1480 + b * 14, 180 + b * 16);
      ctx.stroke();
    }

    // 45-degree anodized crimson shaping wire coils around trunk
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 18;
    for (let w = 0; w < 6; w++) {
      const cx = 360 + w * 185;
      const cy = 695 - w * 92;
      ctx.beginPath();
      ctx.moveTo(cx - 56, cy - 68);
      ctx.quadraticCurveTo(cx + 22, cy - 18, cx + 56, cy + 68);
      ctx.stroke();
    }

    // Clean concave pruning oval on the trunk
    ctx.fillStyle = "#c9a882";
    ctx.beginPath();
    ctx.ellipse(820, 470, 34, 18, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7a4a00";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();
  }

  // ACT 4: Wide Atelier Reveal — Master Moyogi Bonsai in Cobalt Glazed Pot over Timber Bench
  if (pReveal > 0.01) {
    ctx.save();
    ctx.globalAlpha = pReveal;

    const scale = 0.78 + pReveal * 0.22;
    const cx = W * 0.5;
    const benchY = 740;

    // Warm sunlit minimalist atelier wall & wooden display table
    ctx.fillStyle = "#d9c9bd";
    ctx.fillRect(0, benchY, W, H - benchY);
    ctx.fillStyle = "#b89f8d";
    ctx.fillRect(0, benchY, W, 10);

    // Subtle tokonoma halo behind canopy
    ctx.fillStyle = "rgba(236, 224, 216, 0.55)";
    ctx.beginPath();
    ctx.arc(cx, 445, 290 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, benchY);
    ctx.scale(scale, scale);

    // Cobalt glazed rectangular Tokoname bonsai pot
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(-220, -108);
    ctx.lineTo(220, -108);
    ctx.lineTo(196, -18);
    ctx.lineTo(-196, -18);
    ctx.closePath();
    ctx.fill();

    // Pot lip & feet
    ctx.fillStyle = "#0f38c4";
    ctx.fillRect(-230, -120, 460, 16);
    ctx.fillStyle = "#071b66";
    ctx.fillRect(-165, -18, 46, 18);
    ctx.fillRect(119, -18, 46, 18);

    // Akadama volcanic mound & velvet moss
    ctx.fillStyle = "#7a4a00";
    ctx.beginPath();
    ctx.ellipse(0, -118, 192, 24, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#48633d";
    ctx.beginPath();
    ctx.ellipse(-60, -122, 85, 13, 0, 0, Math.PI * 2);
    ctx.ellipse(75, -120, 74, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Moyogi trunk with tapered nebari roots
    ctx.strokeStyle = "#3f2e24";
    ctx.lineCap = "round";
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.moveTo(-18, -124);
    ctx.bezierCurveTo(-55, -210, 68, -260, 26, -355);
    ctx.stroke();

    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(26, -355);
    ctx.bezierCurveTo(-22, -415, -45, -460, 8, -515);
    ctx.stroke();

    // Primary & secondary horizontal pads branches
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(-18, -235);
    ctx.quadraticCurveTo(-115, -248, -195, -278);
    ctx.moveTo(35, -310);
    ctx.quadraticCurveTo(135, -315, 215, -338);
    ctx.moveTo(-6, -420);
    ctx.quadraticCurveTo(-92, -430, -148, -445);
    ctx.stroke();

    // Subtle crimson shaping wire accent around primary branch
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-25, -236);
    ctx.bezierCurveTo(-65, -252, -105, -242, -145, -264);
    ctx.stroke();

    // Layered bonsai foliage pads (rich deep botanical green + ochre sunlit crest)
    const pads: [number, number, number, number, string][] = [
      [-195, -295, 112, 42, "#2f4729"],
      [215, -355, 118, 44, "#293f24"],
      [-132, -458, 96, 36, "#34502d"],
      [98, -452, 86, 34, "#3b5932"],
      [6, -535, 134, 48, "#2d4527"],
      [14, -552, 88, 28, "#7a4a00"], // warm sunlit ochre crown accent
    ];
    for (const [px, py, rx, ry, color] of pads) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Small crimson signature bonsai accent berry / seal on pot side
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(165, -62, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }
}

export default function RavelBonsaiScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);

  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vCtx = virtualCanvas.getContext("2d");
    if (!vCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stageHeight = Math.max(1, window.innerHeight);
    let isMobile = window.innerWidth <= 760 || (window.innerHeight > window.innerWidth && window.innerWidth <= 900);
    let railHeight = Math.max(1, (railRef.current?.clientHeight || 220) - 22);

    let s = window.scrollY / stageHeight;
    let lastDrawnS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    const overlaySpecs: {
      el: HTMLDivElement | null;
      timings: [number, number, number, number];
    }[] = [
      { el: s0Ref.current, timings: [-1, -0.5, 0.3, 0.55] },
      { el: s1Ref.current, timings: [1.4, 1.65, 2.05, 2.25] },
      { el: s2Ref.current, timings: [2.85, 3.1, 3.55, 3.75] },
      { el: s3Ref.current, timings: [4.2, 4.32, 4.55, 4.68] },
      { el: s4Ref.current, timings: [5.15, 5.5, 9, 10] },
    ];

    function layout() {
      if (!canvas) return;
      stageHeight = Math.max(1, window.innerHeight);
      isMobile =
        window.innerWidth <= 760 ||
        (window.innerHeight > window.innerWidth && window.innerWidth <= 900);
      const maxDpr = isMobile ? 2 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(stageHeight * dpr);
      if (railRef.current) {
        railHeight = Math.max(1, railRef.current.clientHeight - 22);
      }
      lastDrawnS = -999;
    }

    function updateOverlays(curS: number) {
      for (const spec of overlaySpecs) {
        const el = spec.el;
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = spec.timings;
        const visible = curS >= inFrom && curS <= outTo;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          if (reducedMotion) {
            span.style.transform = "translateY(0%)";
            return;
          }
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(curS, inFrom + gap, inTo + gap));
          const b = seg(curS, outFrom, outTo);
          const pct = ((1 - a) - b * b) * 112;
          span.style.transform = `translateY(${pct.toFixed(2)}%)`;
        });

        const fades = el.querySelectorAll<HTMLElement>("[data-fade]");
        fades.forEach((node) => {
          if (reducedMotion) {
            node.style.opacity = "1";
            return;
          }
          const a = easeOutCubic(seg(curS, inFrom, inTo));
          const b = seg(curS, outFrom, outTo);
          node.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
        });
      }
    }

    function drawFrame(curS: number) {
      if (!ctx || !vCtx || !canvas) return;
      let t: number;
      if (reducedMotion) {
        if (curS < 0.9) t = 0;
        else if (curS < 2.5) t = 5.04;
        else if (curS < 4) t = 7.62;
        else if (curS < 5) t = 11.0;
        else t = 15.0;
      } else {
        t = evalFilmTime(clamp(curS, 0, 6));
      }

      renderBonsaiSceneToVirtual(vCtx, t);

      const cw = canvas.width;
      const ch = canvas.height;
      const frameIdx = clamp(Math.round(t * 24), 0, 360);
      const skyHex = getSkyColor(frameIdx);

      ctx.clearRect(0, 0, cw, ch);

      if (isMobile) {
        // Non-cropped bottom-aligned mobile film with exact sky extension + 13% top gradient blend
        ctx.fillStyle = skyHex;
        ctx.fillRect(0, 0, cw, ch);

        const zoom = evalZoom(t);
        const pan = evalPan(t);
        const drawnW = cw / zoom;
        const drawnH = drawnW * (9 / 16);
        const x = clamp(cw / 2 - pan * drawnW, cw - drawnW, 0);
        const y = ch - drawnH;

        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, x, y, drawnW, drawnH);

        const fadeH = drawnH * 0.13;
        const grad = ctx.createLinearGradient(0, y, 0, y + fadeH);
        grad.addColorStop(0, skyHex);
        grad.addColorStop(1, "rgba(228, 217, 212, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, y - 2, cw, fadeH + 4);
      } else {
        // Desktop cover-fitted & centred
        const scale = Math.max(cw / 1600, ch / 900);
        const dw = 1600 * scale;
        const dh = 900 * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;
        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, dx, dy, dw, dh);
      }
    }

    function updateRail(curS: number) {
      if (railRef.current) {
        railRef.current.style.opacity = curS > 6.3 ? "0" : "1";
      }
      if (ballRef.current) {
        const p = clamp(curS / 6, 0, 1);
        const ty = p * railHeight;
        const rot = reducedMotion ? 0 : p * 900;
        ballRef.current.style.transform = `translateY(${ty.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`;
      }
    }

    function tick(now: number) {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) s = goal;
        else s += diff * (1 - Math.exp(-dt / 0.1));
      }

      if (Math.abs(s - lastDrawnS) > 0.00025) {
        if (s <= 7.1) {
          drawFrame(s);
          updateOverlays(s);
        }
        updateRail(s);
        window.dispatchEvent(new CustomEvent("mibonsai-film-scroll", { detail: { s } }));
        lastDrawnS = s;
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    drawFrame(s);
    updateOverlays(s);
    updateRail(s);

    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rolling Red Bonsai Wire Spool */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={ballRef} className="ravel-rail-ball">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path
              d="M5 9.5C9 7 15 7 19 9.5M4.5 13C9 10.5 15 10.5 19.5 13M6 16.5C10 14.5 14 14.5 18 16.5M8.5 5.5C11 9 11 15 8.5 18.5M15.5 5.5C13 9 13 15 15.5 18.5"
              fill="none"
              stroke="#7d070d"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Pinned 700svh Scroll-Scrubbed Film Stage */}
      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Un filamento rojo de alambre de modelado recorre colinas de akadama, esmalte azul cobalto y hojas de arce ocre hasta revelar un bonsái maestro formado en bandeja"
          />

          {/* Act 0 */}
          <div ref={s0Ref} id="s0" className="ravel-say">
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza con</span>
                </span>
                <span className="ln">
                  <span>una rama.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em" }}>
                <span className="ln">
                  <span>El arte milenario del bonsái en casa.</span>
                </span>
              </p>
            </div>
          </div>

          {/* Act 1 */}
          <div ref={s1Ref} id="s1" className="ravel-say">
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Cobalto.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Esmalte japonés que respira en cada riego.</span>
                </span>
              </p>
              <div data-fade="">
                <a href="#macetas-vivas" className="more">
                  Ver macetas
                </a>
              </div>
            </div>
          </div>

          {/* Act 2 */}
          <div ref={s2Ref} id="s2" className="ravel-say">
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Akadama.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Arcilla volcánica que avisa cuándo regar.</span>
                </span>
              </p>
            </div>
          </div>

          {/* Act 3 */}
          <div ref={s3Ref} id="s3" className="ravel-say">
            <div
              className="ravel-say-s3 absolute font-black tracking-[-0.055em] text-white"
              style={{
                left: "62%",
                top: "60%",
                fontSize: "clamp(34px, 4.6vw, 84px)",
                lineHeight: 0.9,
              }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </div>
          </div>

          {/* Act 4 */}
          <div ref={s4Ref} id="s4" className="ravel-say">
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Un solo</span>
              </span>
              <span className="ln">
                <span>árbol.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "13em" }}
            >
              <span className="ln">
                <span>Naturaleza viva esculpida a escala.</span>
              </span>
            </p>

            <div
              data-fade=""
              className="ravel-say-s4-btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              <a href="#bonsai-atelier" className="btn">
                Explorar equipo
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
