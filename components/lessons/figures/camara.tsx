import {
  Aperture,
  Ban,
  Camera,
  CloudSun,
  Clock,
  Crop,
  MapPin,
  Palette,
  Sun,
  UserX,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { Landscape, Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

// Persona sencilla de frente: hombros en y+46, cabeza en y.
export function Bust({
  x,
  y,
  s = 1,
  shirt = "#0b4f86",
  hair = "#33231c",
}: {
  x: number;
  y: number;
  s?: number;
  shirt?: string;
  hair?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-28,60 q2,-32 28,-32 t28,32 Z" fill={shirt} />
      <rect x={-6} y={14} width={12} height={16} fill="#a86f4c" />
      <circle r={17} fill="#bd8159" />
      <path d="M-18,-1 q0,-20 18,-20 t18,20 q-8,-9 -18,-9 t-18,9 Z" fill={hair} />
    </g>
  );
}

const SHIRTS = ["#0b4f86", "#c4622d", "#3f7d58", "#7a5aa6", "#b08a2e"];

export function EncuadreVerdad() {
  const seats: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) seats.push([c, r]);
  const people = seats.filter(([c]) => c < 5);
  const row = (cx: number, cy: number, s: number, filled: boolean, key: string, i: number) => (
    <g key={key} transform={`translate(${cx} ${cy}) scale(${s})`}>
      <rect x={-13} y={4} width={26} height={16} rx={3} fill="#9a7552" />
      {filled ? (
        <>
          <path d="M-11,16 q1,-16 11,-16 t11,16 Z" fill={SHIRTS[i % 5]} />
          <circle cy={-6} r={7} fill="#bd8159" />
        </>
      ) : null}
    </g>
  );
  return (
    <Fig h={354}>
      <rect x={4} y={4} width={352} height={150} rx={12} fill="#e9dfd0" />
      {seats.map(([c, r], i) => row(27 + c * 34, 30 + r * 34, 1, c < 5, `${c}-${r}`, i))}
      <rect
        x={10}
        y={10}
        width={168}
        height={138}
        rx={6}
        fill="none"
        stroke={K.teal}
        strokeWidth={3}
      />
      <rect
        x={184}
        y={10}
        width={166}
        height={138}
        rx={6}
        fill="none"
        stroke={K.alert}
        strokeWidth={3}
        strokeDasharray="8 5"
      />
      <T x={180} y={176} size={13} bold anchor="middle">
        {`La misma reunión: ${people.length} personas, 40 sillas`}
      </T>
      <Arrow
        points={[
          [94, 184],
          [94, 206],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [267, 184],
          [267, 206],
        ]}
        color={K.alert}
      />
      <Photo x={24} y={210} w={140} h={96} id="ev-a">
        <rect width={140} height={96} fill="#e9dfd0" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
          row(18 + (i % 4) * 35, 32 + Math.floor(i / 4) * 40, 1.25, true, `a${i}`, i),
        )}
      </Photo>
      <Photo x={197} y={210} w={140} h={96} id="ev-b">
        <rect width={140} height={96} fill="#e9dfd0" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
          row(18 + (i % 4) * 35, 32 + Math.floor(i / 4) * 40, 1.25, false, `b${i}`, i),
        )}
      </Photo>
      <T x={94} y={326} size={13} bold anchor="middle">
        parece llena
      </T>
      <T x={267} y={326} size={13} bold anchor="middle">
        parece vacía
      </T>
      <T x={180} y={348} size={12.5} fill={K.muted} anchor="middle">
        Ninguna de las dos cuenta toda la verdad.
      </T>
    </Fig>
  );
}

