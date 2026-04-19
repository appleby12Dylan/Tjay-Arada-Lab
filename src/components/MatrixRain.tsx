import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

/**
 * High-fidelity digital rain:
 *  - cascading hex/code glyphs
 *  - depth via 3 parallax layers (size + opacity + speed)
 *  - leading head glyph glows brighter; trail fades
 *  - subtle grid + horizontal data streams behind the rain
 *  - colors adapt to light/dark theme
 */
export function MatrixRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const glyphs = "0123456789abcdefABCDEF".split("");
    const fontSize = 16;

    type Drop = { x: number; y: number; speed: number; layer: 0 | 1 | 2; trail: string[]; lastStep: number; stepInterval: number };
    let drops: Drop[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();

    const palette = () => {
      if (theme === "dark") {
        return {
          bg: "rgba(8, 12, 22, 0.18)",
          headGreen: "rgba(150, 255, 200, 1)",
          trailGreen: "rgba(80, 230, 160, 0.85)",
          dimGreen: "rgba(60, 180, 130, 0.55)",
          headBlue: "rgba(160, 220, 255, 1)",
          trailBlue: "rgba(100, 180, 255, 0.85)",
          dimBlue: "rgba(70, 140, 220, 0.5)",
          grid: "rgba(80, 130, 200, 0.05)",
          stream: "rgba(100, 200, 255, 0.18)",
        };
      }
      return {
        bg: "rgba(245, 248, 255, 0.22)",
        headGreen: "rgba(20, 110, 70, 1)",
        trailGreen: "rgba(40, 140, 90, 0.65)",
        dimGreen: "rgba(60, 130, 100, 0.4)",
        headBlue: "rgba(30, 80, 180, 1)",
        trailBlue: "rgba(50, 110, 200, 0.6)",
        dimBlue: "rgba(70, 120, 190, 0.35)",
        grid: "rgba(50, 90, 160, 0.06)",
        stream: "rgba(40, 100, 180, 0.12)",
      };
    };

    let p = palette();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.floor(width / fontSize);
      drops = [];
      for (let i = 0; i < cols; i++) {
        const layer = (Math.random() < 0.5 ? 0 : Math.random() < 0.7 ? 1 : 2) as 0 | 1 | 2;
        const speed = layer === 0 ? 30 + Math.random() * 30 : layer === 1 ? 60 + Math.random() * 40 : 100 + Math.random() * 60;
        drops.push({
          x: i * fontSize,
          y: Math.random() * -height,
          speed,
          layer,
          trail: [],
          lastStep: 0,
          stepInterval: fontSize / speed,
        });
      }
    };

    // Background streams (horizontal moving lines)
    const streams: { y: number; speed: number; len: number; offset: number }[] = [];
    const initStreams = () => {
      streams.length = 0;
      const count = 14;
      for (let i = 0; i < count; i++) {
        streams.push({
          y: Math.random() * height,
          speed: 40 + Math.random() * 80,
          len: 80 + Math.random() * 220,
          offset: Math.random() * width,
        });
      }
    };

    const drawGrid = () => {
      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const drawStreams = (dt: number) => {
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = p.stream;
      streams.forEach((s) => {
        s.offset += s.speed * dt;
        if (s.offset > width + s.len) s.offset = -s.len;
        const grad = ctx.createLinearGradient(s.offset - s.len, s.y, s.offset, s.y);
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(0.5, p.stream);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(s.offset - s.len, s.y);
        ctx.lineTo(s.offset, s.y);
        ctx.stroke();
      });
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Slight fade trail
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, width, height);

      drawGrid();
      drawStreams(dt);

      ctx.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";

      for (const d of drops) {
        d.y += d.speed * dt;
        d.lastStep += dt;

        // Pick colors per layer/parity
        const useBlue = (Math.floor(d.x / fontSize) % 3) === 0;
        const headColor = useBlue ? p.headBlue : p.headGreen;
        const trailColor = useBlue ? p.trailBlue : p.trailGreen;
        const dimColor = useBlue ? p.dimBlue : p.dimGreen;

        // Only push a NEW glyph when the drop has advanced one full row.
        // Existing trail glyphs stay fixed so they remain readable as they fall.
        if (d.trail.length === 0 || d.lastStep >= d.stepInterval) {
          const char = glyphs[Math.floor(Math.random() * glyphs.length)];
          d.trail.unshift(char);
          d.lastStep = 0;
          if (d.trail.length > (d.layer === 2 ? 12 : d.layer === 1 ? 18 : 26)) d.trail.pop();
        }

        // Draw trail
        for (let i = d.trail.length - 1; i >= 0; i--) {
          const yy = d.y - i * fontSize;
          if (yy < -fontSize || yy > height) continue;

          if (i === 0) {
            // glowing head
            ctx.shadowBlur = d.layer === 2 ? 14 : 8;
            ctx.shadowColor = headColor;
            ctx.fillStyle = headColor;
          } else if (i < 4) {
            ctx.shadowBlur = 0;
            ctx.fillStyle = trailColor;
          } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = dimColor;
          }
          ctx.globalAlpha = d.layer === 0 ? 0.55 : d.layer === 1 ? 0.8 : 1;
          ctx.fillText(d.trail[i], d.x, yy);
        }

        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        if (d.y - d.trail.length * fontSize > height) {
          d.y = -Math.random() * 200;
          d.trail = [];
          d.speed = d.layer === 0 ? 30 + Math.random() * 30 : d.layer === 1 ? 60 + Math.random() * 40 : 100 + Math.random() * 60;
          d.stepInterval = fontSize / d.speed;
          d.lastStep = 0;
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    initStreams();
    raf = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      initStreams();
    };
    window.addEventListener("resize", onResize);

    // Update palette when theme changes (effect re-runs)
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
      {/* Depth vignettes */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/80" />
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_30%,var(--color-background)_90%)]" />
    </div>
  );
}
