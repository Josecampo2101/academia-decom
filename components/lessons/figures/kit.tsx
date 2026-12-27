import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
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
  alert: "var(--fig-alert)",
  alertSoft: "var(--fig-alert-soft)",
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

/** Marca redonda de correcto o incorrecto, centrada en el punto dado. */
export function Mark({ x, y, ok, r = 11 }: { x: number; y: number; ok: boolean; r?: number }) {
  const Icon = ok ? Check : X;
  const size = r * 1.35;
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={ok ? K.teal : K.alert} />
      <Icon
        x={x - size / 2}
        y={y - size / 2}
        width={size}
        height={size}
        color="#fff"
        strokeWidth={3}
      />
    </>
  );
}

/** Recuadro simple. */
export function Box({
  x,
  y,
  w,
  h,
  fill = K.soft,
  stroke,
  rx = 12,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
  stroke?: string;
  rx?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={rx}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 1.5 : undefined}
    />
  );
}

/** Fila con ícono a la izquierda, título y una o dos líneas de texto. */
export function Row({
  y,
  icon: Icon,
  title,
  text,
  h = 54,
  color = K.blue,
  x = 4,
  w = 352,
}: {
  y: number;
  icon: LucideIcon;
  title: string;
  text: string | string[];
  h?: number;
  color?: string;
  x?: number;
  w?: number;
}) {
  return (
    <>
      <Box x={x} y={y} w={w} h={h} />
      <circle cx={x + 28} cy={y + h / 2} r={18} fill={color} />
      <Icon
        x={x + 18}
        y={y + h / 2 - 10}
        width={20}
        height={20}
        color={color === K.gold ? K.onGold : "#fff"}
      />
      <T x={x + 58} y={y + 22} size={14} bold>
        {title}
      </T>
      <T x={x + 58} y={y + 40} size={12.5} fill={K.muted}>
        {text}
      </T>
    </>
  );
}

/** Rostro sencillo, sin rasgos de una persona real. */
export function Face({
  x,
  y,
  r = 26,
  mood,
}: {
  x: number;
  y: number;
  r?: number;
  mood: "feliz" | "aburrido";
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 26})`}>
      <circle r={26} fill="#f2c691" />
      {mood === "feliz" ? (
        <g fill="none" stroke="#33231c" strokeWidth={3} strokeLinecap="round">
          <path d="M-13,-5 q4,-6 8,0 M5,-5 q4,-6 8,0" />
          <path d="M-12,6 q12,14 24,0" />
        </g>
      ) : (
        <g fill="none" stroke="#33231c" strokeWidth={3} strokeLinecap="round">
          <path d="M-13,-5 h8 M5,-5 h8" />
          <path d="M-10,11 h20" />
        </g>
      )}
    </g>
  );
}
