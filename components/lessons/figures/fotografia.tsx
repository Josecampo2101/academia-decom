import type { ReactNode } from "react";
import { CloudSun, Lightbulb, Sun } from "lucide-react";
import { Arrow, Fig, K, T } from "./kit";

// «Fotos» dibujadas: los colores son fijos porque representan una foto, no la interfaz.
export function Photo({
  x,
  y,
  id,
  w = 140,
  h = 96,
  children,
}: {
  x: number;
  y: number;
  id: string;
  w?: number;
  h?: number;
  children: ReactNode;
}) {
  return (
    <>
      <clipPath id={id}>
        <rect width={w} height={h} rx={10} />
      </clipPath>
      <g transform={`translate(${x} ${y})`} clipPath={`url(#${id})`}>
        {children}
      </g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill="none"
        stroke={K.line}
        strokeWidth={1.5}
      />
    </>
  );
}

export function Landscape() {
  return (
    <>
      <rect width={140} height={96} fill="#a9d3e8" />
      <circle cx={112} cy={20} r={10} fill="#ffe08a" />
      <path d="M0,62 L30,34 L56,60 L86,30 L140,66 V96 H0 Z" fill="#6f9fb5" />
      <rect y={66} width={140} height={30} fill="#7fae7a" />
      {[10, 34, 104, 128].map((tx) => (
        <g key={tx}>
          <rect x={tx - 2} y={60} width={4} height={14} fill="#6b4f3a" />
          <circle cx={tx} cy={54} r={10} fill="#3f7d58" />
        </g>
      ))}
    </>
  );
}

export function Person() {
  return (
    <>
      <path d="M42,96 q2,-30 28,-30 t28,30 Z" fill="#0b4f86" />
      <rect x={64} y={56} width={12} height={14} fill="#a86f4c" />
      <circle cx={70} cy={44} r={17} fill="#bd8159" />
      <path d="M52,43 q0,-20 18,-20 t18,20 q-8,-9 -18,-9 t-18,9 Z" fill="#33231c" />
    </>
  );
}

// Se redondea para que el servidor y el navegador dibujen exactamente lo mismo.
const round = (n: number) => Math.round(n * 100) / 100;

function Blades({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return [round(cx + r * Math.cos(a)), round(cy + r * Math.sin(a))];
  });
  return (
    <>
      <circle cx={cx} cy={cy} r={32} fill="#2a3a4d" />
      {hex.map(([hx, hy], i) => {
        const a = (Math.PI / 3) * i + 0.95;
        return (
          <line
            key={i}
            x1={hx}
            y1={hy}
            x2={round(cx + 32 * Math.cos(a))}
            y2={round(cy + 32 * Math.sin(a))}
            stroke="#6d8299"
            strokeWidth={1.5}
          />
        );
      })}
      <polygon points={hex.map((p) => p.join(",")).join(" ")} fill="#fff3c4" />
      <circle cx={cx} cy={cy} r={32} fill="none" stroke="#6d8299" strokeWidth={2} />
    </>
  );
}

