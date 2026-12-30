"use client";

import { useEffect, useRef } from "react";

interface RotatingGlobeProps {
  className?: string;
}

// Stylized [latitude, longitude] dots outlining global assessment hubs & continents
const PINS: Array<[number, number]> = [
  [12.97, 77.59], // Bangalore
  [28.61, 77.21], // Delhi
  [51.51, -0.13], // London
  [40.71, -74.0], // New York
  [37.77, -122.4], // San Francisco
  [1.35, 103.82], // Singapore
  [35.68, 139.69], // Tokyo
  [-33.86, 151.2], // Sydney
  [25.2, 55.27], // Dubai
  [48.85, 2.35], // Paris
  [-23.55, -46.63], // Sao Paulo
  [52.52, 13.4], // Berlin
];

// Simple procedural globe dot distribution mimicking continents roughly
function buildGlobeDots(): Array<[number, number]> {
  const dots: Array<[number, number]> = [];
  const blobs: Array<[number, number, number, number]> = [
    // [centerLat, centerLon, latSpread, lonSpread]
    [45, -100, 18, 28], // North America
    [22, -98, 10, 10], // Central America
    [-16, -60, 22, 16], // South America
    [52, 15, 13, 22], // Europe
    [10, 20, 24, 20], // Africa
    [35, 85, 22, 42], // Asia
    [18, 78, 11, 8], // India
    [-25, 134, 11, 16], // Australia
  ];
  for (let lat = -70; lat <= 75; lat += 6) {
    const lonStep = Math.max(6, Math.round(6 / Math.cos((lat * Math.PI) / 180)));
    for (let lon = -180; lon < 180; lon += lonStep) {
      const inContinent = blobs.some(([cLat, cLon, sLat, sLon]) => {
        const dLat = (lat - cLat) / sLat;
        const dLon = (lon - cLon) / sLon;
        return dLat * dLat + dLon * dLon <= 1;
      });
      if (inContinent) dots.push([lat, lon]);
    }
  }
  return dots;
}

const LAND_DOTS = buildGlobeDots();

/**
 * 0KB-download smoothly rotating 3D canvas globe with SkillKwiz brand colors.
 * Rotates continuously from frame 1 with zero GIF download or memory overhead.
 */
export default function RotatingGlobe({ className = "" }: RotatingGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.38;
    const tilt = (18 * Math.PI) / 180;
    let angle = -1.2;
    let animId = 0;

    const project = (latDeg: number, lonDeg: number, rot: number) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180 + rot;
      const x = Math.cos(lat) * Math.sin(lon);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon);
      const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
      return { x: cx + x * R, y: cy - y * R, z };
    };

    const draw = (time: number) => {
      angle += 0.008;
      ctx.clearRect(0, 0, size, size);

      // Outer atmospheric glow
      const halo = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.32);
      halo.addColorStop(0, "rgba(72, 202, 237, 0.28)");
      halo.addColorStop(0.55, "rgba(42, 139, 234, 0.14)");
      halo.addColorStop(1, "rgba(0, 26, 77, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // Sphere body gradient
      const sphere = ctx.createRadialGradient(
        cx - R * 0.32,
        cy - R * 0.32,
        R * 0.12,
        cx,
        cy,
        R
      );
      sphere.addColorStop(0, "rgba(72, 202, 237, 0.55)");
      sphere.addColorStop(0.45, "rgba(18, 92, 196, 0.65)");
      sphere.addColorStop(1, "rgba(0, 32, 96, 0.92)");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Subtle latitude / longitude wireframe meridians
      ctx.strokeStyle = "rgba(130, 215, 255, 0.18)";
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(lat, lon, angle);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = project(lat, lon, angle);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Landmass dots
      for (let i = 0; i < LAND_DOTS.length; i++) {
        const [lat, lon] = LAND_DOTS[i];
        const p = project(lat, lon, angle);
        if (p.z > 0) {
          const alpha = 0.25 + p.z * 0.72;
          const dotR = 1.6 + p.z * 1.4;
          ctx.fillStyle = `rgba(170, 232, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Pulsing SkillKwiz coral/gold location pins
      const pulse = 0.5 + 0.5 * Math.sin(time * 0.004);
      for (let i = 0; i < PINS.length; i++) {
        const [lat, lon] = PINS[i];
        const p = project(lat, lon, angle);
        if (p.z > 0.1) {
          const ringR = 5 + pulse * 6;
          ctx.strokeStyle = `rgba(247, 62, 93, ${(p.z * (0.7 - pulse * 0.4)).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = i % 2 === 0 ? "#f73e5d" : "#f6c648";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Crisp orbital accent ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.34);
      ctx.strokeStyle = "rgba(72, 202, 237, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, R * 1.2, R * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Moving satellite dot along the orbit
      const satAngle = angle * 1.6;
      const sx = Math.cos(satAngle) * R * 1.2;
      const sy = Math.sin(satAngle) * R * 0.28;
      ctx.fillStyle = "#f6c648";
      ctx.beginPath();
      ctx.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(animId);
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
