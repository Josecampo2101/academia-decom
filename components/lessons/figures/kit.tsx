import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

// Piezas comunes de las figuras. Todas miden 360 de ancho para que el texto se lea en el celular,
// y usan los colores del tema, así que cambian solas entre modo claro y oscuro.

export const K = {
  fg: "var(--foreground)",
  muted: "var(--muted)",
  line: "var(--border)",
  soft: "var(--surface-muted)",
  card: "var(--surface)",
  blue: "var(--decom-blue)",
  blueText: "var(--decom-blue-text)",
  blueSoft: "var(--decom-blue-soft)",
  teal: "var(--decom-teal)",
  tealText: "var(--decom-teal-text)",
  gold: "var(--tier-gold)",
  goldSoft: "var(--tier-gold-soft)",
  onGold: "var(--fig-on-gold)",
};

export function Fig({ h, children }: { h: number; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 360 ${h}`}
      className="mx-auto block w-full max-w-[29rem]"
      aria-hidden="true"
      fontFamily="inherit"
    >
      {children}
    </svg>
  );
}

export function T({
  x,
  y,
  children,
  size = 13,
  bold = false,
  fill = K.fg,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: string | string[];
  size?: number;
  bold?: boolean;
  fill?: string;
  anchor?: "start" | "middle" | "end";
}) {
  const lines = Array.isArray(children) ? children : [children];
  return (
    <text x={x} y={y} fontSize={size} fontWeight={bold ? 700 : 400} fill={fill} textAnchor={anchor}>
      {lines.map((line, index) => (
        <tspan key={index} x={x} dy={index ? size * 1.3 : 0}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

export function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={12} fill={K.blue} />
      <text x={x} y={y + 4.5} fontSize={13} fontWeight={700} fill="#fff" textAnchor="middle">
        {n}
      </text>
    </>
  );
}

/** Flecha recta o quebrada que pasa por los puntos dados. */
export function Arrow({ points, color = K.blue }: { points: [number, number][]; color?: string }) {
  const [px, py] = points[points.length - 2];
  const [x, y] = points[points.length - 1];
  const angle = (Math.atan2(y - py, x - px) * 180) / Math.PI;
  return (
    <>
      <polyline
        points={points.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path
        d="M-9,-6 L1,0 L-9,6 Z"
        fill={color}
        transform={`translate(${x} ${y}) rotate(${angle})`}
      />
    </>
  );
}

/** Equipo o elemento: recuadro con ícono arriba y nombre abajo. */
export function Node({
  x,
  y,
  w = 96,
  h = 66,
  icon: Icon,
  label,
  color = K.blue,
  tint = K.soft,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  icon: LucideIcon;
  label: string | string[];
  color?: string;
  tint?: string;
}) {
  const lines = Array.isArray(label) ? label.length : 1;
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={tint} stroke={color} strokeWidth={1.5} />
      <Icon x={x + w / 2 - 11} y={y + 8} width={22} height={22} color={color} strokeWidth={2} />
      <T x={x + w / 2} y={y + (lines > 1 ? 44 : 49)} size={12.5} bold anchor="middle">
        {label}
      </T>
    </>
  );
}
