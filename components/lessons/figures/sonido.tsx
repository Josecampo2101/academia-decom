import { AudioLines, FileAudio, Folder, Mic, Music, Speaker, Volume2, VolumeX } from "lucide-react";
import { Bust } from "./camara";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const n1 = (n: number) => Math.round(n * 10) / 10;

/** Onda como trazo: `amp` es la altura, `cycles` cuántas vueltas da y `clip` el tope al que se recorta. */
function wave(
  x: number,
  y: number,
  w: number,
  amp: number,
  cycles: number,
  phase = 0,
  clip = Infinity,
) {
  const steps = Math.max(40, cycles * 16);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const v = amp * Math.sin((i / steps) * cycles * Math.PI * 2 + phase);
    return `${i ? "L" : "M"}${n1(x + (i / steps) * w)},${n1(y - Math.max(-clip, Math.min(clip, v)))}`;
  }).join(" ");
}

// Forma de onda en barras, como la muestra un editor de audio. Alturas fijas para que siempre se vea igual.
const SHAPE = [
  3, 7, 12, 18, 14, 20, 16, 9, 5, 8, 15, 20, 17, 11, 19, 13, 6, 4, 10, 16, 20, 15, 8, 12, 18, 14, 7,
  4, 9, 13, 17, 11, 6, 3,
];
function Clip({
  x,
  y,
  w,
  h,
  scale = 1,
  max = Infinity,
  color,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  scale?: number;
  max?: number;
  color: string;
}) {
  const step = w / SHAPE.length;
  return (
    <>
      {SHAPE.map((v, i) => {
        const bar = Math.min(max, (v / 20) * h * scale);
        return (
          <rect
            key={i}
            x={n1(x + i * step)}
            y={n1(y - bar / 2)}
            width={n1(step * 0.62)}
            height={n1(bar)}
            rx={1}
            fill={color}
          />
        );
      })}
    </>
  );
}

export function Propagacion() {
  const cols = [
    { name: "Se refleja", where: "pared, vidrio", effect: ["eco y", "retumbo"], fill: "#9aa9b8" },
    {
      name: "Se absorbe",
      where: "cortina, gente",
      effect: ["suena más", "claro"],
      fill: "#a34a3a",
    },
    {
      name: "Se transmite",
      where: "pared delgada",
      effect: ["lo oye", "el vecino"],
      fill: "#d9c39a",
    },
  ];
  return (
    <Fig h={286}>
      {cols.map((c, i) => {
        const x = 4 + i * 119;
        return (
          <g key={c.name}>
            <Box x={x} y={4} w={114} h={150} />
            <Speaker x={x + 8} y={62} width={28} height={28} color={K.blue} />
            {i === 1 ? (
              <path d={`M${x + 76},16 q8,20 0,40 q-8,20 0,40 q8,20 0,40 h16 V16 Z`} fill={c.fill} />
            ) : (
              <rect x={x + 76} y={16} width={i === 2 ? 7 : 16} height={120} fill={c.fill} />
            )}
            <Arrow
              points={[
                [x + 40, 70],
                [x + 74, 56],
              ]}
            />
            {i === 0 ? (
              <Arrow
                points={[
                  [x + 73, 84],
                  [x + 38, 104],
                ]}
                color={K.alert}
              />
            ) : null}
            {i === 1 ? <Mark x={x + 58} y={96} ok r={9} /> : null}
            {i === 2 ? (
              <Arrow
                points={[
                  [x + 84, 76],
                  [x + 108, 76],
                ]}
                color={K.alert}
              />
            ) : null}
            <T x={x + 57} y={176} size={13.5} bold anchor="middle">
              {c.name}
            </T>
            <T x={x + 57} y={193} size={12} fill={K.muted} anchor="middle">
              {c.where}
            </T>
            <T x={x + 57} y={214} size={12.5} bold fill={K.blueText} anchor="middle">
              {c.effect}
            </T>
          </g>
        );
      })}
      <Box x={4} y={242} w={352} h={40} fill={K.blueSoft} />
      <T x={180} y={267} size={12.5} bold anchor="middle">
        Templo lleno: menos retumbo que vacío
      </T>
    </Fig>
  );
}