export function CaminoLuz() {
  const steps: [number, string, string][] = [
    [1, "Lente", "reúne la luz y la enfoca"],
    [2, "Diafragma", "abertura: cuánta luz pasa"],
    [3, "Obturador", "cortina: durante cuánto tiempo"],
    [4, "Sensor", "la convierte en foto digital"],
  ];
  return (
    <Fig h={318}>
      <Sun x={2} y={56} width={36} height={36} color={K.gold} />
      <path d="M118,26 H336 a14,14 0 0 1 14,14 V108 a14,14 0 0 1 -14,14 H118 Z" fill="#2a3a4d" />
      <rect x={84} y={40} width={150} height={68} rx={6} fill="#40546b" />
      <path d="M40,74 L108,50 L108,98 Z" fill="#ffe08a" opacity={0.55} />
      <path d="M108,50 L168,66 V82 L108,98 Z" fill="#ffe08a" opacity={0.7} />
      <path d="M168,66 L318,52 V96 L168,82 Z" fill="#ffe08a" opacity={0.7} />
      <ellipse cx={108} cy={74} rx={11} ry={30} fill="#bfe3f3" stroke="#7fb6cf" strokeWidth={2} />
      <path d="M168,42 V66 M168,82 V106" stroke="#0f1a26" strokeWidth={8} />
      <path d="M262,42 V58 M262,90 V106" stroke="#c4622d" strokeWidth={6} />
      <rect x={316} y={46} width={10} height={56} rx={2} fill="#55d1c4" />
      {(
        [
          [108, 1],
          [168, 2],
          [262, 3],
          [321, 4],
        ] as const
      ).map(([x, n]) => (
        <g key={n}>
          <path d={`M${x},14 V38`} stroke={K.blue} strokeWidth={2} />
          <Badge x={x} y={13} n={n} />
        </g>
      ))}
      {steps.map(([n, name, idea], i) => (
        <g key={name}>
          <Box x={4} y={138 + i * 45} w={352} h={38} rx={10} />
          <Badge x={26} y={157 + i * 45} n={n} />
          <T x={48} y={162 + i * 45} size={14} bold>
            {name}
          </T>
          <T x={140} y={162 + i * 45} size={12.5} fill={K.muted}>
            {idea}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function Plaza() {
  // Templo visto de lejos, 300 x 200, con el campanario al centro.
  return (
    <>
      <rect width={300} height={200} fill="#a9d3e8" />
      <path d="M0,130 L60,84 L120,128 L200,78 L300,134 V200 H0 Z" fill="#7ea9bd" />
      <rect y={140} width={300} height={60} fill="#8db887" />
      <path d="M118,142 V104 L150,82 L182,104 V142 Z" fill="#fdfdfb" stroke="#9cb3c6" />
      <path d="M150,66 V84 M143,73 H157" stroke="#0b3970" strokeWidth={3} />
      <rect x={142} y={118} width={16} height={24} fill="#8a5a3a" />
      <rect x={124} y={112} width={10} height={14} fill="#7fb6cf" />
      <rect x={166} y={112} width={10} height={14} fill="#7fb6cf" />
      {[24, 58, 92, 214, 250, 284].map((x) => (
        <g key={x}>
          <rect x={x - 3} y={128} width={6} height={18} fill="#6b4f3a" />
          <circle cx={x} cy={120} r={14} fill="#3f7d58" />
        </g>
      ))}
    </>
  );
}

export function Focales() {
  const rows: [string, string, string[], number][] = [
    ["Gran angular", "menos de 35 mm", ["cabe todo:", "el templo completo"], 0.6],
    ["Normal", "unos 50 mm", ["parecido a", "lo que ves tú"], 1.05],
    ["Teleobjetivo", "más de 70 mm", ["acerca: el detalle", "desde la distancia"], 2.3],
  ];
  return (
    <Fig h={366}>
      {rows.map(([name, mm, idea, s], i) => {
        const y = 4 + i * 120;
        return (
          <g key={name}>
            <Photo x={4} y={y} w={180} h={110} id={`fo-${i}`}>
              <g
                transform={`translate(90 ${i === 2 ? 60 : 62}) scale(${s}) translate(-150 -${i === 0 ? 100 : 108})`}
              >
                <Plaza />
              </g>
            </Photo>
            <T x={198} y={y + 32} size={15} bold>
              {name}
            </T>
            <T x={198} y={y + 51} size={13} bold fill={K.blueText}>
              {mm}
            </T>
            <T x={198} y={y + 72} size={12.5} fill={K.muted}>
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

function Grid({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <path
      d={`M${x + w / 3},${y} v${h} M${x + (2 * w) / 3},${y} v${h} M${x},${y + h / 3} h${w} M${x},${y + (2 * h) / 3} h${w}`}
      stroke="#fff"
      strokeWidth={1.5}
      opacity={0.9}
    />
  );
}

export function Tercios() {
  const scene = (px: number, horizon: number, s: number, py: number) => (
    <>
      <rect width={240} height={140} fill="#a9d3e8" />
      <path
        d={`M0,${horizon} L70,${horizon - 34} L130,${horizon - 6} L190,${horizon - 40} L240,${horizon} Z`}
        fill="#6f9fb5"
      />
      <rect y={horizon} width={240} height={140} fill="#7fae7a" />
      <Bust x={px} y={py} s={s} shirt="#c4622d" />
    </>
  );
  return (
    <Fig h={334}>
      <Photo x={4} y={4} w={240} h={140} id="te-a">
        {scene(120, 70, 1, 80)}
      </Photo>
      <Grid x={4} y={4} w={240} h={140} />
      <Mark x={266} y={28} ok={false} />
      <T x={256} y={60} size={13.5} bold>
        {["Todo al", "centro"]}
      </T>
      <T x={256} y={100} size={12.5} fill={K.muted}>
        {["el horizonte", "parte la foto", "en dos"]}
      </T>
      <Photo x={4} y={156} w={240} h={140} id="te-b">
        {scene(160, 93, 1.5, 47)}
      </Photo>
      <Grid x={4} y={156} w={240} h={140} />
      <circle cx={164} cy={202.6} r={7} fill="none" stroke={K.gold} strokeWidth={3} />
      <Mark x={266} y={180} ok />
      <T x={256} y={212} size={13.5} bold>
        {["En un cruce", "de líneas"]}
      </T>
      <T x={256} y={252} size={12.5} fill={K.muted}>
        {["el rostro arriba,", "horizonte en el", "tercio de abajo"]}
      </T>
      <T x={180} y={322} size={12.5} fill={K.muted} anchor="middle">
        Las líneas aparecen al activar la cuadrícula.
      </T>
    </Fig>
  );
}

export function Composicion() {
  const W = 168;
  const tiles: [string, string, ReactNode][] = [
    [
      "Líneas",
      "llevan la mirada",
      <>
        <rect width={W} height={104} fill="#e9dfd0" />
        <path d="M84,40 L-20,104 H188 Z" fill="#c9d6e2" />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${70 - i * 20},${50 + i * 14} H${40 - i * 34} M${98 + i * 20},${50 + i * 14} H${128 + i * 34}`}
            stroke="#8a5f3f"
            strokeWidth={5 + i * 2}
          />
        ))}
        <Bust x={84} y={26} s={0.45} />
      </>,
    ],
    [
      "Simetría",
      "orden y solemnidad",
      <>
        <rect width={W} height={104} fill="#dfe8ef" />
        <path d="M44,104 V48 L84,20 L124,48 V104 Z" fill="#fff" stroke="#9cb3c6" />
        <rect x={74} y={70} width={20} height={34} fill="#8a5a3a" />
        <rect x={52} y={62} width={13} height={18} fill="#7fb6cf" />
        <rect x={103} y={62} width={13} height={18} fill="#7fb6cf" />
        <circle cx={20} cy={80} r={14} fill="#3f7d58" />
        <circle cx={148} cy={80} r={14} fill="#3f7d58" />
        <path d="M84,0 V104" stroke={K.gold} strokeWidth={2} strokeDasharray="5 4" />
      </>,
    ],
    [
      "Marco",
      "una puerta o ventana",
      <>
        <rect width={W} height={104} fill="#3b2d24" />
        <path d="M44,104 V36 q40,-40 80,0 V104 Z" fill="#a9d3e8" />
        <path d="M44,84 H124 V104 H44 Z" fill="#7fae7a" />
        <Bust x={84} y={52} s={0.85} shirt="#c4622d" />
      </>,
    ],
    [
      "Equilibrio",
      "reparte el peso",
      <>
        <rect width={W} height={104} fill="#f3d9a0" />
        <rect y={78} width={W} height={26} fill="#a08a5a" />
        <Bust x={44} y={42} s={1.05} />
        <circle cx={134} cy={58} r={11} fill="#3f7d58" />
        <rect x={131} y={66} width={6} height={18} fill="#6b4f3a" />
      </>,
    ],
  ];
  return (
    <Fig h={316}>
      {tiles.map(([name, idea, art], i) => {
        const x = 4 + (i % 2) * 184;
        const y = 4 + Math.floor(i / 2) * 158;
        return (
          <g key={name}>
            <Photo x={x} y={y} w={W} h={104} id={`co-${i}`}>
              {art}
            </Photo>
            <T x={x + 4} y={y + 124} size={14} bold>
              {name}
            </T>
            <T x={x + 4} y={y + 141} size={12.5} fill={K.muted}>
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

function LitFace({ x, y, side }: { x: number; y: number; side: "front" | "side" | "back" }) {
  const base = side === "back" ? "#4a3428" : "#e3a87c";
  return (
    <g transform={`translate(${x} ${y})`}>
      {side === "back" ? <circle r={38} fill="#ffe08a" opacity={0.75} /> : null}
      <path d="M-40,72 q3,-36 40,-36 t40,36 Z" fill={side === "back" ? "#1b2836" : "#2f6d9e"} />
      <circle r={29} fill={base} />
      <path d="M-30,-2 q0,-34 30,-34 t30,34 q-14,-16 -30,-16 t-30,16 Z" fill="#2b1d17" />
      {side === "side" ? (
        <>
          <path
            d="M0,-29 a29,29 0 0 1 0,58 q-8,-14 -3,-26 q3,-10 3,-32 Z"
            fill="#5b3a28"
            opacity={0.75}
          />
          <path d="M0,36 q37,0 40,36 H0 Z" fill="#12324e" opacity={0.7} />
        </>
      ) : null}
      <g fill={side === "back" ? "#2b1d17" : "#33231c"}>
        <circle cx={-10} cy={2} r={3} />
        <circle cx={10} cy={2} r={3} />
      </g>
      <path
        d="M-8,14 q8,6 16,0"
        stroke="#33231c"
        strokeWidth={2.5}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

export function DireccionLuz() {
  const cols = [
    { side: "front", name: "Frontal", idea: ["se ve todo,", "pero plano"], sx: 0, sy: 88 },
    { side: "side", name: "Lateral", idea: ["da volumen", "y textura"], sx: -40, sy: 0 },
    { side: "back", name: "Contraluz", idea: ["silueta o", "borde brillante"], sx: 0, sy: -58 },
  ] as const;
  return (
    <Fig h={276}>
      {cols.map((c, i) => {
        const x = 4 + i * 119;
        const cx = x + 57;
        return (
          <g key={c.name}>
            <rect
              x={x}
              y={4}
              width={114}
              height={208}
              rx={12}
              fill={c.side === "back" ? "#8fa6bb" : "#c4d3df"}
            />
            <LitFace x={cx + (c.side === "side" ? 12 : 0)} y={92} side={c.side} />
            <Sun
              x={cx + c.sx - 13}
              y={92 + c.sy - 13}
              width={26}
              height={26}
              color="#b07a00"
              fill="#ffe08a"
            />
            <T x={cx} y={234} size={14} bold anchor="middle">
              {c.name}
            </T>
            <T x={cx} y={252} size={12.5} fill={K.muted} anchor="middle">
              {[...c.idea]}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function DuraSuave() {
  return (
    <Fig h={280}>
      <filter id="ds-b" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation={7} />
      </filter>
      {(
        [
          [4, Sun, "Dura", ["sol del mediodía,", "bombillo desnudo"], "sombra marcada"],
          [184, CloudSun, "Suave", ["nube, sombra,", "ventana con cortina"], "sombra difusa"],
        ] as const
      ).map(([x, Icon, name, from, result], i) => (
        <g key={name}>
          <clipPath id={`ds-c${i}`}>
            <rect x={x} y={4} width={172} height={170} rx={12} />
          </clipPath>
          <g clipPath={`url(#ds-c${i})`}>
            <rect x={x} y={4} width={172} height={170} fill="#e8edf2" />
            <Icon x={x + 14} y={14} width={34} height={34} color="#b07a00" />
            <path
              d={`M${x + 86},150 l58,4 q22,-6 6,-22 l-34,-16 Z`}
              fill="#3a4a5c"
              opacity={i ? 0.35 : 0.8}
              filter={i ? "url(#ds-b)" : undefined}
            />
            <Bust x={x + 84} y={90} s={1.05} shirt="#c4622d" />
            {i ? null : (
              <path
                d={`M${x + 84},72 a18,18 0 0 1 0,36 q-4,-18 0,-36 Z`}
                fill="#5b3a28"
                opacity={0.65}
              />
            )}
          </g>
          <T x={x + 86} y={196} size={15} bold anchor="middle">
            {name}
          </T>
          <T x={x + 86} y={215} size={12.5} bold fill={K.blueText} anchor="middle">
            {result}
          </T>
          <T x={x + 86} y={235} size={12.5} fill={K.muted} anchor="middle">
            {[...from]}
          </T>
        </g>
      ))}
      <T x={180} y={274} size={12.5} bold anchor="middle">
        Para retratos, busca la suave.
      </T>
    </Fig>
  );
}

export function Planos() {
  const crowd = Array.from({ length: 24 }, (_, i) => i);
  const tiles: [string, string, ReactNode][] = [
    [
      "General",
      "el lugar lleno",
      <>
        <rect width={168} height={104} fill="#dfe8ef" />
        <rect x={54} y={14} width={60} height={26} fill="#8a5f3f" />
        <Bust x={84} y={14} s={0.3} />
        {crowd.map((i) => (
          <circle
            key={i}
            cx={12 + (i % 8) * 20.5}
            cy={56 + Math.floor(i / 8) * 18}
            r={7}
            fill={["#5b4334", "#33231c", "#7a5a45"][i % 3]}
          />
        ))}
      </>,
    ],
    [
      "Medio",
      "quien predica",
      <>
        <rect width={168} height={104} fill="#c9d6e2" />
        <Bust x={84} y={38} s={1.05} />
        <path d="M56,82 H112 L106,104 H62 Z" fill="#8a5f3f" />
      </>,
    ],
    [
      "Primer plano",
      "la emoción",
      <>
        <rect width={168} height={104} fill="#b7c9d8" />
        <Bust x={84} y={52} s={2.3} shirt="#3f7d58" />
        <g fill="none" stroke="#33231c" strokeWidth={3} strokeLinecap="round">
          <path d="M64,56 q7,5 14,0 M90,56 q7,5 14,0 M76,76 q8,6 16,0" />
        </g>
      </>,
    ],
    [
      "Detalle",
      "la Biblia abierta",
      <>
        <rect width={168} height={104} fill="#8a6a4e" />
        <path d="M84,34 q-30,-14 -62,-2 V84 q32,-12 62,2 Z" fill="#fdfdf6" />
        <path d="M84,34 q30,-14 62,-2 V84 q-32,-12 -62,2 Z" fill="#f4f1e4" />
        <path
          d="M34,46 q20,-5 40,1 M34,56 q20,-5 40,1 M34,66 q20,-5 40,1 M94,47 q20,-6 40,-1 M94,57 q20,-6 40,-1 M94,67 q20,-6 40,-1"
          stroke="#9aa3ab"
          strokeWidth={2.5}
          fill="none"
        />
        <path d="M168,104 L128,92 q-14,-10 -4,-16 q14,-2 44,10 Z" fill="#bd8159" />
      </>,
    ],
  ];
  return (
    <Fig h={316}>
      {tiles.map(([name, idea, art], i) => {
        const x = 4 + (i % 2) * 184;
        const y = 4 + Math.floor(i / 2) * 158;
        return (
          <g key={name}>
            <Photo x={x} y={y} w={168} h={104} id={`pl-${i}`}>
              {art}
            </Photo>
            <T x={x + 4} y={y + 124} size={14} bold>
              {name}
            </T>
            <T x={x + 4} y={y + 141} size={12.5} fill={K.muted}>
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function CorteRetrato() {
  // Líneas de corte sobre una figura de pie.
  const cuts: [number, boolean, string][] = [
    [88, false, "cuello"],
    [128, true, "pecho"],
    [168, false, "codos y muñecas"],
    [196, true, "cintura"],
    [262, true, "medio muslo"],
    [292, false, "rodillas"],
    [342, false, "tobillos"],
  ];
  return (
    <Fig h={372}>
      <rect x={4} y={4} width={150} height={364} rx={12} fill="#dfe8ef" />
      <g strokeLinecap="round">
        <path d="M66,210 V340 M92,210 V340" stroke="#33485f" strokeWidth={20} />
        <path d="M60,356 H72 M88,356 H100" stroke="#22303f" strokeWidth={14} />
        <path
          d="M52,112 L38,164 L44,208 M106,112 L120,164 L114,208"
          stroke="#0b4f86"
          strokeWidth={14}
          fill="none"
          strokeLinejoin="round"
        />
        <circle cx={44} cy={214} r={7} fill="#bd8159" />
        <circle cx={114} cy={214} r={7} fill="#bd8159" />
      </g>
      <path d="M50,104 q29,-14 58,0 L104,214 H54 Z" fill="#0b4f86" />
      <rect x={72} y={74} width={14} height={24} fill="#a86f4c" />
      <circle cx={79} cy={52} r={24} fill="#bd8159" />
      <path d="M54,50 q0,-28 25,-28 t25,28 q-11,-13 -25,-13 t-25,13 Z" fill="#33231c" />
      {cuts.map(([y, ok, name]) => (
        <g key={name}>
          <path
            d={`M12,${y} H176`}
            stroke={ok ? K.teal : K.alert}
            strokeWidth={2.5}
            strokeDasharray={ok ? undefined : "6 5"}
          />
          <Mark x={188} y={y} ok={ok} r={10} />
          <T x={206} y={y + 5} size={13.5} bold={ok} fill={ok ? K.fg : K.muted}>
            {name}
          </T>
        </g>
      ))}
      <T x={176} y={30} size={12.5} bold fill={K.blueText}>
        ¿Dónde puede terminar
      </T>
      <T x={176} y={47} size={12.5} bold fill={K.blueText}>
        el borde de la foto?
      </T>
    </Fig>
  );
}

export function Discrecion() {
  return (
    <Fig h={352}>
      <Box x={4} y={4} w={352} h={240} fill="#efe6d8" />
      <rect
        x={90}
        y={12}
        width={180}
        height={48}
        rx={8}
        fill={K.alertSoft}
        stroke={K.alert}
        strokeWidth={2}
        strokeDasharray="7 5"
      />
      <T x={180} y={33} size={13} bold fill="#7a2c1b" anchor="middle">
        Plataforma
      </T>
      <T x={180} y={50} size={12} fill="#7a2c1b" anchor="middle">
        solo con autorización
      </T>
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={74} y={84 + r * 38} width={88} height={16} rx={4} fill="#9a7552" />
          <rect x={198} y={84 + r * 38} width={88} height={16} rx={4} fill="#9a7552" />
        </g>
      ))}
      <path d="M180,74 V232" stroke="#b8452f" strokeWidth={3} strokeDasharray="6 6" />
      <Mark x={180} y={152} ok={false} r={12} />
      {[36, 324].map((x) => (
        <g key={x}>
          <Arrow
            points={[
              [x, 226],
              [x, 80],
            ]}
            color="#0e7a75"
          />
          <circle cx={x} cy={160} r={18} fill="#0e7a75" />
          <Camera x={x - 11} y={149} width={22} height={22} color="#fff" />
        </g>
      ))}
      <rect x={4} y={254} width={14} height={14} rx={4} fill="#0e7a75" />
      <T x={26} y={266} size={13} bold>
        Muévete por los costados
      </T>
      {(
        [
          [Zap, "Sin flash", 4],
          [Ban, "Sin sonido", 124],
          [Clock, "Con calma", 244],
        ] as const
      ).map(([Icon, label, x]) => (
        <g key={label}>
          <Box x={x} y={282} w={112} h={66} />
          <Icon x={x + 45} y={292} width={22} height={22} color={K.blue} />
          <T x={x + 56} y={335} size={13} bold anchor="middle">
            {label}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function Seleccion() {
  const steps: [string, string, string, number, string][] = [
    ["500", "tomadas", "todo lo que salió de la cámara", 352, "#0b3970"],
    ["200", "bien hechas", "fuera: movidas, desenfocadas, ojos cerrados", 296, "#066a9b"],
    ["60", "cuentan algo", "fuera: las repetidas", 240, "#0e7a75"],
    ["15", "se publican", "las que dignifican y resumen el evento", 184, "#8a5f00"],
  ];
  return (
    <Fig h={318}>
      {steps.map(([n, name, idea, w, color], i) => {
        const y = 4 + i * 74;
        return (
          <g key={n}>
            <path d={`M${180 - w / 2},${y} h${w} l-14,42 h${-(w - 28)} Z`} fill={color} />
            <T x={180} y={y + 27} size={17} bold fill="#fff" anchor="middle">
              {`${n} ${name}`}
            </T>
            <T x={180} y={y + 60} size={12.5} fill={K.muted} anchor="middle">
              {idea}
            </T>
          </g>
        );
      })}
      <T x={180} y={312} size={12} bold fill={K.blueText} anchor="middle">
        Cifras de ejemplo. El resto se guarda ordenado.
      </T>
    </Fig>
  );
}

export function EdicionHonesta() {
  const yes = [
    [Crop, "Recortar y enderezar"],
    [Sun, "Aclarar u oscurecer"],
    [Palette, "Corregir el color"],
  ] as const;
  const no = [
    [UserX, "Borrar o agregar gente"],
    [Clock, "Cambiar lo que pasó"],
    [Aperture, "Deformar rostros o cuerpos"],
  ] as const;
  return (
    <Fig h={330}>
      <Photo x={4} y={4} w={168} h={104} id="eh-a">
        <g transform="rotate(-7 84 52) scale(1.4) translate(-10 -14)" opacity={0.6}>
          <Landscape />
        </g>
        <rect width={168} height={104} fill="#22303f" opacity={0.35} />
      </Photo>
      <Photo x={188} y={4} w={168} h={104} id="eh-b">
        <g transform="scale(1.2)">
          <Landscape />
        </g>
      </Photo>
      <T x={88} y={126} size={12.5} fill={K.muted} anchor="middle">
        torcida y oscura
      </T>
      <T x={272} y={126} size={12.5} fill={K.muted} anchor="middle">
        derecha y con luz
      </T>
      {(
        [
          [4, true, "Sí", yes],
          [184, false, "No", no],
        ] as const
      ).map(([x, ok, title, items]) => (
        <g key={title}>
          <Box x={x} y={140} w={172} h={184} fill={ok ? K.blueSoft : K.alertSoft} />
          <Mark x={x + 22} y={162} ok={ok} />
          <T x={x + 42} y={167} size={15} bold>
            {title}
          </T>
          {items.map(([Icon, label], i) => {
            const words = label.split(" ");
            const cut = Math.ceil(words.length / 2);
            return (
              <g key={label}>
                <Icon
                  x={x + 13}
                  y={188 + i * 45}
                  width={20}
                  height={20}
                  color={ok ? K.teal : K.alert}
                />
                <T x={x + 42} y={196 + i * 45} size={13}>
                  {[words.slice(0, cut).join(" "), words.slice(cut).join(" ")]}
                </T>
              </g>
            );
          })}
        </g>
      ))}
    </Fig>
  );
}

export function Metadatos() {
  return (
    <Fig h={296}>
      <Photo x={4} y={4} w={352} h={120} id="me-a">
        <rect width={352} height={120} fill="#a9d3e8" />
        <rect y={92} width={352} height={28} fill="#8db887" />
        <path d="M120,96 V54 L176,20 L232,54 V96 Z" fill="#f3e3c8" stroke="#b79a72" />
        <rect x={166} y={66} width={20} height={30} fill="#8a5a3a" />
        <rect x={134} y={62} width={18} height={16} fill="#7fb6cf" />
        <rect x={200} y={62} width={18} height={16} fill="#7fb6cf" />
        <circle cx={60} cy={76} r={22} fill="#3f7d58" />
        <circle cx={296} cy={76} r={22} fill="#3f7d58" />
      </Photo>
      <T x={4} y={148} size={12.5} bold fill={K.blueText}>
        LO QUE LA FOTO GUARDA POR DENTRO
      </T>
      {(
        [
          [Clock, "Fecha y hora", "15 mar., 10:32 a. m.", true],
          [Camera, "Cámara", "modelo del celular", true],
          [MapPin, "Ubicación GPS", "la dirección de la casa", false],
        ] as const
      ).map(([Icon, name, value, ok], i) => (
        <g key={name}>
          <Box
            x={4}
            y={158 + i * 45}
            w={352}
            h={38}
            rx={10}
            fill={ok ? K.soft : K.alertSoft}
            stroke={ok ? undefined : K.alert}
          />
          <Icon x={16} y={168 + i * 45} width={18} height={18} color={ok ? K.blue : K.alert} />
          <T x={44} y={182 + i * 45} size={13.5} bold>
            {name}
          </T>
          <T x={164} y={182 + i * 45} size={13} fill={K.muted}>
            {value}
          </T>
          {ok ? null : <Mark x={336} y={177 + i * 45} ok={false} r={10} />}
        </g>
      ))}
    </Fig>
  );
}
