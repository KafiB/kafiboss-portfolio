"use client";

import { useEffect, useRef } from "react";

interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  type: 0 | 1 | 2 | 3;
  hue: number;
}

const POOL = 300;

export default function ClickEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;

    const pool: P[] = Array.from({ length: POOL }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: -1,
      decay: 0,
      size: 0,
      type: 0,
      hue: 0,
    }));

    let head = 0;
    let activeCount = 0;

    function get(): P {
      const p = pool[head % POOL];
      head++;

      if (p.life > 0) {
        activeCount = Math.max(0, activeCount - 1);
      }

      return p;
    }

    function spawn(x: number, y: number) {
      for (let i = 0; i < 18; i++) {
        const p = get();

        const a = (i / 18) * Math.PI * 2 + Math.random() * 0.3;
        const s = 1.5 + Math.random() * 3.5;

        p.x = x;
        p.y = y;
        p.vx = Math.cos(a) * s;
        p.vy = Math.sin(a) * s;

        p.life = 1;
        p.decay = 0.022 + Math.random() * 0.018;
        p.size = 1.8 + Math.random() * 2.2;
        p.type = 0;
        p.hue = 265 + Math.random() * 55;

        activeCount++;
      }

      for (let i = 0; i < 8; i++) {
        const p = get();

        const a = Math.random() * Math.PI * 2;
        const s = 3 + Math.random() * 4;

        p.x = x;
        p.y = y;
        p.vx = Math.cos(a) * s;
        p.vy = Math.sin(a) * s - 0.8;

        p.life = 1;
        p.decay = 0.03 + Math.random() * 0.025;
        p.size = 1 + Math.random() * 1.5;
        p.type = 1;
        p.hue = 285 + Math.random() * 40;

        activeCount++;
      }

      for (let i = 0; i < 3; i++) {
        const p = get();

        p.x = x;
        p.y = y;
        p.vx = 0;
        p.vy = 0;

        p.life = 1;
        p.decay = 0.04 - i * 0.004;
        p.size = i * 5;
        p.type = 2;
        p.hue = 260 + i * 22;

        activeCount++;
      }

      const p = get();

      p.x = x;
      p.y = y;
      p.life = 1;
      p.decay = 0.12;
      p.size = 0;
      p.type = 3;
      p.hue = 300;

      activeCount++;
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();

    window.addEventListener("resize", resize);

    let animId = 0;
    let last = 0;
    let sleeping = true;

    const tick = (ts: number) => {
      const dt = Math.min((ts - last) / 16.667, 2.5);
      last = ts;

      if (activeCount === 0) {
        sleeping = true;
        return;
      }

      animId = requestAnimationFrame(tick);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < POOL; i++) {
        const p = pool[i];

        if (p.life <= 0) continue;

        p.life -= p.decay * dt;

        if (p.life <= 0) {
          p.life = -1;
          activeCount = Math.max(0, activeCount - 1);
          continue;
        }

        // SAFE VALUES
        const life = Math.max(0, p.life);
        const t = 1 - life;
        const a = life;

        if (p.type === 0) {
          p.vx *= Math.pow(0.93, dt);
          p.vy *= Math.pow(0.93, dt);

          p.vy += 0.055 * dt;

          p.x += p.vx * dt;
          p.y += p.vy * dt;

          const radius = Math.max(
            0.001,
            p.size * (0.4 + t * 0.6)
          );

          ctx.globalAlpha = a * a;
          ctx.fillStyle = `hsl(${p.hue},95%,${90 - t * 55}%)`;

          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        else if (p.type === 1) {
          p.vx *= Math.pow(0.91, dt);
          p.vy *= Math.pow(0.91, dt);

          p.x += p.vx * dt;
          p.y += p.vy * dt;

          ctx.globalAlpha = a * 0.7;
          ctx.strokeStyle = `hsl(${p.hue},100%,70%)`;
          ctx.lineWidth = Math.max(0.1, p.size);
          ctx.lineCap = "round";

          ctx.beginPath();
          ctx.moveTo(p.x - p.vx * 3, p.y - p.vy * 3);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }

        else if (p.type === 2) {
          const radius = Math.max(
            0.001,
            p.size + t * 60
          );

          ctx.globalAlpha = a * 0.55;
          ctx.strokeStyle = `hsl(${p.hue},100%,70%)`;
          ctx.lineWidth = Math.max(0.3, 1.4 - t * 1.1);

          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.stroke();
        }

        else {
          const r = Math.max(0.001, t * 30);

          const g = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            r
          );

          g.addColorStop(0, `hsla(${p.hue},100%,96%,${a})`);
          g.addColorStop(0.4, `hsla(${p.hue},100%,70%,${a * 0.5})`);
          g.addColorStop(1, `hsla(${p.hue},100%,50%,0)`);

          ctx.globalAlpha = 1;
          ctx.fillStyle = g;

          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    // AFTER — skips links, buttons, inputs
const handleClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  const isInteractive = target.closest("a, button, input, textarea, select");
  if (isInteractive) return;   // ← exit early, no effect on nav clicks

  spawn(e.clientX, e.clientY);

  if (sleeping) {
    sleeping = false;
    last = performance.now();
    animId = requestAnimationFrame(tick);
  }
};

    window.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(animId);

      window.removeEventListener("resize", resize);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}