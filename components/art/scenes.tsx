import { Box, GlassDefs, Shadow, W_PATH, faceMatrix, project, type Iso } from "./iso";

/** Hero: glass cube with the W on top, surrounded by floating glass panes */
export function HeroGlass({ className = "" }: { className?: string }) {
  const id = "hg";
  const iso: Iso = { s: 36, ox: 230, oy: 175 };
  const topZ = 3.6 + 0.45;
  return (
    <svg viewBox="0 0 600 430" className={className} aria-hidden="true">
      <GlassDefs id={id} />
      <Shadow iso={iso} id={id} x={-1} y={-1} w={7} d={7} />
      {/* back + side panes */}
      <Box iso={iso} id={id} x={0} y={-1.5} z={0.2} w={4.6} d={0.28} h={4.2} look="frost" />
      <Box iso={iso} id={id} x={-1.9} y={0.2} z={0.4} w={0.28} d={4.4} h={3.4} />
      {/* core */}
      <Box iso={iso} id={id} x={0} y={0} z={0} w={4.5} d={4.5} h={3.4} />
      <Box iso={iso} id={id} x={1.25} y={1.25} z={0} w={2} d={2} h={3.2} look="solid" edge={false} />
      {/* top slab with W */}
      <Box iso={iso} id={id} x={-0.3} y={-0.3} z={3.6} w={5.1} d={5.1} h={0.45}>
        <g transform={faceMatrix(iso, "top", 0.55, 1.05, topZ)}>
          <path d={W_PATH} fill={`url(#${id}-logo)`} transform="scale(1)" />
        </g>
      </Box>
      {/* floating pieces */}
      <g className="animate-float">
        <Box iso={iso} id={id} x={5.8} y={-3.6} z={4.6} w={2.4} d={2.4} h={0.25} />
      </g>
      <Box iso={iso} id={id} x={5.9} y={1.6} z={0.3} w={0.26} d={2.8} h={3.1} look="frost" />
      <Box iso={iso} id={id} x={2.3} y={5.9} z={0} w={1.6} d={1.6} h={0.8} />
      <g className="animate-float" style={{ animationDelay: "2s" }}>
        <Box iso={iso} id={id} x={-3.8} y={-2.2} z={3.4} w={1.6} d={1.6} h={0.2} />
      </g>
    </svg>
  );
}

/** About: glass office building with window grid and a W on the facade */
export function BuildingArt({ className = "" }: { className?: string }) {
  const id = "bd";
  const iso: Iso = { s: 30, ox: 190, oy: 120 };
  const b = { x: 0, y: 0, z: 0, w: 4, d: 3.4, h: 6.4 };
  const cols = 6;
  const rows = 9;
  const windows = (span: number) =>
    Array.from({ length: rows }).flatMap((_, r) =>
      Array.from({ length: cols }).map((__, c) => (
        <rect
          key={`${r}-${c}`}
          x={(c * span) / cols + 0.06}
          y={0.35 + r * 0.66}
          width={span / cols - 0.12}
          height={0.56}
          fill={r % 3 === 0 ? "#3a6cf0" : "#0f1f4a"}
          fillOpacity={r % 3 === 0 ? 0.55 : 0.78}
        />
      ))
    );
  return (
    <svg viewBox="0 0 400 330" className={className} aria-hidden="true">
      <GlassDefs id={id} />
      <Shadow iso={iso} id={id} x={-1} y={-1} w={7} d={6} />
      <Box iso={iso} id={id} x={b.x} y={b.y} z={b.z} w={b.w} d={b.d} h={b.h} look="white" />
      <g transform={faceMatrix(iso, "left", b.x, b.y + b.d, b.h)}>{windows(b.w)}</g>
      <g transform={faceMatrix(iso, "right", b.x + b.w, b.y + b.d, b.h)}>{windows(b.d)}</g>
      {/* glass fin with logo */}
      <Box iso={iso} id={id} x={4.15} y={-0.3} z={2.2} w={0.15} d={2.6} h={3.4} />
      <g transform={faceMatrix(iso, "right", 4.3, 2.0, 5.0)}>
        <path d={W_PATH} transform="translate(0.35 0.4) scale(0.48 0.62)" fill={`url(#${id}-logo)`} />
      </g>
      {/* low wing */}
      <Box iso={iso} id={id} x={4.6} y={0.6} z={0} w={2.4} d={2.8} h={1.6} />
      <Box iso={iso} id={id} x={-2.6} y={1.2} z={0} w={2} d={2.2} h={1.1} look="frost" />
    </svg>
  );
}