export function FrecuenciaAmplitud() {
  const rows: [string, string, string, string, number, number][] = [
    ["Grave", "ondas anchas", "Agudo", "ondas apretadas", 2, 7],
    ["Suave", "ondas bajas", "Fuerte", "ondas altas", 4, 4],
  ];
  return (
    <Fig h={342}>
      {rows.map(([a, ai, b, bi, ca, cb], i) => {
        const y = 4 + i * 112;
        return (
          <g key={a}>
            <Box x={4} y={y} w={172} h={104} />
            <Box x={184} y={y} w={172} h={104} />
            <path
              d={wave(20, y + 34, 140, i ? 7 : 20, ca)}
              stroke={K.blue}
              strokeWidth={3}
              fill="none"
            />
            <path
              d={wave(200, y + 34, 140, i ? 25 : 20, cb)}
              stroke={K.blue}
              strokeWidth={3}
              fill="none"
            />
            <T x={90} y={y + 79} size={14} bold anchor="middle">
              {a}
            </T>
            <T x={90} y={y + 96} size={12} fill={K.muted} anchor="middle">
              {ai}
            </T>
            <T x={270} y={y + 79} size={14} bold anchor="middle">
              {b}
            </T>
            <T x={270} y={y + 96} size={12} fill={K.muted} anchor="middle">
              {bi}
            </T>
          </g>
        );
      })}
      <Box x={4} y={228} w={352} h={110} fill={K.alertSoft} />
      <path d={wave(20, 262, 130, 20, 3)} stroke={K.blue} strokeWidth={3} fill="none" />
      <path d={wave(20, 262, 130, 20, 3, Math.PI)} stroke={K.teal} strokeWidth={3} fill="none" />
      <Arrow
        points={[
          [160, 262],
          [196, 262],
        ]}
        color={K.muted}
      />
      <path d="M208,262 H340" stroke={K.alert} strokeWidth={3} />
      <T x={274} y={252} size={12.5} bold anchor="middle">
        silencio
      </T>
      <T x={180} y={307} size={13} bold anchor="middle">
        En contrafase se cancelan
      </T>
      <T x={180} y={325} size={12} fill={K.muted} anchor="middle">
        una sube justo cuando la otra baja
      </T>
    </Fig>
  );
}

export function Decibelios() {
  const rows: [number, string, string][] = [
    [30, "Biblioteca", "#0e7a75"],
    [60, "Conversación", "#0e7a75"],
    [80, "Calle con tráfico", "#8a5f00"],
    [95, "Culto con banda", "#b8452f"],
    [110, "Concierto muy fuerte", "#b8452f"],
  ];
  return (
    <Fig h={286}>
      {rows.map(([db, name, color], i) => {
        const y = 4 + i * 44;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={37} rx={9} />
            <rect x={4} y={y} width={(db / 110) * 352} height={37} rx={9} fill={color} />
            <T x={16} y={y + 24} size={14} bold fill="#fff">
              {`${db} dB`}
            </T>
            <T x={db < 50 ? 112 : 86} y={y + 24} size={13} bold fill={db < 50 ? K.fg : "#fff"}>
              {name}
            </T>
          </g>
        );
      })}
      <T x={180} y={246} size={13.5} bold fill={K.blueText} anchor="middle">
        +10 dB se siente como el doble de fuerte
      </T>
      <T x={180} y={266} size={12.5} fill={K.muted} anchor="middle">
        {["Valores aproximados. Entre más fuerte,", "menos tiempo aguanta el oído sin dañarse."]}
      </T>
    </Fig>
  );
}

export function Conversion() {
  const steps = 12;
  return (
    <Fig h={318}>
      <Mic x={18} y={24} width={36} height={36} color={K.blue} />
      <T x={36} y={78} size={12.5} bold anchor="middle">
        Voz
      </T>
      <path d={wave(76, 42, 260, 26, 2)} stroke={K.blue} strokeWidth={3.5} fill="none" />
      <T x={206} y={90} size={12.5} fill={K.muted} anchor="middle">
        señal analógica: continua, como la onda
      </T>
      <Arrow
        points={[
          [206, 98],
          [206, 116],
        ]}
      />
      <Box x={96} y={120} w={220} h={34} fill={K.blue} />
      <T x={206} y={142} size={14} bold fill="#fff" anchor="middle">
        ADC: mide y anota números
      </T>
      <Arrow
        points={[
          [206, 156],
          [206, 174],
        ]}
      />
      {Array.from({ length: steps }, (_, i) => {
        const v = 26 * Math.sin(((i + 0.5) / steps) * 4 * Math.PI);
        const x = 76 + (i * 260) / steps;
        return (
          <rect
            key={i}
            x={n1(x)}
            y={n1(Math.min(208, 208 - v))}
            width={19}
            height={n1(Math.max(2, Math.abs(v)))}
            fill={K.teal}
          />
        );
      })}
      <path d="M76,208 H336" stroke={K.muted} strokeWidth={1.5} />
      <T x={206} y={254} size={12.5} fill={K.muted} anchor="middle">
        señal digital: escalones, puros números
      </T>
      <Box x={4} y={270} w={352} h={44} />
      <Volume2 x={18} y={281} width={22} height={22} color={K.teal} />
      <T x={52} y={297} size={13}>
        El DAC hace el camino de regreso al parlante
      </T>
    </Fig>
  );
}

