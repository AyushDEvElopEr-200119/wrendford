// Tiny isometric engine used to draw the glass 3D artwork as plain SVG.
// A point (x, y, z) is projected to the screen; boxes are drawn as three faces.

const C = Math.cos(Math.PI / 6); // 0.866

export type Iso = { s: number; ox: number; oy: number };

export function project(iso: Iso, x: number, y: number, z: number): [number, number] {
  return [iso.ox + (x - y) * C * iso.s, iso.oy + (x + y) * 0.5 * iso.s - z * iso.s];
}

const pts = (iso: Iso, list: [number, number, number][]) =>
  list.map(([x, y, z]) => project(iso, x, y, z).map((n) => n.toFixed(1)).join(",")).join(" ");

/** SVG transform that maps local 2D coords onto a box face. */
export function faceMatrix(iso: Iso, face: "top" | "left" | "right", x: number, y: number, z: number) {
  const s = iso.s;
  const [ox, oy] = project(iso, x, y, z);
  if (face === "top") return `matrix(${C * s} ${0.5 * s} ${-C * s} ${0.5 * s} ${ox} ${oy})`;
  if (face === "left") return `matrix(${C * s} ${0.5 * s} 0 ${s} ${ox} ${oy})`;
  return `matrix(${C * s} ${-0.5 * s} 0 ${s} ${ox} ${oy})`;
}

export type BoxStyle = "glass" | "frost" | "solid" | "white";

/** Shared gradients. Render once inside each <svg>, with a unique prefix. */
export function GlassDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="1" stopColor="#d6e3ff" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id={`${id}-left`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9dbcff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#2d68ff" stopOpacity="0.6" />
      </linearGradient>
      <linearGradient id={`${id}-right`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#e3ecff" stopOpacity="0.7" />
        <stop offset="1" stopColor="#6c9bff" stopOpacity="0.5" />
      </linearGradient>
      <linearGradient id={`${id}-solidL`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f86ff" />
        <stop offset="1" stopColor="#1b4fe6" />
      </linearGradient>
      <linearGradient id={`${id}-solidR`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8fb2ff" />
        <stop offset="1" stopColor="#3a74ff" />
      </linearGradient>
      <linearGradient id={`${id}-whiteL`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f3f6fd" />
        <stop offset="1" stopColor="#dfe6f5" />
      </linearGradient>
      <linearGradient id={`${id}-whiteR`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#e9eef9" />
      </linearGradient>
      <linearGradient id={`${id}-logo`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4f86ff" />
        <stop offset="1" stopColor="#1a4fe0" />
      </linearGradient>
      <radialGradient id={`${id}-shadow`}>
        <stop offset="0" stopColor="#1f5fff" stopOpacity="0.22" />
        <stop offset="1" stopColor="#1f5fff" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

export function Box({
  iso,
  id,
  x,
  y,
  z,
  w,
  d,
  h,
  look = "glass",
  edge = true,
  children,
}: {
  iso: Iso;
  id: string;
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  look?: BoxStyle;
  edge?: boolean;
  children?: React.ReactNode;
}) {
  const x1 = x + w;
  const y1 = y + d;
  const z1 = z + h;
  const fills = {
    glass: [`url(#${id}-top)`, `url(#${id}-left)`, `url(#${id}-right)`],
    frost: [`url(#${id}-top)`, `url(#${id}-right)`, `url(#${id}-top)`],
    solid: [`url(#${id}-solidR)`, `url(#${id}-solidL)`, `url(#${id}-solidR)`],
    white: ["#ffffff", `url(#${id}-whiteL)`, `url(#${id}-whiteR)`],
  }[look];
  const opacity = look === "frost" ? 0.75 : 1;

  return (
    <g opacity={opacity}>
      {/* back faces, so glass reads as transparent */}
      {look === "glass" && (
        <>
          <polygon points={pts(iso, [[x, y, z1], [x, y1, z1], [x, y1, z], [x, y, z]])} fill="#c7d8ff" fillOpacity="0.18" />
          <polygon points={pts(iso, [[x, y, z1], [x1, y, z1], [x1, y, z], [x, y, z]])} fill="#c7d8ff" fillOpacity="0.18" />
        </>
      )}
      <polygon points={pts(iso, [[x, y1, z1], [x1, y1, z1], [x1, y1, z], [x, y1, z]])} fill={fills[1]} stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1" />
      <polygon points={pts(iso, [[x1, y, z1], [x1, y1, z1], [x1, y1, z], [x1, y, z]])} fill={fills[2]} stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1" />
      <polygon points={pts(iso, [[x, y, z1], [x1, y, z1], [x1, y1, z1], [x, y1, z1]])} fill={fills[0]} stroke="#ffffff" strokeWidth="1.2" />
      {edge && look !== "white" && (
        <polyline
          points={pts(iso, [[x, y1, z], [x1, y1, z], [x1, y, z]])}
          fill="none"
          stroke="#1f5fff"
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {children}
    </g>
  );
}

/** Soft blue shadow under an object */
export function Shadow({ iso, id, x, y, w, d }: { iso: Iso; id: string; x: number; y: number; w: number; d: number }) {
  const [cx, cy] = project(iso, x + w / 2, y + d / 2, 0);
  const rx = ((w + d) / 2) * C * iso.s * 1.25;
  return <ellipse cx={cx} cy={cy} rx={rx} ry={rx * 0.5} fill={`url(#${id}-shadow)`} />;
}

/** The Wrendford "W" as a path in a 4×3 local box */
export const W_PATH =
  "M0 0 L0.9 0 L1.25 1.75 L1.75 0.4 L2.25 0.4 L2.75 1.75 L3.1 0 L4 0 L3.05 3 L2.4 3 L2 1.9 L1.6 3 L0.95 3 Z";