export function Apertura() {
  const rows = [
    {
      f: "f/1.8",
      r: 25,
      blur: 4.5,
      a: "Entra mucha luz",
      b: ["Fondo borroso:", "resalta la persona"],
    },
    { f: "f/4", r: 14, blur: 1.8, a: "Entra luz media", b: ["Fondo algo", "borroso"] },
    { f: "f/8", r: 7, blur: 0, a: "Entra poca luz", b: ["Todo nítido:", "grupos y paisajes"] },
  ];
  return (
    <Fig h={330}>
      {rows.map((row, i) => {
        const y = 4 + i * 110;
        return (
          <g key={row.f}>
            <filter id={`ap-b${i}`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation={row.blur} />
            </filter>
            <Blades cx={36} cy={y + 38} r={row.r} />
            <T x={36} y={y + 90} size={16} bold anchor="middle">
              {row.f}
            </T>
            <Photo x={80} y={y} id={`ap-c${i}`}>
              <g filter={row.blur ? `url(#ap-b${i})` : undefined}>
                <Landscape />
              </g>
              <Person />
            </Photo>
            <T x={230} y={y + 34} size={13.5} bold fill={K.blueText}>
              {row.a}
            </T>
            <T x={230} y={y + 56} size={12.5}>
              {row.b}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

function Runner({ x, opacity = 1 }: { x: number; opacity?: number }) {
  return (
    <g
      transform={`translate(${x} 0)`}
      opacity={opacity}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="M2,56 L-10,72 L-24,70" stroke="#33485f" strokeWidth={7} />
      <path d="M2,56 L16,66 L10,84" stroke="#33485f" strokeWidth={7} />
      <path d="M8,34 L2,56" stroke="#c4622d" strokeWidth={14} />
      <path d="M8,36 L22,46 L32,38" stroke="#bd8159" strokeWidth={5} />
      <path d="M6,36 L-8,42 L-14,54" stroke="#bd8159" strokeWidth={5} />
      <circle cx={14} cy={18} r={9} fill="#bd8159" />
      <path d="M5,17 q1,-10 10,-9 q7,1 8,7 q-9,-4 -18,2 Z" fill="#33231c" />
    </g>
  );
}

export function Velocidad() {
  const rows = [
    {
      v: "1/30 s",
      a: "Lenta",
      b: ["Entra más luz, pero", "lo que se mueve", "sale borroso"],
      ghosts: 7,
    },
    { v: "1/125 s", a: "Media", b: ["Sirve si la persona", "casi no se mueve"], ghosts: 2 },
    {
      v: "1/500 s",
      a: "Rápida",
      b: ["Congela el", "movimiento, pero", "entra menos luz"],
      ghosts: 0,
    },
  ];
  return (
    <Fig h={330}>
      {rows.map((row, i) => {
        const y = 4 + i * 110;
        return (
          <g key={row.v}>
            <Photo x={4} y={y} w={190} id={`ve-c${i}`}>
              <rect width={190} height={96} fill="#cfe3ec" />
              <rect y={80} width={190} height={16} fill="#9bb58d" />
              {row.ghosts ? (
                Array.from({ length: row.ghosts }, (_, g) => (
                  <Runner
                    key={g}
                    x={104 - (row.ghosts - 1 - g) * (row.ghosts > 3 ? 8 : 6)}
                    opacity={row.ghosts > 3 ? 0.2 : g ? 0.85 : 0.35}
                  />
                ))
              ) : (
                <Runner x={104} />
              )}
            </Photo>
            <T x={208} y={y + 24} size={17} bold>
              {row.v}
            </T>
            <T x={208} y={y + 42} size={13} bold fill={K.blueText}>
              {row.a}
            </T>
            <T x={208} y={y + 60} size={12.5}>
              {row.b}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function Iso() {
  const rows = [
    { v: "ISO 100", a: "Foto limpia", b: ["Para buena luz:", "de día o al aire libre"], grain: 0 },
    { v: "ISO 1600", a: "Algo de grano", b: ["Para interiores", "con poca luz"], grain: 0.4 },
    { v: "ISO 12800", a: "Mucho grano", b: ["Solo si no hay", "otra opción"], grain: 0.95 },
  ];
  return (
    <Fig h={330}>
      <filter id="iso-g" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0 0.14  2.6 0 0 0 -1.15" />
      </filter>
      <filter id="iso-w" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="9" />
        <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.85  2.6 0 0 0 -1.25" />
      </filter>
      {rows.map((row, i) => {
        const y = 4 + i * 110;
        return (
          <g key={row.v}>
            <Photo x={4} y={y} id={`iso-c${i}`} w={180}>
              <rect width={180} height={96} fill="#3a4a63" />
              <circle cx={140} cy={18} r={30} fill="#f3d9a0" opacity={0.35} />
              <g transform="translate(20 0)">
                <Person />
              </g>
              {row.grain ? (
                <g opacity={row.grain}>
                  <rect width={180} height={96} filter="url(#iso-g)" />
                  <rect width={180} height={96} filter="url(#iso-w)" />
                </g>
              ) : null}
            </Photo>
            <T x={198} y={y + 32} size={17} bold>
              {row.v}
            </T>
            <T x={198} y={y + 51} size={13} bold fill={K.blueText}>
              {row.a}
            </T>
            <T x={198} y={y + 69} size={12.5}>
              {row.b}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function ColorLuz() {
  const cols = [
    { icon: Lightbulb, name: "Bombillo", k: "3200 K", tone: "amarilla", tint: "#ffd28a" },
    { icon: Sun, name: "Luz del día", k: "5500 K", tone: "neutra", tint: "#fbfbf7" },
    { icon: CloudSun, name: "Sombra", k: "7000 K", tone: "azulada", tint: "#b9d6f7" },
  ];
  return (
    <Fig h={330}>
      <T x={180} y={16} size={12.5} bold fill={K.muted} anchor="middle">
        La misma hoja blanca, con tres luces
      </T>
      {cols.map((col, i) => {
        const cx = 62 + i * 118;
        const Icon = col.icon;
        return (
          <g key={col.name}>
            <Icon x={cx - 15} y={28} width={30} height={30} color={K.gold} />
            <T x={cx} y={76} size={14} bold anchor="middle">
              {col.name}
            </T>
            <T x={cx} y={93} size={12.5} fill={K.muted} anchor="middle">
              {col.k}
            </T>
            <rect
              x={cx - 40}
              y={103}
              width={80}
              height={64}
              rx={8}
              fill={col.tint}
              stroke={K.line}
              strokeWidth={1.5}
            />
            <T x={cx} y={140} size={13} bold fill="#33485f" anchor="middle">
              {col.tone}
            </T>
            <Arrow
              points={[
                [cx, 174],
                [cx, 192],
              ]}
            />
            <Arrow
              points={[
                [cx, 230],
                [cx, 248],
              ]}
            />
            <rect
              x={cx - 40}
              y={256}
              width={80}
              height={64}
              rx={8}
              fill="#ffffff"
              stroke={K.line}
              strokeWidth={1.5}
            />
            <T x={cx} y={293} size={13} bold fill="#33485f" anchor="middle">
              blanca
            </T>
          </g>
        );
      })}
      <rect x={8} y={197} width={344} height={32} rx={16} fill={K.blue} />
      <T x={180} y={218} size={14} bold fill="#fff" anchor="middle">
        Balance de blancos
      </T>
    </Fig>
  );
}
