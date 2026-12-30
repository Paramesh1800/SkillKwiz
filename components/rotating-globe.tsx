"use client";

import { useEffect, useRef } from "react";

interface RotatingGlobeProps {
  className?: string;
}

// Verified alignment from earth-land.png (2.02 KB mask extracted from home_globe.gif):
const TEX_PRIME_U = 0.725;
const V_EQ = 0.61;
const V_PER_DEG = 0.00368;

// Major SkillKwiz global assessment hubs [latitudeDeg, longitudeDeg]
const PINS: Array<[number, number, boolean]> = [
  [12.97, 77.59, true], // Bangalore
  [28.61, 77.21, false], // Delhi
  [51.51, -0.13, true], // London
  [48.85, 2.35, false], // Paris
  [40.71, -74.0, true], // New York
  [37.77, -122.4, false], // San Francisco
  [1.35, 103.82, true], // Singapore
  [35.68, 139.69, false], // Tokyo
  [-33.86, 151.2, true], // Sydney
  [25.2, 55.27, false], // Dubai
  [-23.55, -46.63, true], // Sao Paulo
  [-26.2, 28.04, false], // Johannesburg
];

/**
 * Silky 60 FPS 3D shaded rotating Earth powered by a 2.02 KB real-continent
 * equirectangular mask extracted from the original SkillKwiz globe GIF.
 * Zero heavy GIF download or memory overhead, crisp real coastlines.
 */
