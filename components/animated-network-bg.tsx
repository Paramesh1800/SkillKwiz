"use client";

import { useEffect, useRef } from "react";

interface AnimatedNetworkBgProps {
  className?: string;
  density?: number;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  pulse: number;
}

/**
 * Lightweight, 0KB-download animated blue plexus network background.
 * Starts moving on frame 1 with zero video buffering delay on any connection.
 */
export default function AnimatedNetworkBg({
  className = "",
  density = 48,
}: AnimatedNetworkBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const maxDist = 150;
    const mouse = { x: -9999, y: -9999 };
    const nodes: NodePoint[] = [];

    const initNodes = () => {
      nodes.length = 0;
      const count = Math.max(
        22,
        Math.min(density, Math.floor((width * height) / 14000))
      );
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.65,
          vy: (Math.random() - 0.5) * 0.65,
          r: 1.8 + Math.random() * 2.2,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointerMove, { passive: true });
    parent?.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let t = 0;
    const render = () => {
      t += 0.025;
      // Rich deep royal blue backdrop gradient
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "#00153d");
      bg.addColorStop(0.5, "#003080");
      bg.addColorStop(1, "#001b4d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Soft ambient glow spots
      const g1 = ctx.createRadialGradient(
        width * 0.18,
        height * 0.25,
        10,
        width * 0.18,
        height * 0.25,
        Math.max(width, height) * 0.45
      );
      g1.addColorStop(0, "rgba(72, 202, 237, 0.24)");
      g1.addColorStop(1, "rgba(0, 26, 77, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.82,
        height * 0.72,
        10,
        width * 0.82,
        height * 0.72,
        Math.max(width, height) * 0.42
      );
      g2.addColorStop(0, "rgba(42, 139, 234, 0.26)");
      g2.addColorStop(1, "rgba(0, 26, 77, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Update node positions
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));
      }

      // Draw connecting lines
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDist * maxDist) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.45;
            ctx.strokeStyle = `rgba(110, 205, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle interactive link to mouse
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 170) {
          const alpha = (1 - mDist / 170) * 0.65;
          ctx.strokeStyle = `rgba(72, 202, 237, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Draw glowing nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const glow = 0.65 + 0.35 * Math.sin(t * 1.8 + n.pulse);
        ctx.fillStyle = `rgba(155, 226, 255, ${glow.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