export function Muestreo() {
  const dots = (y: number, count: number, color: string) => {
    const pts = Array.from({ length: count + 1 }, (_, i) => [
      n1(24 + (i / count) * 312),
      n1(y - 28 * Math.sin((i / count) * 6 * Math.PI)),
    ]);
    return (
      <>
        <path
          d={wave(24, y, 312, 28, 3)}
          stroke={K.muted}
          strokeWidth={2}
          strokeDasharray="4 4"
          fill="none"
          opacity={0.7}
        />
        <polyline
          points={pts.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
        />
        {pts.map(([x, py]) => (
          <circle key={x} cx={x} cy={py} r={3.6} fill={color} />
        ))}
      </>
    );
  };
  return (
    <Fig h={308}>
      <Box x={4} y={4} w={352} h={118} fill={K.alertSoft} />
      {dots(46, 7, "#b8452f")}
      <Mark x={24} y={100} ok={false} r={9} />
      <T x={42} y={105} size={13} bold>
        Pocas mediciones: la onda se pierde
      </T>
      <Box x={4} y={132} w={352} h={118} fill={K.blueSoft} />
      {dots(174, 36, "#0e7a75")}
      <Mark x={24} y={228} ok r={9} />
      <T x={42} y={233} size={13} bold>
        Muchas mediciones: la onda se conserva
      </T>
      <T x={90} y={276} size={16} bold fill={K.blueText} anchor="middle">
        44,1 kHz
      </T>
      <T x={90} y={295} size={12.5} fill={K.muted} anchor="middle">
        música
      </T>
      <T x={270} y={276} size={16} bold fill={K.blueText} anchor="middle">
        48 kHz
      </T>
      <T x={270} y={295} size={12.5} fill={K.muted} anchor="middle">
        video
      </T>
    </Fig>
  );
}

export function Saturacion() {
  const rows: [string, string, number, boolean, string][] = [
    ["Muy bajo", "al subirlo, sube el ruido", 0.28, false, "#8a5f00"],
    ["Con margen", "picos cerca de −6 dBFS", 0.72, true, "#0e7a75"],
    ["Saturado", "se recorta y no tiene arreglo", 1.7, false, "#b8452f"],
  ];
  return (
    <Fig h={330}>
      {rows.map(([name, idea, s, ok, color], i) => {
        const y = 4 + i * 109;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={101} />
            <path
              d={`M12,${y + 8} H348 M12,${y + 62} H348`}
              stroke={K.alert}
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <Clip x={16} y={y + 35} w={284} h={54} scale={s} max={54} color={color} />
            <T x={344} y={y + 23} size={11} bold fill={K.alert} anchor="end">
              0 dBFS
            </T>
            <Mark x={24} y={y + 83} ok={ok} r={9} />
            <T x={42} y={y + 88} size={13.5} bold>
              {name}
            </T>
            <T x={136} y={y + 88} size={12.5} fill={K.muted}>
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function TiposMicrofono() {
  const names: [string, string[]][] = [
    ["Dinámico", ["predicador, cantantes", "aguanta volumen alto"]],
    ["Condensador", ["grabar voz, coros", "muy detallado"]],
    ["De solapa", ["quien se mueve", "discreto, manos libres"]],
    ["Diadema", ["siempre a la misma", "distancia de la boca"]],
  ];
  const art = [
    <g key="d" transform="rotate(35 86 52)">
      <rect x={78} y={44} width={16} height={52} rx={6} fill="#33485f" />
      <rect
        x={74}
        y={14}
        width={24}
        height={32}
        rx={12}
        fill="#8fa3b7"
        stroke="#53687d"
        strokeWidth={2}
      />
      <path d="M74,38 H98" stroke="#53687d" strokeWidth={3} />
    </g>,
    <g key="c">
      <circle cx={86} cy={48} r={36} fill="none" stroke="#53687d" strokeWidth={3} />
      <rect
        x={70}
        y={18}
        width={32}
        height={34}
        rx={14}
        fill="#c9d4de"
        stroke="#53687d"
        strokeWidth={2}
      />
      <rect x={70} y={50} width={32} height={26} rx={4} fill="#33485f" />
      <path d="M86,84 V100" stroke="#53687d" strokeWidth={5} />
    </g>,
    <g key="l">
      <path d="M44,100 L62,22 L86,58 L110,22 L128,100 Z" fill="#0b4f86" />
      <path d="M62,22 L86,58 L110,22 L98,16 H74 Z" fill="#fff" />
      <rect x={96} y={52} width={9} height={17} rx={4} fill="#22303f" />
      <path d="M100,69 q-6,16 4,31" stroke="#22303f" strokeWidth={2} fill="none" />
    </g>,
    <g key="h">
      <Bust x={86} y={46} s={1.05} shirt="#3f7d58" />
      <path d="M104,44 q2,18 -12,16" stroke="#22303f" strokeWidth={2.5} fill="none" />
      <circle cx={91} cy={60} r={4} fill="#22303f" />
    </g>,
  ];
  return (
    <Fig h={338}>
      {names.map(([name, idea], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 168;
        return (
          <g key={name}>
            <rect x={x} y={y} width={172} height={104} rx={12} fill="#dfe8ef" />
            <svg x={x} y={y} width={172} height={104} viewBox="0 0 172 104">
              {art[i]}
            </svg>
            <T x={x + 86} y={y + 124} size={14} bold anchor="middle">
              {name}
            </T>
            <T x={x + 86} y={y + 141} size={12} fill={K.muted} anchor="middle">
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function Patrones() {
  const polar = (cx: number, cy: number, fn: (a: number) => number) =>
    `M${Array.from({ length: 73 }, (_, i) => {
      const a = (i * 5 * Math.PI) / 180;
      const r = 44 * Math.abs(fn(a));
      return `${n1(cx + r * Math.sin(a))},${n1(cy - r * Math.cos(a))}`;
    }).join(" L")} Z`;
  const items: [string, string[], (a: number) => number][] = [
    ["Cardioide", ["de frente; el más", "usado en vivo"], (a) => 0.5 + 0.5 * Math.cos(a)],
    ["Supercardioide", ["más cerrado, con", "algo de atrás"], (a) => 0.37 + 0.63 * Math.cos(a)],
    ["Omnidireccional", ["por todos lados:", "ambiente, grupo"], () => 0.9],
    ["Bidireccional", ["adelante y atrás:", "dos personas"], (a) => Math.cos(a)],
  ];
  return (
    <Fig h={372}>
      {items.map(([name, idea, fn], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 186;
        const cx = x + 86;
        const cy = y + 66;
        return (
          <g key={name}>
            <Box x={x} y={y} w={172} h={122} />
            <circle cx={cx} cy={cy} r={48} fill="none" stroke={K.line} strokeWidth={1.5} />
            <path
              d={`M${cx - 48},${cy} h96 M${cx},${cy - 48} v96`}
              stroke={K.line}
              strokeWidth={1.5}
            />
            <path
              d={polar(cx, cy, fn)}
              fill={K.teal}
              opacity={0.5}
              stroke={K.teal}
              strokeWidth={2}
            />
            <circle cx={cx} cy={cy} r={6} fill={K.fg} />
            <T x={x + 10} y={y + 20} size={11} fill={K.muted}>
              frente ↑
            </T>
            <T x={cx} y={y + 142} size={13.5} bold anchor="middle">
              {name}
            </T>
            <T x={cx} y={y + 158} size={12} fill={K.muted} anchor="middle">
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

function Profile({ x, y }: { x: number; y: number }) {
  // Cabeza de perfil mirando a la derecha; la boca queda en (x+30, y+16).
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-22,64 q2,-26 26,-26 h6 q18,2 20,26 Z" fill="#0b4f86" />
      <rect x={-8} y={20} width={18} height={24} fill="#a86f4c" />
      <path
        d="M-22,-4 a24,24 0 0 1 46,-10 l3,12 l7,9 l-7,3 l1,7 q-1,12 -14,11 l-14,-2 q-20,-4 -22,-30 Z"
        fill="#bd8159"
      />
      <path
        d="M-24,2 q-6,-36 24,-36 q22,0 25,20 q-18,-6 -26,4 q-4,16 -14,22 q-8,0 -9,-10 Z"
        fill="#33231c"
      />
      <path d="M28,17 h-8" stroke="#6b3b2c" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
}

export function DistanciaMicrofono() {
  const rows: [string, number, boolean, string[]][] = [
    ["Pegado", 40, false, ["retumba y se oyen", "golpes en «p» y «b»"]],
    ["5 a 15 cm", 74, true, ["voz clara y pareja;", "un poco de lado"]],
    ["Lejos", 146, false, ["voz débil: entra", "el ruido del lugar"]],
  ];
  return (
    <Fig h={330}>
      {rows.map(([name, d, ok, idea], i) => {
        const y = 4 + i * 109;
        return (
          <g key={name}>
            <rect x={4} y={y} width={212} height={101} rx={12} fill="#dfe8ef" />
            <Profile x={40} y={y + 36} />
            <g transform={`rotate(${i === 1 ? 24 : 0} ${d + 30} ${y + 53})`}>
              <rect
                x={d + 30}
                y={y + 43}
                width={18}
                height={20}
                rx={9}
                fill="#8fa3b7"
                stroke="#53687d"
                strokeWidth={2}
              />
              <rect x={d + 46} y={y + 47} width={24} height={12} rx={4} fill="#33485f" />
            </g>
            <Mark x={236} y={y + 24} ok={ok} r={10} />
            <T x={254} y={y + 29} size={14.5} bold>
              {name}
            </T>
            <T x={226} y={y + 56} size={12.5} fill={K.muted}>
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function Acople() {
  return (
    <Fig h={296}>
      <Box x={4} y={4} w={352} h={136} fill={K.alertSoft} />
      <Speaker x={34} y={42} width={48} height={48} color={K.alert} />
      <Mic x={274} y={42} width={48} height={48} color={K.alert} transform="rotate(-20 298 66)" />
      <Arrow
        points={[
          [92, 50],
          [262, 50],
        ]}
        color={K.alert}
      />
      <Arrow
        points={[
          [262, 84],
          [92, 84],
        ]}
        color={K.alert}
      />
      <T x={178} y={40} size={12} anchor="middle">
        el sonido entra al micrófono
      </T>
      <T x={178} y={104} size={12} anchor="middle">
        y vuelve a salir, cada vez más fuerte
      </T>
      <Mark x={116} y={124} ok={false} r={9} />
      <T x={134} y={129} size={13} bold>
        Chillido (acople)
      </T>
      <Box x={4} y={150} w={352} h={142} fill={K.blueSoft} />
      <g transform="translate(20 0)">
        <Speaker x={240} y={188} width={44} height={44} color={K.blue} />
        <Arrow
          points={[
            [290, 210],
            [326, 210],
          ]}
        />
        <T x={262} y={252} size={12} fill={K.muted} anchor="middle">
          hacia el público
        </T>
        <Bust x={62} y={186} s={0.95} />
        <rect
          x={88}
          y={186}
          width={13}
          height={16}
          rx={6}
          fill="#8fa3b7"
          stroke="#53687d"
          strokeWidth={2}
        />
        <rect x={99} y={190} width={18} height={8} rx={3} fill="#33485f" />
        <path d="M132,170 V236" stroke={K.teal} strokeWidth={3} strokeDasharray="6 5" />
        <T x={142} y={200} size={12} fill={K.muted}>
          {["micrófono", "detrás del", "parlante"]}
        </T>
      </g>
      <Mark x={116} y={274} ok r={9} />
      <T x={134} y={279} size={13} bold>
        El sonido no regresa
      </T>
    </Fig>
  );
}

export function CanalConsola() {
  const parts: [number, string, string][] = [
    [40, "Ganancia", "cuánta señal entra: va primero"],
    [94, "Ecualizador", "graves, medios y agudos"],
    [160, "Auxiliares", "a monitores o a la transmisión"],
    [212, "Paneo", "a la izquierda o a la derecha"],
    [292, "Fader", "el volumen en la mezcla"],
  ];
  const knob = (y: number, c: string, x = 50) => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={12} fill={c} />
      <path d={`M${x},${y} l5,-9`} stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </g>
  );
  return (
    <Fig h={356}>
      <rect x={4} y={4} width={92} height={348} rx={10} fill="#22303f" />
      <T x={50} y={22} size={10.5} bold fill="#cfe3f3" anchor="middle">
        CANAL 1
      </T>
      {knob(40, "#c4312d")}
      {knob(72, "#066a9b")}
      {knob(98, "#066a9b")}
      {knob(124, "#066a9b")}
      {knob(158, "#0e7a75", 34)}
      {knob(158, "#0e7a75", 66)}
      {knob(208, "#8a5f00")}
      <rect x={46} y={236} width={8} height={104} rx={4} fill="#0f1a26" />
      <rect x={32} y={280} width={36} height={18} rx={4} fill="#e6edf3" />
      <path d="M34,289 h32" stroke="#22303f" strokeWidth={2} />
      {parts.map(([y, name, idea], i) => (
        <g key={name}>
          <path d={`M98,${y} H120`} stroke={K.blue} strokeWidth={2} />
          <Badge x={132} y={y} n={i + 1} />
          <T x={152} y={y + 1} size={14} bold>
            {name}
          </T>
          <T x={152} y={y + 18} size={12} fill={K.muted}>
            {idea}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function Ganancia() {
  const cols: [string, string[], number, boolean][] = [
    ["Muy baja", ["se oye", "el soplido"], 3, false],
    ["Correcta", ["fuerte,", "sin rojo"], 8, true],
    ["Muy alta", ["la voz", "se rompe"], 12, false],
  ];
  return (
    <Fig h={292}>
      {cols.map(([name, idea, level, ok], i) => {
        const x = 4 + i * 119;
        return (
          <g key={name}>
            <rect x={x} y={4} width={114} height={184} rx={12} fill="#22303f" />
            {Array.from({ length: 12 }, (_, k) => {
              const on = k < level;
              const c = k > 9 ? "#ff5a45" : k > 7 ? "#ffc53d" : "#3ddc97";
              return (
                <rect
                  key={k}
                  x={x + 37}
                  y={168 - k * 13.5}
                  width={40}
                  height={10}
                  rx={2}
                  fill={c}
                  opacity={on ? 1 : 0.15}
                />
              );
            })}
            <Mark x={x + 57} y={210} ok={ok} />
            <T x={x + 57} y={242} size={14} bold anchor="middle">
              {name}
            </T>
            <T x={x + 57} y={260} size={12.5} fill={K.muted} anchor="middle">
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function ConectoresAudio() {
  const jack = (rings: number) => (
    <>
      <rect x={6} y={16} width={34} height={20} rx={4} fill="#33485f" />
      <rect x={40} y={20} width={44} height={12} fill="#c9d4de" />
      <path d="M84,20 l12,3 v6 l-12,3 Z" fill="#c9d4de" />
      <rect x={82} y={20} width={3} height={12} fill="#22303f" />
      {rings > 1 ? <rect x={70} y={20} width={3} height={12} fill="#22303f" /> : null}
    </>
  );
  const rows = [
    {
      name: "XLR",
      idea: ["tres pines con seguro", "micrófonos"],
      bal: true,
      art: (
        <>
          <circle cx={52} cy={26} r={25} fill="#33485f" />
          <circle cx={52} cy={26} r={19} fill="#8fa3b7" />
          {[
            [44, 20],
            [60, 20],
            [52, 35],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={3.6} fill="#22303f" />
          ))}
        </>
      ),
    },
    { name: "TRS", idea: ["dos anillos negros", "líneas, audífonos"], bal: true, art: jack(2) },
    { name: "TS", idea: ["un anillo negro", "guitarra, teclado"], bal: false, art: jack(1) },
    {
      name: "RCA",
      idea: ["rojo y blanco", "equipos de casa"],
      bal: false,
      art: (
        <>
          {[
            [6, "#c4312d"],
            [30, "#f2f5f8"],
          ].map(([y, c]) => (
            <g key={y}>
              <rect
                x={8}
                y={y as number}
                width={36}
                height={17}
                rx={4}
                fill={c as string}
                stroke="#8fa3b7"
              />
              <rect x={44} y={(y as number) + 2} width={18} height={13} fill="#c9d4de" />
              <rect x={62} y={(y as number) + 6} width={14} height={5} rx={2} fill="#c9d4de" />
            </g>
          ))}
        </>
      ),
    },
  ];
  return (
    <Fig h={318}>
      {rows.map(({ name, idea, bal, art }, i) => {
        const y = 4 + i * 70;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={62} />
            <rect x={10} y={y + 5} width={112} height={52} rx={8} fill="#dfe8ef" />
            <g transform={`translate(14 ${y + 5})`}>{art}</g>
            <T x={134} y={y + 24} size={15} bold>
              {name}
            </T>
            <T x={134} y={y + 41} size={12} fill={K.muted}>
              {idea}
            </T>
            <rect
              x={268}
              y={y + 19}
              width={80}
              height={24}
              rx={12}
              fill={bal ? "#0e7a75" : "#8a5f00"}
            />
            <T x={308} y={y + 35} size={11.5} bold fill="#fff" anchor="middle">
              {bal ? "balanceado" : "no balanc."}
            </T>
          </g>
        );
      })}
      <T x={4} y={298} size={12.5}>
        {["Balanceado: cables largos sin ruido.", "No balanceado: solo cables cortos."]}
      </T>
    </Fig>
  );
}

export function Ecualizador() {
  const X = (f: number) =>
    n1(20 + ((Math.log10(f) - Math.log10(40)) / (Math.log10(16000) - Math.log10(40))) * 320);
  const zone = (a: number, b: number, fill: string) => (
    <rect x={X(a)} y={14} width={n1(X(b) - X(a))} height={146} fill={fill} />
  );
  return (
    <Fig h={330}>
      <Box x={4} y={4} w={352} h={178} />
      {zone(40, 95, K.alertSoft)}
      {zone(200, 400, K.goldSoft)}
      {zone(2000, 5000, "rgb(25 167 160 / 22%)")}
      <path d="M20,88 H340" stroke={K.muted} strokeWidth={1.5} strokeDasharray="4 4" />
      <path
        d={`M${X(42)},158 C${X(70)},140 ${X(85)},90 ${X(120)},88 C${X(170)},88 ${X(210)},112 ${X(285)},112 C${X(380)},112 ${X(430)},88 ${X(600)},88 L${X(1300)},88 C${X(1900)},88 ${X(2300)},60 ${X(3200)},60 C${X(4600)},60 ${X(5600)},88 ${X(8000)},88 L${X(16000)},88`}
        fill="none"
        stroke={K.blue}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {[100, 1000, 10000].map((f) => (
        <T key={f} x={X(f)} y={175} size={11.5} fill={K.muted} anchor="middle">
          {f < 1000 ? `${f} Hz` : `${f / 1000} kHz`}
        </T>
      ))}
      <Badge x={X(62)} y={32} n={1} />
      <Badge x={X(285)} y={32} n={2} />
      <Badge x={X(3200)} y={32} n={3} />
      {(
        [
          [1, "Se quita lo muy grave", "golpes, viento, manejo del micrófono"],
          [2, "Se baja un poco", "si la voz suena «encajonada»"],
          [3, "Se sube un poco", "para que se entiendan las palabras"],
        ] as const
      ).map(([n, a, b], i) => (
        <g key={n}>
          <Badge x={18} y={210 + i * 44} n={n} />
          <T x={40} y={207 + i * 44} size={14} bold>
            {a}
          </T>
          <T x={40} y={224 + i * 44} size={12.5} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function Compresor() {
  const before = [16, 22, 62, 74, 24, 18, 70, 30, 20, 58];
  const T0 = 40;
  const after = before.map((v) => (v > T0 ? T0 + (v - T0) / 3 : v) * 1.12);
  const panel = (y: number, vals: number[], color: string) => (
    <>
      <Box x={4} y={y} w={352} h={98} />
      {vals.map((v, i) => (
        <rect
          key={i}
          x={20 + i * 32}
          y={n1(y + 90 - v)}
          width={24}
          height={n1(v)}
          rx={3}
          fill={color}
        />
      ))}
    </>
  );
  return (
    <Fig h={306}>
      <T x={4} y={16} size={13} bold>
        Antes: susurros y gritos
      </T>
      {panel(24, before, "#066a9b")}
      <path d={`M10,${114 - T0} H350`} stroke={K.alert} strokeWidth={2} strokeDasharray="6 4" />
      <T x={176} y={114 - T0 - 7} size={12} bold fill={K.alert} anchor="middle">
        umbral
      </T>
      <Arrow
        points={[
          [180, 126],
          [180, 146],
        ]}
      />
      <T x={4} y={166} size={13} bold>
        Después: todo se oye parejo
      </T>
      {panel(174, after, "#0e7a75")}
      <T x={180} y={296} size={12.5} fill={K.muted} anchor="middle">
        Solo baja lo que pasa del umbral; luego se sube todo.
      </T>
    </Fig>
  );
}

export function Mezcla() {
  const groups: [string, [string, number, boolean][]][] = [
    [
      "Predicación",
      [
        ["Voz", 100, true],
        ["Teclado", 34, false],
        ["Resto", 8, false],
      ],
    ],
    [
      "Alabanza",
      [
        ["Voz", 96, true],
        ["Coros", 72, false],
        ["Banda", 62, false],
      ],
    ],
  ];
  return (
    <Fig h={272}>
      {groups.map(([name, faders], g) => {
        const x = 4 + g * 180;
        return (
          <g key={name}>
            <rect x={x} y={4} width={172} height={196} rx={12} fill="#22303f" />
            <T x={x + 86} y={27} size={14} bold fill="#fff" anchor="middle">
              {name}
            </T>
            {faders.map(([label, level, main], i) => {
              const cx = x + 32 + i * 54;
              return (
                <g key={label}>
                  <rect x={cx - 3} y={46} width={6} height={116} rx={3} fill="#0f1a26" />
                  <rect
                    x={cx - 3}
                    y={154 - level}
                    width={6}
                    height={level + 8}
                    rx={3}
                    fill={main ? "#ffbd00" : "#5f95b5"}
                  />
                  <rect
                    x={cx - 17}
                    y={146 - level}
                    width={34}
                    height={16}
                    rx={4}
                    fill={main ? "#ffbd00" : "#c9d4de"}
                  />
                  <T x={cx} y={186} size={12} bold={main} fill="#fff" anchor="middle">
                    {label}
                  </T>
                </g>
              );
            })}
          </g>
        );
      })}
      <T x={180} y={224} size={13.5} bold fill={K.blueText} anchor="middle">
        Primero se pone la voz; lo demás la acompaña
      </T>
      <T x={180} y={244} size={12.5} fill={K.muted} anchor="middle">
        {["Si no se entiende la letra o la palabra,", "baja lo que la tapa antes de subir la voz."]}
      </T>
    </Fig>
  );
}

export function LenguajeRadio() {
  const tracks = [
    {
      icon: Mic,
      name: "Voz",
      color: "#066a9b",
      parts: [
        [60, 76],
        [196, 62],
        [288, 52],
      ],
      idea: "contenido",
    },
    {
      icon: Music,
      name: "Música",
      color: "#0e7a75",
      parts: [
        [0, 92],
        [268, 80],
      ],
      idea: "ambiente",
    },
    {
      icon: AudioLines,
      name: "Efectos",
      color: "#8a5f00",
      parts: [
        [34, 20],
        [262, 16],
      ],
      idea: "realismo",
    },
  ];
  return (
    <Fig h={276}>
      {tracks.map(({ icon: Icon, name, color, parts }, i) => {
        const y = 4 + i * 58;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={50} rx={8} />
            <Icon x={12} y={y + 7} width={18} height={18} color={color} />
            <T x={12} y={y + 41} size={11.5} bold>
              {name}
            </T>
            {parts.map(([a, w]) => {
              const x = 64 + a * 0.82;
              return (
                <g key={a}>
                  <rect x={n1(x)} y={y + 6} width={n1(w * 0.82)} height={38} rx={5} fill={color} />
                  <Clip x={x + 3} y={y + 25} w={w * 0.82 - 6} h={26} color="#ffffffcc" />
                </g>
              );
            })}
          </g>
        );
      })}
      <rect
        x={178}
        y={2}
        width={45}
        height={174}
        rx={6}
        fill={K.goldSoft}
        stroke={K.gold}
        strokeWidth={2}
        strokeDasharray="5 4"
      />
      <VolumeX x={191} y={82} width={20} height={20} color={K.gold} />
      <T x={200} y={194} size={13} bold fill={K.gold} anchor="middle">
        Silencio
      </T>
      <T x={180} y={222} size={12.5} anchor="middle">
        {["La música abre, la voz cuenta, el efecto ubica", "y el silencio deja pensar."]}
      </T>
      <T x={180} y={266} size={12} fill={K.muted} anchor="middle">
        Así se ve una cápsula en el programa de edición.
      </T>
    </Fig>
  );
}

export function ProyectoAudio() {
  return (
    <Fig h={300}>
      <Folder x={8} y={6} width={26} height={26} color={K.gold} fill={K.gold} />
      <T x={42} y={26} size={14} bold>
        2026-03-15_capsula-esperanza
      </T>
      {[
        "Guion",
        "Originales: voz, música, efectos",
        "Sesión del programa",
        "Permisos de la música",
      ].map((t, i) => (
        <g key={t}>
          <path d={`M21,34 V${54 + i * 34} H38`} stroke={K.muted} strokeWidth={1.5} fill="none" />
          <Box x={40} y={39 + i * 34} w={316} h={29} rx={8} />
          <T x={54} y={58 + i * 34} size={13}>
            {t}
          </T>
        </g>
      ))}
      <Arrow
        points={[
          [90, 178],
          [90, 200],
        ]}
      />
      <Box x={4} y={204} w={164} h={64} fill="#0b3970" />
      <FileAudio x={16} y={222} width={26} height={26} color="#fff" />
      <T x={52} y={231} size={15} bold fill="#fff">
        Máster WAV
      </T>
      <T x={52} y={250} size={12} fill="#cfe3f3">
        se guarda
      </T>
      <Arrow
        points={[
          [170, 236],
          [190, 236],
        ]}
      />
      <Box x={194} y={204} w={162} h={64} fill="#0e7a75" />
      <FileAudio x={206} y={222} width={26} height={26} color="#fff" />
      <T x={242} y={231} size={15} bold fill="#fff">
        MP3
      </T>
      <T x={242} y={250} size={12} fill="#e3f5f3">
        se publica
      </T>
      <T x={180} y={292} size={12.5} fill={K.muted} anchor="middle">
        Del WAV siempre puedes sacar otro MP3; al revés no.
      </T>
    </Fig>
  );
}