export default function RotatingGlobe({ className = "" }: RotatingGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const S = 340;
    canvas.width = S;
    canvas.height = S;

    const cx = S / 2;
    const cy = S / 2;
    const R = S * 0.39;
    const haloOuter = R * 1.24;
    const tilt = (10 * Math.PI) / 180;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    // Precompute sphere pixel lookup table once so each frame is ultra-fast
    const pixelIndices: number[] = [];
    const baseLonArr: number[] = [];
    const texYArr: number[] = [];
    const nzArr: number[] = [];
    const lightArr: number[] = [];
    const fresnelArr: number[] = [];
    const edgeAlphaArr: number[] = [];

    const haloIndices: number[] = [];
    const haloAlphaArr: number[] = [];

    let TW = 512;
    let TH = 256;

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const d = Math.sqrt(dx * dx + dy * dy);
        const idx = y * S + x;

        if (d > haloOuter) continue;

        if (d >= R + 1.0) {
          const f = Math.max(0, 1 - (d - R) / (haloOuter - R));
          const a = Math.pow(f, 2.4) * 0.52;
          haloIndices.push(idx);
          haloAlphaArr.push(a);
          continue;
        }

        const nx = dx / R;
        const ny = -dy / R;
        const r2 = nx * nx + ny * ny;
        const nz = r2 < 1 ? Math.sqrt(1 - r2) : 0;

        // Exact inverse of camera tilt so texture and 3D city pins align identically
        const y1 = ny * cosTilt + nz * sinTilt;
        const z1 = -ny * sinTilt + nz * cosTilt;
        const baseLon = Math.atan2(nx, z1);

        // Verified linear latitude mapping matching earth-land.png
        const latDeg = (Math.asin(Math.max(-1, Math.min(1, y1))) * 180) / Math.PI;
        const vNorm = V_EQ - V_PER_DEG * latDeg;
        const ty = vNorm >= 0 && vNorm < 1 ? Math.floor(vNorm * TH) : -1;

        // Smooth directional lighting from top-left-front
        const diff = Math.max(0, -nx * 0.36 + ny * 0.42 + nz * 0.84);
        const light = 0.42 + 0.72 * diff;
        const fresnel = Math.pow(Math.max(0, 1 - nz), 2.5);
        const edgeAlpha =
          d <= R - 0.8 ? 1 : Math.max(0, Math.min(1, (R + 1.0 - d) / 1.8));

        pixelIndices.push(idx);
        baseLonArr.push(baseLon);
        texYArr.push(ty);
        nzArr.push(nz);
        lightArr.push(light);
        fresnelArr.push(fresnel);
        edgeAlphaArr.push(edgeAlpha);
      }
    }

    const pCount = pixelIndices.length;
    const pIdx = new Int32Array(pixelIndices);
    const pLon = new Float32Array(baseLonArr);
    const pTy = new Int16Array(texYArr);
    const pNz = new Float32Array(nzArr);
    const pLight = new Float32Array(lightArr);
    const pFresnel = new Float32Array(fresnelArr);
    const pEdge = new Float32Array(edgeAlphaArr);

    const hCount = haloIndices.length;
    const hIdx = new Int32Array(haloIndices);
    const hAlpha = new Float32Array(haloAlphaArr);

    const imgData = ctx.createImageData(S, S);
    const data = imgData.data;

    // Pre-fill static atmospheric halo outside the sphere
    for (let i = 0; i < hCount; i++) {
      const o = hIdx[i] * 4;
      data[o] = 72;
      data[o + 1] = 202;
      data[o + 2] = 245;
      data[o + 3] = Math.round(hAlpha[i] * 255);
    }

    // Load 2.02 KB real-continent equirectangular mask
    let landMask: Uint8Array | null = null;
    const maskImg = new window.Image();
    maskImg.decoding = "async";
    maskImg.src = "/images/homepage/earth-land.png";
    maskImg.onload = () => {
      const off = document.createElement("canvas");
      TW = maskImg.naturalWidth || 512;
      TH = maskImg.naturalHeight || 256;
      off.width = TW;
      off.height = TH;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(maskImg, 0, 0);
      const pixels = octx.getImageData(0, 0, TW, TH).data;
      const mask = new Uint8Array(TW * TH);
      for (let i = 0; i < TW * TH; i++) {
        mask[i] = pixels[i * 4];
      }
      landMask = mask;
    };

    // Start centered showing Europe, Africa, India & Asia
    let rot = TEX_PRIME_U * Math.PI * 2 + 0.35;
    let animId = 0;
    let cancelled = false;
    const twoPi = Math.PI * 2;
    const invTwoPi = 1 / twoPi;

    const projectPin = (latDeg: number, lonDeg: number, currentRot: number) => {
      const lat = (latDeg * Math.PI) / 180;
      const targetU = (((lonDeg / 360) + TEX_PRIME_U) % 1 + 1) % 1;
      const lon = targetU * twoPi - currentRot;
      const cosLat = Math.cos(lat);
      const x1 = cosLat * Math.sin(lon);
      const y1 = Math.sin(lat);
      const z1 = cosLat * Math.cos(lon);
      const y = y1 * cosTilt - z1 * sinTilt;
      const z = y1 * sinTilt + z1 * cosTilt;
      return { x: cx + x1 * R, y: cy - y * R, z };
    };

    const draw = (time: number) => {
      if (cancelled) return;
      rot += 0.0055;
      const rotNorm = ((rot * invTwoPi) % 1 + 1) % 1;

      for (let i = 0; i < pCount; i++) {
        const nz = pNz[i];
        const light = pLight[i];
        const fresnel = pFresnel[i];
        const edge = pEdge[i];

        // Pure royal-blue shaded ocean (no muddy green shift on shadow side)
        let r = (8 + 20 * nz) * light + fresnel * 62;
        let g = (42 + 66 * nz) * light + fresnel * 188;
        let b = (128 + 98 * nz) * light + fresnel * 245;

        if (landMask && pTy[i] >= 0) {
          let u = pLon[i] * invTwoPi + rotNorm;
          u -= Math.floor(u);
          const tx = (u * TW) | 0;
          const landVal = landMask[pTy[i] * TW + (tx >= TW ? TW - 1 : tx)];
          if (landVal > 30) {
            const blend = landVal / 255;
            // Bright crisp electric-cyan/white-azure continents matching SkillKwiz brand
            const lr = (52 + 64 * nz) * light + fresnel * 85;
            const lg = (162 + 68 * nz) * light + fresnel * 85;
            const lb = (242 + 16 * nz) * light + fresnel * 45;
            r = r + (lr - r) * blend;
            g = g + (lg - g) * blend;
            b = b + (lb - b) * blend;
          }
        }

        const o = pIdx[i] * 4;
        data[o] = r > 255 ? 255 : r;
        data[o + 1] = g > 255 ? 255 : g;
        data[o + 2] = b > 255 ? 255 : b;
        data[o + 3] = (edge * 255) | 0;
      }

      ctx.putImageData(imgData, 0, 0);

      // Subtle glossy top-left specular highlight
      const gloss = ctx.createRadialGradient(
        cx - R * 0.34,
        cy - R * 0.34,
        2,
        cx - R * 0.34,
        cy - R * 0.34,
        R * 0.58
      );
      gloss.addColorStop(0, "rgba(255, 255, 255, 0.22)");
      gloss.addColorStop(0.5, "rgba(180, 235, 255, 0.06)");
      gloss.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = gloss;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, twoPi);
      ctx.fill();

      // Pulsing SkillKwiz coral/gold city pins on visible hemisphere
      const pulse = 0.5 + 0.5 * Math.sin(time * 0.0045);
      for (let i = 0; i < PINS.length; i++) {
        const [latDeg, lonDeg, isCoral] = PINS[i];
        const p = projectPin(latDeg, lonDeg, rot);
        if (p.z > 0.14) {
          const ringR = 4.5 + pulse * 6.5;
          const colorRgb = isCoral ? "247, 62, 93" : "246, 198, 72";
          ctx.strokeStyle = `rgba(${colorRgb}, ${(p.z * (0.78 - pulse * 0.45)).toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, ringR, 0, twoPi);
          ctx.stroke();

          ctx.fillStyle = isCoral ? "#f73e5d" : "#f6c648";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.0, 0, twoPi);
          ctx.fill();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.2, 0, twoPi);
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Rotating global SkillKwiz assessment network globe"
      className={`w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[400px] lg:h-[400px] ${className}`}
    />
  );
}