export function LaptopArt({ className = "" }: { className?: string }) {
  const id = "lp";
  const iso: Iso = { s: 22, ox: 90, oy: 70 };
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <GlassDefs id={id} />
      <Shadow iso={iso} id={id} x={0} y={0} w={4.2} d={3} />
      <Box iso={iso} id={id} x={0} y={0} z={0} w={4.2} d={3} h={0.18} look="white" />
      <g transform={faceMatrix(iso, "top", 0.3, 0.9, 0.18)}>
        {Array.from({ length: 4 }).flatMap((_, r) =>
          Array.from({ length: 9 }).map((__, c) => (
            <rect key={`${r}${c}`} x={c * 0.4} y={r * 0.32} width={0.32} height={0.24} rx={0.04} fill="#c9d6f2" />
          ))
        )}
      </g>
      <Box iso={iso} id={id} x={0} y={-0.12} z={0.18} w={4.2} d={0.12} h={2.8} look="white" />
      <g transform={faceMatrix(iso, "left", 0, 0, 2.98)}>
        <rect x={0.15} y={0.15} width={3.9} height={2.5} rx={0.08} fill={`url(#${id}-solidL)`} />
        <rect x={0.45} y={0.5} width={1.6} height={0.18} rx={0.05} fill="#fff" fillOpacity="0.8" />
        <rect x={0.45} y={0.85} width={2.6} height={0.12} rx={0.05} fill="#fff" fillOpacity="0.45" />
        <rect x={0.45} y={1.4} width={0.8} height={0.8} rx={0.06} fill="#fff" fillOpacity="0.35" />
        <rect x={1.4} y={1.4} width={0.8} height={0.8} rx={0.06} fill="#fff" fillOpacity="0.35" />
        <rect x={2.35} y={1.4} width={0.8} height={0.8} rx={0.06} fill="#fff" fillOpacity="0.35" />
      </g>
    </svg>
  );
}

export function ChartArt({ className = "" }: { className?: string }) {
  const id = "ch";
  const iso: Iso = { s: 20, ox: 60, oy: 110 };
  const heights = [1.2, 2, 2.9, 4];
  const top = project(iso, 4.2 * 1 + 0.45, 0.45, 4.9);
  const start = project(iso, 0.45, 0.45, 2);
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <GlassDefs id={id} />
      <Shadow iso={iso} id={id} x={0} y={0} w={5} d={1.2} />
      {heights.map((h, i) => (
        <Box key={i} iso={iso} id={id} x={i * 1.2} y={0} z={0} w={0.9} d={0.9} h={h} look={i === 3 ? "solid" : "glass"} />
      ))}
      <polyline
        points={`${start[0]},${start[1]} ${start[0] + 35},${start[1] - 22} ${start[0] + 55},${start[1] - 12} ${top[0]},${top[1]}`}
        fill="none"
        stroke={`url(#${id}-logo)`}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points={`${top[0] + 8},${top[1] - 12} ${top[0] - 10},${top[1] - 4} ${top[0] + 4},${top[1] + 9}`} fill="#1a4fe0" />
    </svg>
  );
}

export function MagnifierArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mg-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fb2ff" />
          <stop offset="1" stopColor="#1a4fe0" />
        </linearGradient>
        <radialGradient id="mg-glass" cx="0.35" cy="0.3">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#c7d8ff" stopOpacity="0.55" />
        </radialGradient>
        <radialGradient id="mg-shadow">
          <stop offset="0" stopColor="#1f5fff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#1f5fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="110" cy="135" rx="70" ry="10" fill="url(#mg-shadow)" />
      <rect x="128" y="92" width="18" height="52" rx="9" transform="rotate(-42 137 118)" fill="url(#mg-ring)" />
      <circle cx="100" cy="66" r="44" fill="url(#mg-glass)" stroke="url(#mg-ring)" strokeWidth="11" />
      <path d="M76 52 a28 28 0 0 1 22 -14" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.9" />
    </svg>
  );
}
