"use client";

import { useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type Piece = {
  id: string;
  x: number;
  y: number;
  size: number;
  mx?: number;
  my?: number;
  ms?: number;
  restRot: number;
  mobileHidden?: boolean;
  art: React.ReactNode;
};

const SVG_0 = (
  <>
    <svg
              viewBox="0 0 120 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <path
                d="M18 46 L30 22 Q33 17 39 17 H81 Q87 17 90 22 L102 46 L106 86 Q106 96 96 98 L24 98 Q14 96 14 86 Z"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              ></path>{" "}
              <path
                d="M17 78 L27 65 M103 78 L93 65 M24 92 H96"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.45"
              ></path>{" "}
              <rect
                x="27"
                y="22"
                width="66"
                height="48"
                rx="12"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
              ></rect>{" "}
              <path
                d="M47 40 L38 46 L47 52 M73 40 L82 46 L73 52 M64 36 L56 56"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
            </svg>
  </>
);

const SVG_1 = (
  <>
    <svg
              viewBox="0 0 128 112"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <rect
                x="16"
                y="20"
                width="100"
                height="78"
                rx="14"
                fill="var(--nf-sticker-ink)"
              ></rect>{" "}
              <rect
                x="10"
                y="14"
                width="100"
                height="78"
                rx="14"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
              ></rect>{" "}
              <line
                x1="10"
                y1="36"
                x2="110"
                y2="36"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3"
              ></line>{" "}
              <circle cx="25" cy="25" r="3.5" fill="var(--primary)"></circle>{" "}
              <circle
                cx="37"
                cy="25"
                r="3.5"
                fill="var(--nf-sticker-ink)"
                opacity="0.65"
              ></circle>{" "}
              <circle
                cx="49"
                cy="25"
                r="3.5"
                fill="var(--nf-sticker-ink)"
                opacity="0.4"
              ></circle>{" "}
              <path
                d="M26 52 L39 60 L26 68"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
              <line
                x1="46"
                y1="70"
                x2="66"
                y2="70"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="4"
                strokeLinecap="round"
              ></line>{" "}
              <line
                x1="26"
                y1="80"
                x2="86"
                y2="80"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.45"
              ></line>{" "}
            </svg>
  </>
);

const SVG_2 = (
  <>
    <svg
              viewBox="0 0 130 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <path
                d="M65 8 C74 8 80 14 86 15 C94 16 102 14 108 21 C114 27 112 35 115 43 C119 50 124 57 122 66 C120 75 113 79 111 87 C109 95 108 103 99 107 C91 110 83 106 75 109 C68 112 60 116 52 112 C44 108 38 104 30 104 C21 104 14 98 13 89 C12 81 17 74 13 66 C9 58 6 50 10 42 C14 34 22 32 26 24 C30 16 37 11 46 13 C54 15 58 8 65 8 Z"
                fill="var(--primary)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.2"
                strokeLinejoin="round"
              ></path>{" "}
              <text
                x="65"
                y="53"
                textAnchor="middle"
                fill="var(--primary-foreground)"
                fontSize="27"
                fontWeight="700"
                style={{
                  fontFamily: "var(--font-lilita), Impact, sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                {" "}
                DEV{" "}
              </text>{" "}
              <text
                x="65"
                y="80"
                textAnchor="middle"
                fill="var(--primary-foreground)"
                fontSize="26"
                fontWeight="700"
                style={{
                  fontFamily: "var(--font-lilita), Impact, sans-serif",
                  letterSpacing: "-0.02em",
                }}
              >
                {" "}
                CLUB{" "}
              </text>{" "}
              <circle
                cx="52"
                cy="92"
                r="3.4"
                fill="var(--primary-foreground)"
              ></circle>{" "}
              <circle
                cx="65"
                cy="94"
                r="3.4"
                fill="var(--primary-foreground)"
              ></circle>{" "}
              <circle
                cx="78"
                cy="92"
                r="3.4"
                fill="var(--primary-foreground)"
              ></circle>{" "}
            </svg>
  </>
);

const SVG_3 = (
  <>
    <svg
              viewBox="0 0 120 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <path
                d="M38 28 C34 20 44 15 39 8 M56 26 C52 18 62 12 57 5 M74 28 C70 20 80 15 75 8"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3.5"
                strokeLinecap="round"
              ></path>{" "}
              <path
                d="M84 48 H94 C103 48 106 56 106 64 C106 72 102 80 93 80 H84"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinecap="round"
              ></path>{" "}
              <path
                d="M85 56 H92 C96 56 98 60 98 64 C98 68 96 72 91 72 H85"
                fill="var(--nf-sticker-ink)"
              ></path>{" "}
              <path
                d="M22 40 H86 V78 C86 94 74 104 54 104 C34 104 22 94 22 78 Z"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              ></path>{" "}
              <ellipse
                cx="54"
                cy="40"
                rx="32"
                ry="7"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
              ></ellipse>{" "}
              <ellipse
                cx="54"
                cy="40"
                rx="24"
                ry="3.8"
                fill="var(--nf-sticker-ink)"
                opacity="0.22"
              ></ellipse>{" "}
              <text
                x="54"
                y="80"
                textAnchor="middle"
                fill="var(--nf-sticker-ink)"
                fontSize="26"
                fontWeight="700"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                {" "}
                {"{"} {"}"}{" "}
              </text>{" "}
            </svg>
  </>
);

const SVG_4 = (
  <>
    <svg
              viewBox="0 0 120 120"
              className="w-full h-full"
              aria-hidden="true"
            >
              {" "}
              <circle
                cx="95"
                cy="24"
                r="3.5"
                fill="var(--primary)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="2.2"
              ></circle>{" "}
              <circle
                cx="105"
                cy="34"
                r="2.5"
                fill="var(--primary)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="1.8"
              ></circle>{" "}
              <path
                d="M60 102 C56 99 16 72 16 42 C16 25 29 14 44 14 C53 14 58 19 60 24 C62 19 67 14 76 14 C91 14 104 25 104 42 C104 72 64 99 60 102 Z"
                fill="var(--nf-sticker-fill)"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              ></path>{" "}
              <path
                d="M35 34 L37 40 L43 42 L37 44 L35 50 L33 44 L27 42 L33 40 Z"
                fill="var(--primary)"
              ></path>{" "}
              <path
                d="M49 52 L40 60 L49 68 M71 52 L80 60 L71 68 M63 48 L57 72"
                fill="none"
                stroke="var(--nf-sticker-ink)"
                strokeWidth="3.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>{" "}
            </svg>
  </>
);

const pieces: Piece[] = [
  {
    id: "keycap",
    x: 16, y: 82, size: 11.2,
    mx: 15, my: 82, ms: 17,
    restRot: -14,
    art: SVG_0,
  },
  {
    id: "terminal",
    x: 29, y: 26, size: 11.8,
    mobileHidden: true,
    restRot: 7,
    art: SVG_1,
  },
  {
    id: "dev-club",
    x: 50, y: 56, size: 12.6,
    mx: 52, my: 53, ms: 18.5,
    restRot: -4,
    art: SVG_2,
  },
  {
    id: "coffee",
    x: 72, y: 80, size: 11.5,
    mx: 85, my: 79, ms: 17,
    restRot: -5,
    art: SVG_3,
  },
  {
    id: "heart-code",
    x: 86, y: 27, size: 11.2,
    mobileHidden: true,
    restRot: 11,
    art: SVG_4,
  },
];

/** Playful footer sticker stage: pointer-repelled spring physics (from the original design). */
export default function FooterStickers() {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const pieceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const raf = useRef(0);
  const states = useRef(
    pieces.map((p) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: p.restRot,
      vrot: 0,
      scale: 1,
      vscale: 0,
    })),
  );

  const loop = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) {
      raf.current = 0;
      return;
    }
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const isMobile = w <= 560;
    const radius = Math.max(105, 0.19 * w);
    const strength = Math.min(82, 0.085 * w);
    const ptr = pointer.current;
    let busy = false;
    pieces.forEach((p, i) => {
      const el = pieceRefs.current[i];
      const s = states.current[i];
      if (!el || !s) return;
      const tx = ((isMobile && p.mx !== undefined ? p.mx : p.x) / 100) * w;
      const ty = ((isMobile && p.my !== undefined ? p.my : p.y) / 100) * h;
      let fx = 0;
      let fy = 0;
      let targetRot = p.restRot;
      let targetScale = 1;
      if (ptr.active) {
        const dx = ptr.x - tx;
        const dy = ptr.y - ty;
        const dist = Math.hypot(dx, dy);
        if (dist < radius) {
          const t = Math.pow((radius - dist) / radius, 1.35);
          const nx = dist > 1 ? dx / dist : 0.75;
          fx = nx * strength * t;
          fy = (dist > 1 ? dy / dist : -0.65) * strength * t;
          targetRot = p.restRot + Math.max(-20, Math.min(20, 16 * nx * t));
          targetScale = 1 + 0.065 * t;
        }
      }
      s.vx = (s.vx + (fx - s.x) * 0.14) * 0.76;
      s.vy = (s.vy + (fy - s.y) * 0.14) * 0.76;
      s.vrot = (s.vrot + (targetRot - s.rot) * 0.14) * 0.76;
      s.vscale = (s.vscale + (targetScale - s.scale) * 0.18) * 0.72;
      s.x += s.vx;
      s.y += s.vy;
      s.rot += s.vrot;
      s.scale += s.vscale;
      el.style.transform = `translate(-50%, -50%) translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0px) rotate(${s.rot.toFixed(2)}deg) scale(${s.scale.toFixed(3)})`;
      if (
        ptr.active ||
        Math.abs(s.vx) > 0.05 ||
        Math.abs(s.vy) > 0.05 ||
        Math.abs(s.vrot) > 0.05 ||
        Math.abs(fx - s.x) > 0.15 ||
        Math.abs(fy - s.y) > 0.15 ||
        Math.abs(targetRot - s.rot) > 0.15
      )
        busy = true;
    });
    raf.current = busy ? requestAnimationFrame(loop) : 0;
  }, []);

  const start = useCallback(() => {
    if (!reduced && !raf.current) raf.current = requestAnimationFrame(loop);
  }, [loop, reduced]);

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType === "touch") return;
    const stage = stageRef.current;
    if (!stage) return;
    const r = stage.getBoundingClientRect();
    pointer.current = {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      active: true,
    };
    start();
  };

  const onLeave = () => {
    pointer.current.active = false;
    start();
  };

  const nudge = (i: number) => {
    const s = states.current[i];
    if (!s || reduced) return;
    s.vx += (Math.random() - 0.5) * 22;
    s.vy += (Math.random() - 0.5) * 22;
    s.vrot += (Math.random() - 0.5) * 44;
    start();
  };

  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);

  return (
    <div
      ref={stageRef}
      dir="ltr"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="nudge-footer-stage mt-10 md:mt-14"
    >
      <div className="nudge-footer-wordmark" aria-hidden="true">
        MAHERA
      </div>
      {pieces.map((p, i) => (
        <div
          key={p.id}
          ref={(el) => {
            pieceRefs.current[i] = el;
          }}
          onClick={() => nudge(i)}
          aria-hidden="true"
          className={`nudge-piece${p.mobileHidden ? " nudge-piece--desktop-only" : ""}`}
          style={
            {
              "--nx": `${p.x}%`,
              "--ny": `${p.y}%`,
              "--ns": `${p.size}%`,
              ...(p.mx !== undefined ? { "--nmx": `${p.mx}%` } : {}),
              ...(p.my !== undefined ? { "--nmy": `${p.my}%` } : {}),
              ...(p.ms !== undefined ? { "--nms": `${p.ms}%` } : {}),
              transform: `translate(-50%, -50%) translate3d(0px, 0px, 0px) rotate(${p.restRot}deg)`,
            } as React.CSSProperties
          }
        >
          {p.art}
        </div>
      ))}
    </div>
  );
}
