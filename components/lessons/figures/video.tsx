import {
  Camera,
  Clapperboard,
  Hand,
  Lightbulb,
  Mic,
  Music,
  Package,
  Smartphone,
  Type,
  Users,
  Video,
  Volume2,
} from "lucide-react";
import type { ReactNode } from "react";
import { Bust, Plaza } from "./camara";
import { Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const n1 = (n: number) => Math.round(n * 10) / 10;

// Persona de pie, de frente: 0,0 es la coronilla y mide 170 de alto.
function Standing({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">
      <path d="M-9,100 V158 M9,100 V158" stroke="#33485f" strokeWidth={14} />
      <path
        d="M-25,58 L-31,82 L-10,92 M25,58 L31,82 L10,92"
        stroke="#c4622d"
        strokeWidth={10}
        fill="none"
        strokeLinejoin="round"
      />
      <path d="M-26,54 q26,-12 52,0 L20,106 H-20 Z" fill="#c4622d" />
      <rect x={-14} y={82} width={28} height={18} rx={2} fill="#22303f" />
      <path d="M0,86 v9 M-3,89 h6" stroke="#ffbd00" strokeWidth={1.5} />
      <rect x={-6} y={34} width={12} height={14} fill="#a86f4c" />
      <circle cy={20} r={18} fill="#bd8159" />
      <path d="M-19,19 q0,-21 19,-21 t19,21 q-8,-10 -19,-10 t-19,10 Z" fill="#33231c" />
      <g stroke="#33231c" strokeWidth={1.6} fill="#33231c">
        <circle cx={-6} cy={20} r={1.4} />
        <circle cx={6} cy={20} r={1.4} />
        <path d="M-5,28 q5,3 10,0" fill="none" />
      </g>
    </g>
  );
}

export function EscalaPlanos() {
  // Cada recuadro muestra a la misma persona, más cerca cada vez.
  const items: [string, string, number, number][] = [
    ["Gran plano general", "¿dónde estamos?", 0.3, 40],
    ["Plano general", "¿qué hace?", 0.52, 5],
    ["Plano medio", "conversación", 0.98, 6],
    ["Primer plano", "emoción", 1.7, 8],
    ["Primerísimo", "intensidad", 3.6, -26],
    ["Detalle", "destaca un objeto", 2.6, -200],
  ];
  return (
    <Fig h={420}>
      {items.map(([name, idea, s, dy], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 140;
        return (
          <g key={name}>
            <Photo x={x} y={y} w={172} h={96} id={`es-${i}`}>
              {i === 0 ? (
                <g transform="translate(0 -20) scale(0.58)">
                  <Plaza />
                </g>
              ) : (
                <>
                  <rect width={172} height={96} fill="#cfe0ea" />
                  <rect y={70} width={172} height={26} fill="#b3c4cf" opacity={i > 2 ? 0 : 1} />
                </>
              )}
              <Standing x={i === 0 ? 40 : 86} y={dy} s={s} />
            </Photo>
            <T x={x + 86} y={y + 113} size={13.5} bold anchor="middle">
              {name}
            </T>
            <T x={x + 86} y={y + 129} size={12} fill={K.muted} anchor="middle">
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function Angulos() {
  const rows: [string, string, number, number][] = [
    ["Picado", "desde arriba: se ve pequeño", 22, 36],
    ["Normal", "a los ojos: neutral, respetuoso", 62, 0],
    ["Contrapicado", "desde abajo: engrandece", 112, -34],
  ];
  return (
    <Fig h={398}>
      <rect x={4} y={4} width={352} height={150} rx={12} fill="#dfe8ef" />
      <rect x={4} y={136} width={352} height={18} fill="#b3c4cf" />
      <Standing x={292} y={36} s={0.62} />
      {rows.map(([name, , y, rot], i) => {
        const color = ["#066a9b", "#0e7a75", "#8a5f00"][i];
        return (
          <g key={name}>
            <path d={`M150,${y} L268,50`} stroke={color} strokeWidth={2.5} strokeDasharray="6 5" />
            <g transform={`rotate(${rot / 2} 128 ${y})`}>
              <rect x={108} y={y - 11} width={30} height={22} rx={4} fill={color} />
              <path d={`M138,${y - 5} l12,-5 v20 l-12,-5 Z`} fill={color} />
            </g>
            <T x={98} y={y + 5} size={13} bold fill="#102d4d" anchor="end">
              {name}
            </T>
          </g>
        );
      })}
      {rows.map(([name, idea], i) => (
        <g key={name}>
          <rect x={4} y={166 + i * 42} width={352} height={35} rx={9} fill={K.soft} />
          <rect
            x={4}
            y={166 + i * 42}
            width={6}
            height={35}
            rx={3}
            fill={["#066a9b", "#0e7a75", "#8a5f00"][i]}
          />
          <T x={20} y={188 + i * 42} size={13.5} bold>
            {name}
          </T>
          <T x={126} y={188 + i * 42} size={12.5} fill={K.muted}>
            {idea}
          </T>
        </g>
      ))}
      <rect x={4} y={296} width={110} height={98} rx={12} fill="#e9dfd0" />
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => (
          <rect
            key={`${r}${c}`}
            x={18 + c * 44}
            y={326 + r * 21}
            width={36}
            height={9}
            rx={3}
            fill="#9a7552"
          />
        )),
      )}
      <circle cx={59} cy={312} r={7} fill="#33231c" />
      <T x={128} y={330} size={13.5} bold>
        Cenital
      </T>
      <T x={128} y={350} size={12.5} fill={K.muted}>
        {["directo desde el techo:", "muestra cómo está ubicado", "todo en el lugar"]}
      </T>
    </Fig>
  );
}

export function Movimientos() {
  const cam = (x: number, y: number) => (
    <>
      <rect x={x - 17} y={y - 11} width={26} height={22} rx={4} fill={K.blue} />
      <path d={`M${x + 9},${y - 5} l11,-5 v20 l-11,-5 Z`} fill={K.blue} />
    </>
  );
  const items: [string, string, ReactNode][] = [
    [
      "Paneo",
      "gira de lado a lado",
      <>
        {cam(86, 52)}
        <Arrow
          points={[
            [52, 84],
            [122, 84],
          ]}
          color={K.teal}
        />
        <Arrow
          points={[
            [122, 84],
            [50, 84],
          ]}
          color={K.teal}
        />
      </>,
    ],
    [
      "Tilt",
      "sube o baja la mirada",
      <>
        {cam(76, 52)}
        <Arrow
          points={[
            [122, 52],
            [122, 20],
          ]}
          color={K.teal}
        />
        <Arrow
          points={[
            [122, 52],
            [122, 86],
          ]}
          color={K.teal}
        />
      </>,
    ],
    [
      "Travelling",
      "la cámara camina",
      <>
        <g opacity={0.3}>{cam(40, 46)}</g>
        {cam(124, 46)}
        <path d="M20,72 H152 M26,80 H146" stroke={K.muted} strokeWidth={2.5} />
        <Arrow
          points={[
            [64, 46],
            [100, 46],
          ]}
          color={K.teal}
        />
      </>,
    ],
    [
      "Zoom",
      "acerca sin moverse",
      <>
        {cam(36, 50)}
        <path d="M62,50 L150,20 M62,50 L150,80" stroke={K.line} strokeWidth={2} />
        <path d="M62,50 L150,40 M62,50 L150,60" stroke={K.teal} strokeWidth={2.5} />
      </>,
    ],
  ];
  return (
    <Fig h={300}>
      {items.map(([name, idea, art], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 148;
        return (
          <g key={name}>
            <Box x={x} y={y} w={172} h={100} />
            <g transform={`translate(${x} ${y})`}>{art}</g>
            <T x={x + 86} y={y + 118} size={14} bold anchor="middle">
              {name}
            </T>
            <T x={x + 86} y={y + 135} size={12} fill={K.muted} anchor="middle">
              {idea}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

function TopHead({ x, y, dir, color }: { x: number; y: number; dir: 1 | -1; color: string }) {
  return (
    <>
      <ellipse cx={x} cy={y} rx={13} ry={25} fill={color} />
      <circle cx={x} cy={y} r={14} fill="#33231c" />
      <path d={`M${x + 12 * dir},${y - 5} l${8 * dir},5 l${-8 * dir},5 Z`} fill="#bd8159" />
    </>
  );
}

function CamTop({
  x,
  y,
  rot,
  ok,
  n,
}: {
  x: number;
  y: number;
  rot: number;
  ok: boolean;
  n: string;
}) {
  const c = ok ? "#0e7a75" : "#b8452f";
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <rect x={-13} y={-10} width={26} height={20} rx={4} fill={c} />
        <path d="M-7,-10 l-5,-11 h24 l-5,11 Z" fill={c} />
      </g>
      <T x={x} y={y + 5} size={12} bold fill="#fff" anchor="middle">
        {n}
      </T>
    </g>
  );
}

export function Eje180() {
  return (
    <Fig h={326}>
      <rect x={4} y={4} width={352} height={98} rx={12} fill={K.alertSoft} />
      <rect x={4} y={106} width={352} height={150} rx={12} fill={K.blueSoft} />
      <path d="M14,104 H346" stroke={K.gold} strokeWidth={3} strokeDasharray="8 6" />
      <T x={346} y={96} size={12} bold fill={K.gold} anchor="end">
        eje
      </T>
      <TopHead x={112} y={104} dir={1} color="#0b4f86" />
      <TopHead x={248} y={104} dir={-1} color="#c4622d" />
      <CamTop x={180} y={36} rot={180} ok={false} n="X" />
      <CamTop x={180} y={218} rot={0} ok n="1" />
      <CamTop x={62} y={206} rot={42} ok n="2" />
      <CamTop x={298} y={206} rot={-42} ok n="3" />
      <T x={18} y={30} size={13} bold>
        No cruces
      </T>
      <T x={180} y={172} size={13} bold anchor="middle">
        Quédate de este lado
      </T>
      <Mark x={18} y={278} ok r={9} />
      <T x={36} y={283} size={12.5}>
        Las dos personas siguen mirándose.
      </T>
      <Mark x={18} y={305} ok={false} r={9} />
      <T x={36} y={310} size={12.5}>
        Si cruzas, parece que miran hacia el mismo lado.
      </T>
    </Fig>
  );
}

export function RelacionAspecto() {
  return (
    <Fig h={326}>
      <Photo x={4} y={4} w={216} h={121.5} id="ra-a">
        <g transform="scale(0.72)">
          <Plaza />
        </g>
      </Photo>
      <T x={234} y={36} size={18} bold>
        16:9
      </T>
      <T x={234} y={58} size={12.5} fill={K.muted}>
        {["YouTube,", "pantallas,", "transmisiones"]}
      </T>
      <Photo x={4} y={142} w={90} h={160} id="ra-b">
        <g transform="translate(-75 0) scale(0.8)">
          <Plaza />
        </g>
      </Photo>
      <T x={106} y={166} size={18} bold>
        9:16
      </T>
      <T x={106} y={188} size={12.5} fill={K.muted}>
        {["historias,", "Reels,", "Shorts,", "TikTok"]}
      </T>
      <Photo x={184} y={142} w={82} h={82} id="ra-c">
        <g transform="translate(-26 0) scale(0.45)">
          <Plaza />
        </g>
      </Photo>
      <T x={278} y={166} size={18} bold>
        1:1
      </T>
      <T x={278} y={188} size={12.5} fill={K.muted}>
        {["publicación", "del feed"]}
      </T>
      <Box x={184} y={240} w={172} h={62} fill={K.blueSoft} />
      <T x={270} y={265} size={12.5} bold anchor="middle">
        {["Decide el formato", "antes de grabar"]}
      </T>
      <T x={4} y={321} size={12} fill={K.muted}>
        El mismo lugar: mira cuánto se pierde a los lados.
      </T>
    </Fig>
  );
}

export function Fps() {
  const rows: [number, string, string][] = [
    [24, "aspecto de cine", "#0b3970"],
    [30, "lo normal en redes", "#066a9b"],
    [60, "acción o cámara lenta", "#0e7a75"],
  ];
  return (
    <Fig h={276}>
      <T x={4} y={16} size={12.5} bold fill={K.muted}>
        FOTOS QUE CABEN EN UN SEGUNDO
      </T>
      {rows.map(([fps, use, color], i) => {
        const y = 28 + i * 70;
        const w = 352 / fps;
        return (
          <g key={fps}>
            {Array.from({ length: fps }, (_, k) => (
              <rect
                key={k}
                x={n1(4 + k * w)}
                y={y}
                width={n1(w - 1.4)}
                height={34}
                rx={1.5}
                fill={color}
              />
            ))}
            <T x={4} y={y + 53} size={15} bold>
              {`${fps} fps`}
            </T>
            <T x={74} y={y + 53} size={12.5} fill={K.muted}>
              {use}
            </T>
          </g>
        );
      })}
      <Mark x={18} y={256} ok={false} r={9} />
      <T x={36} y={261} size={12.5} bold>
        No mezcles velocidades en un mismo proyecto
      </T>
    </Fig>
  );
}

export function CodecContenedor() {
  return (
    <Fig h={310}>
      <path d="M4,52 L40,14 H320 L356,52 V206 H4 Z" fill="#d9b98a" />
      <rect x={4} y={52} width={352} height={154} rx={6} fill="#e9d3ae" />
      <Package x={18} y={62} width={24} height={24} color="#6b4a22" />
      <T x={50} y={80} size={16} bold fill="#4a3216">
        video.mp4
      </T>
      <T x={342} y={80} size={12.5} fill="#4a3216" anchor="end">
        contenedor: la caja
      </T>
      <rect x={18} y={98} width={158} height={94} rx={10} fill={NAVY} />
      <Video x={32} y={110} width={24} height={24} color="#fff" />
      <T x={64} y={127} size={14} bold fill="#fff">
        Imagen
      </T>
      <T x={32} y={154} size={12.5} fill="#cfe3f3">
        {["comprimida con un", "códec: H.264"]}
      </T>
      <rect x={184} y={98} width={158} height={94} rx={10} fill="#0e7a75" />
      <Volume2 x={198} y={110} width={24} height={24} color="#fff" />
      <T x={230} y={127} size={14} bold fill="#fff">
        Sonido
      </T>
      <T x={198} y={154} size={12.5} fill="#e3f5f3">
        {["comprimido con", "otro: AAC"]}
      </T>
      <Box x={4} y={218} w={172} h={88} />
      <T x={18} y={240} size={14} bold fill={K.blueText}>
        H.264
      </T>
      <T x={18} y={260} size={12.5}>
        {["abre en casi todo;", "úsalo para publicar"]}
      </T>
      <Box x={184} y={218} w={172} h={88} />
      <T x={198} y={240} size={14} bold fill={K.blueText}>
        H.265 (HEVC)
      </T>
      <T x={198} y={260} size={12.5}>
        {["pesa menos, pero", "algunos equipos", "no lo leen"]}
      </T>
    </Fig>
  );
}

export function TresPuntos() {
  return (
    <Fig h={372}>
      <rect x={4} y={4} width={352} height={226} rx={12} fill="#2a3a4d" />
      <path d="M58,186 L172,86 L196,120 Z" fill="#ffe08a" opacity={0.55} />
      <path d="M306,186 L188,88 L168,122 Z" fill="#cfe3f3" opacity={0.28} />
      <path d="M262,28 L166,84 L196,112 Z" fill="#ffd28a" opacity={0.38} />
      <ellipse cx={180} cy={104} rx={30} ry={15} fill="#0b4f86" />
      <circle cx={180} cy={104} r={15} fill="#33231c" />
      <path d="M174,117 l6,9 l6,-9 Z" fill="#bd8159" />
      <g transform="translate(180 206)">
        <rect x={-15} y={-10} width={30} height={22} rx={4} fill="#fff" />
        <path d="M-7,-10 l-5,-11 h24 l-5,11 Z" fill="#fff" />
      </g>
      {(
        [
          [50, 194, 1, "#ffbd00"],
          [314, 194, 2, "#cfe3f3"],
          [270, 24, 3, "#ffd28a"],
        ] as const
      ).map(([x, y, n, c]) => (
        <g key={n}>
          <circle cx={x} cy={y} r={15} fill={c} />
          <T x={x} y={y + 5} size={14} bold fill={NAVY} anchor="middle">
            {String(n)}
          </T>
        </g>
      ))}
      <T x={206} y={212} size={12} fill="#fff">
        cámara
      </T>
      <T x={18} y={26} size={12} fill="#cfe3f3">
        visto desde arriba
      </T>
      {(
        [
          [1, "Principal", "la más fuerte, a 45°", "una ventana"],
          [2, "Relleno", "suaviza la sombra", "una cartulina blanca"],
          [3, "Contraluz", "separa del fondo", "una lámpara detrás"],
        ] as const
      ).map(([n, name, idea, home], i) => (
        <g key={n}>
          <Badge x={18} y={256 + i * 42} n={n} />
          <T x={38} y={254 + i * 42} size={13.5} bold>
            {name}
          </T>
          <T x={38} y={270 + i * 42} size={12} fill={K.muted}>
            {idea}
          </T>
          <Lightbulb x={186} y={247 + i * 42} width={17} height={17} color={K.gold} />
          <T x={208} y={260 + i * 42} size={12.5}>
            {home}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function AudioCerca() {
  return (
    <Fig h={318}>
      {(
        [
          [4, false, "Micrófono del celular", "a 2 metros: entra todo el ruido"],
          [162, true, "Micrófono de solapa", "a 20 cm: entra la voz"],
        ] as const
      ).map(([y, ok, name, idea]) => (
        <g key={name}>
          <rect x={4} y={y} width={352} height={104} rx={12} fill="#dfe8ef" />
          <Bust x={292} y={y + 38} s={1.1} />
          <Smartphone x={22} y={y + 34} width={34} height={34} color="#22303f" />
          {ok ? (
            <>
              <rect x={288} y={y + 76} width={8} height={14} rx={4} fill="#22303f" />
              <path
                d={`M292,${y + 90} q-40,16 -120,2 t-116,-34`}
                stroke="#22303f"
                strokeWidth={2}
                fill="none"
              />
              <path d={`M282,${y + 66} q10,8 20,0`} stroke="#0e7a75" strokeWidth={3} fill="none" />
            </>
          ) : (
            <>
              <path
                d={`M66,${y + 51} H256`}
                stroke="#b8452f"
                strokeWidth={2.5}
                strokeDasharray="6 5"
              />
              {(["ventilador", "calle", "eco"] as const).map((n, i) => (
                <T
                  key={n}
                  x={104 + i * 58}
                  y={y + (i % 2 ? 82 : 34)}
                  size={12.5}
                  bold
                  fill="#8f3422"
                  anchor="middle"
                >
                  {n}
                </T>
              ))}
            </>
          )}
          <Mark x={20} y={y + 126} ok={ok} r={9} />
          <T x={38} y={y + 124} size={13.5} bold>
            {name}
          </T>
          <T x={38} y={y + 141} size={12.5} fill={K.muted}>
            {idea}
          </T>
        </g>
      ))}
    </Fig>
  );
}

const PULSE = [4, 6, 3, 5, 4, 34, 12, 5, 3, 4, 9, 14, 18, 12, 16, 20, 11, 7, 13, 18, 15, 9, 5, 4];
export function Palmada() {
  const track = (x: number, y: number, color: string, soft: number) =>
    PULSE.map((v, i) => (
      <rect
        key={i}
        x={x + i * 8.6}
        y={n1(y - (v * soft) / 2)}
        width={5.6}
        height={n1(v * soft)}
        rx={1.5}
        fill={color}
      />
    ));
  return (
    <Fig h={326}>
      <T x={4} y={16} size={13} bold>
        Al abrirlos en el editor: corridos
      </T>
      <Box x={4} y={26} w={352} h={52} rx={8} />
      <Camera x={12} y={43} width={18} height={18} color={K.blue} />
      {track(48, 52, "#066a9b", 0.7)}
      <Box x={4} y={84} w={352} h={52} rx={8} />
      <Mic x={12} y={101} width={18} height={18} color={K.teal} />
      {track(112, 110, "#0e7a75", 1.2)}
      <Hand x={82} y={146} width={22} height={22} color={K.gold} />
      <T x={112} y={162} size={13} bold fill={K.gold}>
        Busca la palmada en los dos
      </T>
      <T x={4} y={196} size={13} bold>
        Al juntar los picos: sincronizados
      </T>
      <Box x={4} y={206} w={352} h={52} rx={8} />
      <Camera x={12} y={223} width={18} height={18} color={K.blue} />
      {track(80, 232, "#066a9b", 0.7)}
      <Box x={4} y={264} w={352} h={52} rx={8} />
      <Mic x={12} y={281} width={18} height={18} color={K.teal} />
      {track(80, 290, "#0e7a75", 1.2)}
      <rect
        x={118}
        y={202}
        width={14}
        height={118}
        rx={5}
        fill="none"
        stroke={K.gold}
        strokeWidth={2.5}
      />
    </Fig>
  );
}

export function EstructuraVideo() {
  return (
    <Fig h={280}>
      <rect x={4} y={4} width={40} height={56} rx={6} fill="#b8452f" />
      <rect x={48} y={4} width={230} height={56} rx={6} fill="#066a9b" />
      <rect x={282} y={4} width={74} height={56} rx={6} fill="#0e7a75" />
      <T x={24} y={38} size={14} bold fill="#fff" anchor="middle">
        3 s
      </T>
      <T x={163} y={38} size={14.5} bold fill="#fff" anchor="middle">
        Desarrollo
      </T>
      <T x={319} y={38} size={14.5} bold fill="#fff" anchor="middle">
        Cierre
      </T>
      <path d="M24,62 V82 M163,62 V82 M319,62 V82" stroke={K.line} strokeWidth={2} />
      {(
        [
          ["Gancho", "«Pensé que mi hogar se acababa.»", "#b8452f"],
          ["Desarrollo", "Qué pasó, cómo Dios obró y qué cambió.", "#066a9b"],
          ["Cierre", "«Hay esperanza. Te esperamos el domingo.»", "#0e7a75"],
        ] as const
      ).map(([name, ex, c], i) => (
        <g key={name}>
          <Box x={4} y={86 + i * 60} w={352} h={52} />
          <rect x={4} y={86 + i * 60} width={7} height={52} rx={3.5} fill={c} />
          <T x={24} y={107 + i * 60} size={14} bold>
            {name}
          </T>
          <T x={24} y={126 + i * 60} size={12.5} fill={K.muted}>
            {ex}
          </T>
        </g>
      ))}
      <T x={180} y={274} size={12} fill={K.muted} anchor="middle">
        Ejemplo de un testimonio de un minuto.
      </T>
    </Fig>
  );
}

export function Storyboard() {
  const frames: [ReactNode, string, string, string][] = [
    [
      <g key="a" transform="scale(0.52)">
        <Plaza />
      </g>,
      "General, fijo",
      "ambiente de la calle",
      "3 s",
    ],
    [
      <g key="b">
        <rect width={150} height={86} fill="#e9dfd0" />
        <rect y={66} width={150} height={20} fill="#b79a72" />
        <Bust x={75} y={30} s={0.95} />
      </g>,
      "Medio, normal",
      "«Llegué sin esperanza…»",
      "12 s",
    ],
    [
      <g key="c">
        <rect width={150} height={86} fill="#8a6a4e" />
        <path d="M75,24 q-26,-12 -54,-2 V70 q28,-10 54,2 Z" fill="#fdfdf6" />
        <path d="M75,24 q26,-12 54,-2 V70 q-28,-10 -54,2 Z" fill="#f4f1e4" />
        <path
          d="M32,38 q16,-4 34,1 M32,48 q16,-4 34,1 M84,39 q16,-5 34,-1 M84,49 q16,-5 34,-1"
          stroke="#9aa3ab"
          strokeWidth={2.5}
          fill="none"
        />
      </g>,
      "Detalle, cenital",
      "música suave",
      "4 s",
    ],
  ];
  return (
    <Fig h={304}>
      {frames.map(([art, shot, audio, time], i) => {
        const y = 4 + i * 100;
        return (
          <g key={i}>
            <Photo x={4} y={y} w={150} h={86} id={`sb-${i}`}>
              {art}
            </Photo>
            <Badge x={18} y={y + 14} n={i + 1} />
            <Video x={166} y={y + 6} width={17} height={17} color={K.blue} />
            <T x={190} y={y + 20} size={13.5} bold>
              {shot}
            </T>
            <Volume2 x={166} y={y + 33} width={17} height={17} color={K.teal} />
            <T x={190} y={y + 47} size={12.5}>
              {audio}
            </T>
            <T x={190} y={y + 74} size={13} bold fill={K.blueText}>
              {time}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function RolesVideo() {
  const items = [
    [Clapperboard, "Dirección", ["cuida la historia", "y da la señal"]],
    [Video, "Cámara", ["encuadre, foco", "y luz"]],
    [Mic, "Sonido", ["escucha con", "audífonos"]],
    [Users, "Producción", ["permisos, horario", "y personas"]],
  ] as const;
  return (
    <Fig h={290}>
      {items.map(([Icon, name, idea], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 124;
        return (
          <g key={name}>
            <Box x={x} y={y} w={172} h={116} />
            <circle
              cx={x + 86}
              cy={y + 32}
              r={22}
              fill={["#0b3970", "#066a9b", "#0e7a75", "#8a5f00"][i]}
            />
            <Icon x={x + 74} y={y + 20} width={24} height={24} color="#fff" />
            <T x={x + 86} y={y + 74} size={14} bold anchor="middle">
              {name}
            </T>
            <T x={x + 86} y={y + 92} size={12.5} fill={K.muted} anchor="middle">
              {[...idea]}
            </T>
          </g>
        );
      })}
      <T x={180} y={272} size={12.5} bold anchor="middle">
        ¿Son solo dos? Cada uno toma dos tareas.
      </T>
    </Fig>
  );
}

export function FlujoEdicion() {
  const steps = [
    "Organizar en carpetas",
    "Marcar las mejores tomas",
    "Corte bruto, según el guion",
    "Ajustar el ritmo",
    "Música, títulos, subtítulos",
    "Color y nivel de audio",
    "Revisar y exportar",
  ];
  const groups: [number, number, string, string][] = [
    [0, 2, "Ordenar", "#0b3970"],
    [2, 2, "Contar", "#066a9b"],
    [4, 2, "Pulir", "#0e7a75"],
    [6, 1, "Entregar", "#8a5f00"],
  ];
  return (
    <Fig h={330}>
      {groups.map(([a, n, name, c]) => (
        <g key={name}>
          <rect x={4} y={4 + a * 46} width={76} height={n * 46 - 6} rx={9} fill={c} />
          <T
            x={42}
            y={4 + a * 46 + (n * 46 - 6) / 2 + 5}
            size={13}
            bold
            fill="#fff"
            anchor="middle"
          >
            {name}
          </T>
        </g>
      ))}
      {steps.map((t, i) => (
        <g key={t}>
          <Box x={88} y={4 + i * 46} w={268} h={40} rx={9} />
          <Badge x={110} y={24 + i * 46} n={i + 1} />
          <T x={132} y={29 + i * 46} size={13.5}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function LineaTiempo() {
  const rows = [
    {
      icon: Type,
      name: "Texto",
      color: "#8a5f00",
      parts: [
        [0, 60, "Título"],
        [84, 176, "Subtítulos"],
      ],
    },
    {
      icon: Video,
      name: "Video",
      color: "#066a9b",
      parts: [
        [0, 44, "1"],
        [47, 88, "2"],
        [138, 50, "3"],
        [191, 77, "2"],
      ],
    },
    { icon: Mic, name: "Voz", color: "#0e7a75", parts: [[47, 200, "Entrevista"]] },
    {
      icon: Music,
      name: "Música",
      color: "#7a5aa6",
      parts: [[0, 268, "Suave"]],
    },
  ] as const;
  return (
    <Fig h={286}>
      <rect x={4} y={4} width={352} height={226} rx={12} fill="#22303f" />
      {["0:00", "0:15", "0:30", "0:45"].map((t, i) => (
        <T key={t} x={88 + i * 74} y={22} size={11} fill="#9fb4c7">
          {t}
        </T>
      ))}
      {rows.map(({ icon: Icon, name, color, parts }, i) => {
        const y = 32 + i * 48;
        return (
          <g key={name}>
            <Icon x={14} y={y + 4} width={18} height={18} color="#cfe3f3" />
            <T x={14} y={y + 37} size={11.5} fill="#cfe3f3">
              {name}
            </T>
            {parts.map(([a, w, label]) => (
              <g key={a}>
                <rect x={82 + a} y={y} width={w} height={40} rx={5} fill={color} />
                <T x={82 + a + w / 2} y={y + 25} size={12} bold fill="#fff" anchor="middle">
                  {label}
                </T>
              </g>
            ))}
          </g>
        );
      })}
      <path d="M148,14 V226" stroke="#ff5a45" strokeWidth={2.5} />
      <path d="M141,8 h14 v7 l-7,7 l-7,-7 Z" fill="#ff5a45" />
      <T x={4} y={252} size={12.5}>
        {[
          "Cada pista lleva una cosa. La línea roja",
          "muestra qué se ve y qué se oye en ese instante.",
        ]}
      </T>
    </Fig>
  );
}

export function Subtitulos() {
  const scene = (
    <>
      <rect width={352} height={128} fill="#e9dfd0" />
      <rect y={96} width={352} height={32} fill="#b79a72" />
      <Bust x={176} y={38} s={1.25} />
    </>
  );
  return (
    <Fig h={334}>
      <Photo x={4} y={4} w={352} h={128} id="su-a">
        {scene}
        <T x={176} y={46} size={11} fill="#ffe600" anchor="middle">
          {[
            "llegue a la iglesia sin esperansa y con mi familia",
            "destruida pero ese dia el pastor predico y senti que",
            "Dios me hablaba a mi y desde ese momento todo",
            "cambio en mi casa",
          ]}
        </T>
      </Photo>
      <Mark x={20} y={150} ok={false} r={9} />
      <T x={38} y={155} size={12.5}>
        Cuatro líneas, sin tildes y tapa el rostro
      </T>
      <Photo x={4} y={174} w={352} h={128} id="su-b">
        {scene}
        <rect x={56} y={80} width={240} height={42} rx={6} fill="#0f1720" opacity={0.85} />
        <T x={176} y={98} size={14} bold fill="#fff" anchor="middle">
          {["Llegué a la iglesia", "sin esperanza."]}
        </T>
      </Photo>
      <Mark x={20} y={320} ok r={9} />
      <T x={38} y={325} size={12.5} bold>
        Dos líneas, fondo oscuro y buena ortografía
      </T>
    </Fig>
  );
}
