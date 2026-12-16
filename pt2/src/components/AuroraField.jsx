import { useRef } from "react";
import gsap from "gsap";
import {useGSAP} from "@gsap/react"

gsap.registerPlugin(useGSAP);

// Use 6-digit hex colors
// The first color is the main one: it gets the biggest blobs
const COLORS = ["#2FA3DC", "#1B4FB8", "#2ED3C6", "#2FA3DC", "#6C6FE0", "#F29A6B"];

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
)}")`;

const fill = { position: "absolute", inset: 0, width: "100%", height: "100%" };

export default function AuroraField({
  colors = COLORS,
  background = "#04111f",
  grain = 0.70,
  speed = 1,
  blend = "screen",
  vignette = true,
  children,
}) {
  const root = useRef(null);
  const canvasRef = useRef(null);

  useGSAP(
    () => {
      const el = root.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const random = gsap.utils.random;

      // Positions are 0-1, so they survive resizing
      const blobs = colors.map((color, i) => ({
        color,
        x: (i + 0.5) / colors.length,
        y: random(0.25, 0.75),
        main: color === colors[0],
        r: color === colors[0] ? 0.42 : random(0.2, 0.32),
        pull: random(0.1, 0.45),
      }));

      const pointer = { x: 0.5, y: 0.5, strength: 0 };

      const draw = () => {
        const { width: w, height: h } = canvas;
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = blend;

        const glow = (x, y, radius, color, alpha) => {
          const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
          g.addColorStop(0, color + alpha);
          g.addColorStop(1, color + "00");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        };

        blobs.forEach((b) => {
          const k = b.pull * pointer.strength;
          glow(
            gsap.utils.interpolate(b.x, pointer.x, k) * w,
            gsap.utils.interpolate(b.y, pointer.y, k) * h,
            b.r * Math.max(w, h),
            b.color,
            "b3"
          );
        });

        glow(pointer.x * w, pointer.y * h, 0.1 * Math.max(w, h), "#ffffff",
          pointer.strength > 0.5 ? "30" : "00");
      };

      // Low-res canvas: soft by nature and cheap to paint
      const resize = new ResizeObserver(() => {
        canvas.width = Math.max(1, Math.round(el.clientWidth / 4));
        canvas.height = Math.max(1, Math.round(el.clientHeight / 4));
        draw();
      });
      resize.observe(el);

      if (reduced) return () => resize.disconnect();

      // Endless drift: new random targets on every repeat
      blobs.forEach((b) => {
        gsap.to(b, {
          x: "random(0.05, 0.95)",
          y: "random(0.05, 0.95)",
          r: b.main ? "random(0.35, 0.48)" : "random(0.2, 0.32)",
          duration: random(6, 11) / speed,
          ease: "sine.inOut",
          repeat: -1,
          repeatRefresh: true,
        });
      });

      const xTo = gsap.quickTo(pointer, "x", { duration: 1.2, ease: "power3" });
      const yTo = gsap.quickTo(pointer, "y", { duration: 1.2, ease: "power3" });
      const strengthTo = gsap.quickTo(pointer, "strength", { duration: 0.8, ease: "power2" });

      const move = (e) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - rect.left) / rect.width);
        yTo((e.clientY - rect.top) / rect.height);
        strengthTo(1);
      };
      const leave = () => strengthTo(0);

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      el.addEventListener("pointercancel", leave);
      gsap.ticker.add(draw);

      return () => {
        gsap.ticker.remove(draw);
        resize.disconnect();
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        el.removeEventListener("pointercancel", leave);
      };
    },
    {
      scope: root,
      dependencies: [colors.join(), background, speed, blend],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={root}
      style={{ position: "relative", width: "100%", minHeight: "100vh", overflow: "hidden", background }}
    >
      <canvas ref={canvasRef} aria-hidden="true" style={{ ...fill, filter: "blur(24px)", transform: "scale(1.15)" }} />
      <div style={{ ...fill, backgroundImage: GRAIN, opacity: grain, mixBlendMode: "overlay", pointerEvents: "none" }} />
      {vignette && <div style={{ ...fill, background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,.65))", pointerEvents: "none" }} />}
      <div style={{ position: "relative", minHeight: "100vh", color: "#fff" }}>
        {children}
      </div>
    </div>
  );
}