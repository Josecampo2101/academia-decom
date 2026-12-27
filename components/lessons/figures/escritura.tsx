import { Check, Target, X } from "lucide-react";
import { Arrow, Badge, Fig, K, T } from "./kit";

// Renglones de texto simulados dentro de una hoja.
function Lines({
  x,
  y,
  widths,
  color = K.line,
}: {
  x: number;
  y: number;
  widths: number[];
  color?: string;
}) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * 13} width={w} height={6} rx={3} fill={color} />
      ))}
    </>
  );
}

function Sheet({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x}
      y={y}
      width={132}
      height={104}
      rx={10}
      fill={K.card}
      stroke={K.line}
      strokeWidth={1.5}
    />
  );
}

export function Proceso() {
  return (
    <Fig h={352}>
      {/* 1 Planear */}
      <Sheet x={14} y={14} />
      <Target x={62} y={26} width={36} height={36} color={K.blue} />
      <rect x={38} y={76} width={84} height={9} rx={4.5} fill={K.blue} />
      <T x={80} y={104} size={11.5} fill={K.muted} anchor="middle">
        una sola idea
      </T>
      <Badge x={14} y={18} n={1} />
      <T x={80} y={140} size={15} bold anchor="middle">
        Planear
      </T>
      <Arrow
        points={[
          [154, 66],
          [204, 66],
        ]}
      />
      {/* 2 Borrador */}
      <Sheet x={214} y={14} />
      <Lines x={228} y={30} widths={[104, 88, 100, 72, 96, 60]} color={K.muted} />
      <Badge x={214} y={18} n={2} />
      <T x={280} y={140} size={15} bold anchor="middle">
        Borrador
      </T>
      <T x={280} y={157} size={11.5} fill={K.muted} anchor="middle">
        todo sale, sin corregir
      </T>
      <Arrow
        points={[
          [280, 166],
          [280, 188],
        ]}
      />
      {/* 3 Revisar */}
      <Sheet x={214} y={196} />
      <Lines x={228} y={212} widths={[104, 88, 100, 72, 96, 60]} color={K.muted} />
      <g stroke={K.gold} strokeWidth={2.5} strokeLinecap="round" fill="none">
        <path d="M226,228 H318" />
        <path d="M226,254 H302" />
        <path d="M334,238 q8,18 -6,30" />
      </g>
      <Badge x={214} y={200} n={3} />
      <T x={280} y={322} size={15} bold anchor="middle">
        Revisar
      </T>
      <T x={280} y={339} size={11.5} fill={K.muted} anchor="middle">
        ¿sobra o falta algo?
      </T>
      <Arrow
        points={[
          [204, 248],
          [154, 248],
        ]}
      />
      {/* 4 Corregir y publicar */}
      <Sheet x={14} y={196} />
      <rect x={28} y={211} width={84} height={9} rx={4.5} fill={K.blue} />
      <Lines x={28} y={231} widths={[100, 78, 90]} color={K.muted} />
      <circle cx={122} cy={280} r={16} fill={K.teal} />
      <Check x={112} y={270} width={20} height={20} color="#fff" strokeWidth={3} />
      <Badge x={14} y={200} n={4} />
      <T x={80} y={322} size={15} bold anchor="middle">
        Corregir y publicar
      </T>
      <T x={80} y={339} size={11.5} fill={K.muted} anchor="middle">
        ortografía y formato
      </T>
    </Fig>
  );
}

export function Parrafo() {
  return (
    <Fig h={236}>
      <rect
        x={8}
        y={8}
        width={344}
        height={52}
        rx={12}
        fill={K.blueSoft}
        stroke={K.blue}
        strokeWidth={1.5}
      />
      <T x={24} y={29} size={11.5} bold fill={K.blueText}>
        ORACIÓN PRINCIPAL
      </T>
      <T x={24} y={48} size={15} bold>
        El retiro será el 15 de marzo.
      </T>
      {/* Las de apoyo cuelgan de la principal */}
      <path
        d="M30,60 V190 M30,108 H56 M30,150 H56 M30,190 H56"
        stroke={K.teal}
        strokeWidth={2.5}
        fill="none"
      />
      {[
        "Iremos a la finca El Paraíso.",
        "Será un día de oración y comunión.",
        "El cupo es para toda la familia.",
      ].map((line, i) => (
        <g key={line}>
          <rect x={56} y={91 + i * 41} width={296} height={34} rx={10} fill={K.soft} />
          <T x={70} y={113 + i * 41} size={14}>
            {line}
          </T>
        </g>
      ))}
      <T x={56} y={82} size={11.5} bold fill={K.tealText}>
        APOYO: explican o dan detalles
      </T>
      <T x={180} y={230} size={12.5} fill={K.muted} anchor="middle">
        ¿Otra idea distinta? Va en otro párrafo.
      </T>
    </Fig>
  );
}

export function AntesDespues() {
  const data: [string, string][] = [
    ["Qué", "Retiro de la iglesia"],
    ["Cuándo", "15 de marzo"],
    ["Dónde", "Finca El Paraíso"],
    ["Valor", "$80.000"],
    ["Cómo", "Inscríbete con Pedro"],
  ];
  return (
    <Fig h={356}>
      <rect x={8} y={14} width={344} height={118} rx={14} fill={K.soft} />
      <circle cx={26} cy={18} r={13} fill={K.gold} />
      <X x={17} y={9} width={18} height={18} color={K.onGold} strokeWidth={3} />
      <T x={46} y={36} size={12} bold fill={K.muted}>
        BORRADOR
      </T>
      <T x={24} y={58} size={12.5} fill={K.muted}>
        {[
          "Queridos hermanos, como saben, el año pasado",
          "hicimos un retiro muy bonito y muchos fueron",
          "bendecidos, por eso este año el pastor decidió…",
        ]}
      </T>
      <T x={24} y={118} size={14} bold>
        ¿Cuándo es? ¿Dónde? ¿Cuánto vale?
      </T>
      <Arrow
        points={[
          [180, 138],
          [180, 160],
        ]}
      />
      <rect
        x={8}
        y={170}
        width={344}
        height={180}
        rx={14}
        fill={K.blueSoft}
        stroke={K.blue}
        strokeWidth={1.5}
      />
      <circle cx={26} cy={174} r={13} fill={K.teal} />
      <Check x={17} y={165} width={18} height={18} color="#fff" strokeWidth={3} />
      <T x={46} y={192} size={12} bold fill={K.blueText}>
        VERSIÓN PLANEADA
      </T>
      {data.map(([k, v], i) => (
        <g key={k}>
          <T x={24} y={220 + i * 28} size={13} bold fill={K.blueText}>
            {k}
          </T>
          <T x={92} y={220 + i * 28} size={15} bold={i === 0}>
            {v}
          </T>
          {i < 4 ? <path d={`M24,${229 + i * 28} H336`} stroke={K.line} /> : null}
        </g>
      ))}
    </Fig>
  );
}
