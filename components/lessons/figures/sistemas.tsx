import {
  ChartColumn,
  Clock,
  Footprints,
  Image as ImageIcon,
  Lock,
  LockOpen,
  MapPin,
  Folder,
  Scale,
  Hash,
  Type,
} from "lucide-react";
import type { ReactNode } from "react";
import { Bust, Plaza } from "./camara";
import { Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const GOLD = "#ffbd00";

/** Logo inventado para los ejemplos: no es el de la IPUC. */
function Logo({
  x,
  y,
  w = 40,
  h = 18,
  fill = "#fff",
  text = NAVY,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  fill?: string;
  text?: string;
}) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={3} fill={fill} />
      <T x={x + w / 2} y={y + h / 2 + h * 0.2} size={h * 0.55} bold fill={text} anchor="middle">
        LOGO
      </T>
    </>
  );
}

export function PartesSistema() {
  const cell = (i: number, name: string, art: ReactNode) => {
    const x = 4 + (i % 2) * 180;
    const y = 4 + Math.floor(i / 2) * 104;
    return (
      <g key={name}>
        <Box x={x} y={y} w={172} h={96} />
        <g transform={`translate(${x} ${y})`}>{art}</g>
        <T x={x + 86} y={y + 87} size={13} bold anchor="middle">
          {name}
        </T>
      </g>
    );
  };
  return (
    <Fig h={318}>
      {cell(
        0,
        "Logo y versiones",
        <>
          <Logo x={14} y={26} w={56} h={22} fill={NAVY} text="#fff" />
          <rect x={82} y={14} width={34} height={46} rx={3} fill={NAVY} />
          <circle cx={99} cy={29} r={8} fill="#fff" />
          <T x={99} y={52} size={8.5} bold fill="#fff" anchor="middle">
            LOGO
          </T>
          <rect
            x={128}
            y={26}
            width={32}
            height={22}
            rx={3}
            fill="#fff"
            stroke="#22303f"
            strokeWidth={1.5}
          />
          <T x={144} y={41} size={9} bold fill="#22303f" anchor="middle">
            LOGO
          </T>
        </>,
      )}
      {cell(
        1,
        "Paleta",
        <>
          {["#0b3970", "#009fda", GOLD].map((c, i) => (
            <rect key={c} x={16 + i * 48} y={12} width={44} height={32} rx={5} fill={c} />
          ))}
          {["#0e7a75", "#8fa3b7", "#e8eef3"].map((c, i) => (
            <rect key={c} x={16 + i * 48} y={48} width={44} height={16} rx={4} fill={c} />
          ))}
        </>,
      )}
      {cell(
        2,
        "Letras y tamaños",
        <>
          <T x={86} y={34} size={24} bold anchor="middle">
            Título
          </T>
          <T x={86} y={51} size={14} bold fill={K.blueText} anchor="middle">
            Subtítulo
          </T>
          <T x={86} y={66} size={10.5} fill={K.muted} anchor="middle">
            texto de apoyo
          </T>
        </>,
      )}
      {cell(
        3,
        "Retícula por formato",
        <>
          {(
            [
              [20, 14, 50, 50],
              [84, 10, 32, 56],
              [128, 24, 30, 30],
            ] as const
          ).map(([x, y, w, h]) => (
            <g key={x}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={3}
                fill="#fff"
                stroke="#0b3970"
                strokeWidth={1.5}
              />
              <path
                d={`M${x + w / 3},${y} v${h} M${x + (2 * w) / 3},${y} v${h} M${x},${y + h / 2} h${w}`}
                stroke="#009fda"
                strokeWidth={1}
                strokeDasharray="3 2"
              />
            </g>
          ))}
        </>,
      )}
      {cell(
        4,
        "Estilo de foto",
        <>
          <Photo x={14} y={10} w={68} h={54} id="ps-a">
            <rect width={68} height={54} fill="#f0d6b0" />
            <Bust x={34} y={26} s={0.72} />
          </Photo>
          <Photo x={90} y={10} w={68} h={54} id="ps-b">
            <rect width={68} height={54} fill="#f0d6b0" />
            <Bust x={34} y={26} s={0.72} shirt="#c4622d" />
          </Photo>
        </>,
      )}
      {cell(
        5,
        "Íconos",
        <>
          {[Clock, MapPin, ImageIcon].map((Icon, i) => (
            <g key={i}>
              <circle cx={40 + i * 46} cy={38} r={20} fill="#066a9b" />
              <Icon x={29 + i * 46} y={27} width={22} height={22} color="#fff" />
            </g>
          ))}
        </>,
      )}
    </Fig>
  );
}

export function ZonaSegura() {
  const tv = (y: number, ok: boolean) => (
    <g key={y}>
      <Photo x={4} y={y} w={204} h={115} id={`zs-${y}`}>
        <rect width={204} height={115} fill="#c9d6e2" />
        <Bust x={102} y={48} s={1.2} />
        <rect x={ok ? 22 : -14} y={ok ? 78 : 98} width={130} height={22} fill={NAVY} />
        <T x={ok ? 30 : -8} y={ok ? 93 : 113} size={12} bold fill="#fff">
          Pr. Juan Pérez
        </T>
        <rect
          x={16}
          y={11}
          width={172}
          height={93}
          fill="none"
          stroke={ok ? "#0e7a75" : "#b8452f"}
          strokeWidth={2}
          strokeDasharray="6 4"
        />
      </Photo>
      <Mark x={232} y={y + 34} ok={ok} />
      <T x={250} y={y + 39} size={14} bold>
        {ok ? "Adentro" : "Afuera"}
      </T>
      <T x={222} y={y + 66} size={12.5} fill={K.muted}>
        {ok ? ["se ve completo en", "cualquier pantalla"] : ["el nombre queda", "cortado"]}
      </T>
    </g>
  );
  return (
    <Fig h={290}>
      {tv(4, false)}
      {tv(131, true)}
      <T x={180} y={272} size={12.5} bold fill={K.blueText} anchor="middle">
        La línea punteada es la zona segura.
      </T>
    </Fig>
  );
}

export function FijoLocal() {
  return (
    <Fig h={318}>
      {(
        [
          [4, "Congregación Norte", "Viernes 7:00 p. m.", "#0b4f86", "nl-a"],
          [184, "Congregación Sur", "Sábado 5:00 p. m.", "#c4622d", "nl-b"],
        ] as const
      ).map(([x, name, date, shirt, id]) => (
        <Photo key={x} x={x} y={4} w={172} h={176} id={id}>
          <rect width={172} height={176} fill={NAVY} />
          <Logo x={12} y={12} />
          <rect
            x={12}
            y={38}
            width={148}
            height={66}
            rx={4}
            fill={shirt === "#0b4f86" ? "#f0d6b0" : "#cfe0ea"}
          />
          <svg x={12} y={38} width={148} height={66}>
            <Bust x={74} y={30} s={0.95} shirt={shirt} />
          </svg>
          <T x={12} y={124} size={17} bold fill="#fff">
            Noche familiar
          </T>
          <rect x={12} y={132} width={36} height={4} fill={GOLD} />
          <T x={12} y={150} size={11} fill="#fff">
            {[name, date]}
          </T>
        </Photo>
      ))}
      <Box x={4} y={192} w={172} h={94} />
      <Lock x={16} y={202} width={18} height={18} color={K.alert} />
      <T x={42} y={216} size={13.5} bold>
        No se cambia
      </T>
      <T x={16} y={240} size={12.5} fill={K.muted}>
        {["logo, colores, letra", "y dónde va cada cosa"]}
      </T>
      <Box x={184} y={192} w={172} h={94} fill={K.blueSoft} />
      <LockOpen x={196} y={202} width={18} height={18} color={K.teal} />
      <T x={222} y={216} size={13.5} bold>
        Sí se cambia
      </T>
      <T x={196} y={240} size={12.5} fill={K.muted}>
        {["la foto, el nombre,", "la fecha y la hora"]}
      </T>
      <T x={180} y={308} size={12.5} bold fill={K.blueText} anchor="middle">
        ¿Necesitas algo más? Consulta al DECOM.
      </T>
    </Fig>
  );
}

export function SecuenciaGrafica() {
  const p = (x: number, id: string, art: ReactNode) => (
    <Photo key={id} x={x} y={4} w={112} h={140} id={id}>
      <rect width={112} height={140} fill="#e9dfd0" />
      <path d="M0,112 q28,-22 56,0 t56,0 V140 H0 Z" fill="#3f7d58" />
      {art}
    </Photo>
  );
  return (
    <Fig h={262}>
      {p(
        4,
        "sg-a",
        <>
          <ellipse cx={56} cy={100} rx={11} ry={7} fill="#8a5a3a" />
          <T x={56} y={36} size={14} bold fill={NAVY} anchor="middle">
            {["Alguien", "te invitó"]}
          </T>
        </>,
      )}
      {p(
        124,
        "sg-b",
        <>
          <path
            d="M56,106 V74 M56,88 q-16,-2 -18,-16 q16,0 18,16 M56,82 q14,-2 16,-14 q-14,0 -16,14"
            stroke="#2f6b45"
            strokeWidth={4}
            fill="#5fae7a"
          />
          <T x={56} y={36} size={14} bold fill={NAVY} anchor="middle">
            {["Viniste", "un domingo"]}
          </T>
        </>,
      )}
      {p(
        244,
        "sg-c",
        <>
          <rect x={51} y={72} width={10} height={40} fill="#6b4f3a" />
          <circle cx={56} cy={72} r={22} fill="#3f7d58" />
          <T x={56} y={22} size={14} bold fill={NAVY} anchor="middle">
            {["Hoy tú", "invitas"]}
          </T>
        </>,
      )}
      {["Inicio", "Desarrollo", "Cierre"].map((t, i) => (
        <T key={t} x={60 + i * 120} y={166} size={13.5} bold anchor="middle">
          {t}
        </T>
      ))}
      <Box x={4} y={180} w={352} h={76} fill={K.blueSoft} />
      <T x={180} y={202} size={13} bold anchor="middle">
        ¿Qué las conecta?
      </T>
      <T x={180} y={221} size={12.5} anchor="middle">
        {[
          "El mismo fondo, la misma letra y una planta que crece.",
          "Si cambias el orden, la historia se daña.",
        ]}
      </T>
    </Fig>
  );
}

export function FormaInfografia() {
  const rows = [
    [Clock, "¿Cuándo pasó?", "Línea de tiempo"],
    [Footprints, "¿Cómo se hace?", "Pasos"],
    [Scale, "¿Qué diferencia hay?", "Comparación"],
    [MapPin, "¿Dónde está?", "Mapa"],
    [Hash, "¿Cuánto es?", "Cifra grande"],
    [ChartColumn, "¿Cuál es mayor?", "Barras"],
  ] as const;
  const art = (i: number, y: number) =>
    [
      <g key={0}>
        <path d={`M284,${y} H346`} stroke="#066a9b" strokeWidth={3} />
        {[288, 315, 342].map((x) => (
          <circle key={x} cx={x} cy={y} r={5.5} fill={GOLD} stroke="#066a9b" strokeWidth={2} />
        ))}
      </g>,
      <g key={1}>
        {[0, 1, 2].map((k) => (
          <rect
            key={k}
            x={286 + k * 21}
            y={y + 5 - k * 8}
            width={18}
            height={9 + k * 8}
            rx={2}
            fill="#066a9b"
          />
        ))}
      </g>,
      <g key={2}>
        <rect x={286} y={y - 13} width={27} height={26} rx={3} fill="#066a9b" />
        <rect x={318} y={y - 13} width={27} height={26} rx={3} fill="#e08a00" />
      </g>,
      <g key={3}>
        <path d={`M286,${y - 10} l18,-4 l20,5 l20,-4 v22 l-20,4 l-20,-5 l-18,4 Z`} fill="#7fb894" />
        <circle cx={318} cy={y - 1} r={5} fill="#b8452f" />
      </g>,
      <T key={4} x={315} y={y + 9} size={26} bold fill={K.blueText} anchor="middle">
        240
      </T>,
      <g key={5}>
        {[10, 18, 26].map((h, k) => (
          <rect
            key={h}
            x={290 + k * 18}
            y={y + 13 - h}
            width={13}
            height={h}
            rx={2}
            fill={k === 2 ? "#e08a00" : "#066a9b"}
          />
        ))}
      </g>,
    ][i];
  return (
    <Fig h={330}>
      <T x={4} y={16} size={12.5} bold fill={K.muted}>
        TU PREGUNTA
      </T>
      <T x={356} y={16} size={12.5} bold fill={K.muted} anchor="end">
        LA FORMA
      </T>
      {rows.map(([Icon, q, f], i) => {
        const y = 24 + i * 51;
        return (
          <g key={q}>
            <Box x={4} y={y} w={352} h={44} rx={10} />
            <Icon x={14} y={y + 12} width={20} height={20} color={K.blue} />
            <T x={42} y={y + 27} size={12.5}>
              {q}
            </T>
            <T x={272} y={y + 27} size={12.5} bold anchor="end">
              {f}
            </T>
            {art(i, y + 22)}
          </g>
        );
      })}
    </Fig>
  );
}

export function ParrafoCifra() {
  return (
    <Fig h={318}>
      <Mark x={14} y={14} ok={false} r={10} />
      <T x={32} y={19} size={13.5} bold>
        En un párrafo
      </T>
      <Box x={4} y={30} w={352} h={78} />
      <T x={18} y={52} size={12.5} fill={K.muted}>
        {[
          "Durante el año, el comité de obra social realizó",
          "entregas en los barrios cercanos, alcanzando un",
          "total de 240 mercados para 80 familias.",
        ]}
      </T>
      <Arrow
        points={[
          [180, 112],
          [180, 130],
        ]}
      />
      <Mark x={14} y={150} ok r={10} />
      <T x={32} y={155} size={13.5} bold>
        En un vistazo
      </T>
      <rect x={4} y={166} width={352} height={122} rx={12} fill={NAVY} />
      <T x={92} y={228} size={54} bold fill={GOLD} anchor="middle">
        240
      </T>
      <T x={92} y={250} size={13} bold fill="#fff" anchor="middle">
        mercados entregados
      </T>
      <path d="M186,184 V256" stroke="#fff" opacity={0.35} />
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${206 + (i % 4) * 34} ${188 + Math.floor(i / 4) * 26})`}
          d="M0,10 L11,0 L22,10 V21 H0 Z"
          fill="#7fc8ea"
        />
      ))}
      <T x={270} y={256} size={12.5} bold fill="#fff" anchor="middle">
        80 familias
      </T>
      <T x={18} y={278} size={10.5} fill="#cfe3f3">
        Fuente: registro del comité, 2026. Cifras de ejemplo.
      </T>
      <T x={180} y={310} size={12.5} bold fill={K.blueText} anchor="middle">
        Cada casita son diez familias.
      </T>
    </Fig>
  );
}

function BTitle({
  x,
  y,
  w,
  t = "Vigilia",
  size = 13,
}: {
  x: number;
  y: number;
  w: number;
  t?: string;
  size?: number;
}) {
  return (
    <>
      <rect x={x} y={y} width={w} height={26} rx={4} fill={NAVY} />
      <T x={x + w / 2} y={y + 18} size={size} bold fill="#fff" anchor="middle">
        {t}
      </T>
    </>
  );
}

function BData({
  x,
  y,
  w,
  t = "Sáb. 9:00 p. m.",
}: {
  x: number;
  y: number;
  w: number;
  t?: string;
}) {
  return (
    <>
      <rect x={x} y={y} width={w} height={22} rx={4} fill={GOLD} />
      <T x={x + w / 2} y={y + 15} size={10.5} bold fill={NAVY} anchor="middle">
        {t}
      </T>
    </>
  );
}

function BPhoto({ x, y, w, h, id }: { x: number; y: number; w: number; h: number; id: string }) {
  const s = Math.max(w / 300, h / 200);
  return (
    <Photo x={x} y={y} w={w} h={h} id={id}>
      <g transform={`translate(${(w - 300 * s) / 2} ${(h - 200 * s) / 2}) scale(${s})`}>
        <Plaza />
      </g>
    </Photo>
  );
}

export function DisenoModular() {
  return (
    <Fig h={330}>
      <T x={4} y={16} size={12.5} bold fill={K.muted}>
        TRES MÓDULOS
      </T>
      <Box x={4} y={24} w={112} h={66} />
      <Box x={124} y={24} w={112} h={66} />
      <Box x={244} y={24} w={112} h={66} />
      <BTitle x={18} y={34} w={84} t="Título" />
      <BPhoto x={148} y={32} w={64} h={32} id="dm-a" />
      <BData x={258} y={38} w={84} t="Dato" />
      {["título", "imagen", "dato"].map((t, i) => (
        <T key={t} x={60 + i * 120} y={82} size={12} fill={K.muted} anchor="middle">
          {t}
        </T>
      ))}
      <Arrow
        points={[
          [180, 94],
          [180, 112],
        ]}
      />
      <T x={4} y={132} size={12.5} bold fill={K.muted}>
        TRES PIEZAS
      </T>
      <rect x={4} y={142} width={112} height={112} rx={6} fill="#fff" stroke="#b9c8d5" />
      <BPhoto x={10} y={148} w={100} h={44} id="dm-b" />
      <BTitle x={10} y={196} w={100} />
      <BData x={10} y={226} w={100} />
      <rect x={133} y={142} width={86} height={150} rx={6} fill="#fff" stroke="#b9c8d5" />
      <BTitle x={139} y={148} w={74} />
      <BPhoto x={139} y={178} w={74} h={80} id="dm-c" />
      <BData x={139} y={264} w={74} t="Sáb. 9 p. m." />
      <rect x={236} y={142} width={120} height={68} rx={6} fill="#fff" stroke="#b9c8d5" />
      <BPhoto x={241} y={148} w={44} h={56} id="dm-d" />
      <BTitle x={289} y={148} w={62} />
      <BData x={289} y={180} w={62} t="9 p. m." />
      <T x={60} y={272} size={12.5} bold anchor="middle">
        Publicación
      </T>
      <T x={176} y={310} size={12.5} bold anchor="middle">
        Historia
      </T>
      <T x={296} y={228} size={12.5} bold anchor="middle">
        Pantalla
      </T>
      <T x={296} y={256} size={12} fill={K.muted} anchor="middle">
        {["Los mismos bloques,", "movidos de lugar"]}
      </T>
    </Fig>
  );
}

export function CarruselPartes() {
  const W = 68;
  const xs = [4, 75, 146, 217, 288];
  const texts = [
    "Tu familia no ora… y no sabes por dónde empezar",
    "1",
    "2",
    "3",
    "Ven este domingo",
  ];
  return (
    <Fig h={306}>
      <clipPath id="cp-clip">
        {xs.map((x) => (
          <rect key={x} x={x} y={4} width={W} height={112} rx={6} />
        ))}
      </clipPath>
      <g clipPath="url(#cp-clip)">
        {xs.map((x, i) => (
          <rect
            key={x}
            x={x}
            y={4}
            width={W}
            height={112}
            fill={i === 0 ? NAVY : i === 4 ? "#0e7a75" : "#dff0f8"}
          />
        ))}
        <path
          d="M30,92 C80,60 110,116 160,90 S240,70 280,94 S330,90 350,84"
          stroke={GOLD}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <T x={38} y={28} size={12} bold fill="#fff" anchor="middle">
        {["¿Orar en", "familia?", "Empieza", "así"]}
      </T>
      {[
        ["Una hora", "fija"],
        ["Cinco", "minutos"],
        ["Todos", "participan"],
      ].map((t, i) => (
        <g key={i}>
          <T x={xs[i + 1] + W / 2} y={32} size={20} bold fill={NAVY} anchor="middle">
            {texts[i + 1]}
          </T>
          <T x={xs[i + 1] + W / 2} y={52} size={11.5} fill="#102d4d" anchor="middle">
            {t}
          </T>
        </g>
      ))}
      <T x={322} y={32} size={12} bold fill="#fff" anchor="middle">
        {["Ven este", "domingo,", "9:00 a. m."]}
      </T>
      <path
        d="M6,126 v8 H70 v-8 M77,126 v8 H283 v-8 M290,126 v8 H354 v-8"
        stroke={K.muted}
        strokeWidth={2}
        fill="none"
      />
      <Badge x={38} y={150} n={1} />
      <Badge x={180} y={150} n={2} />
      <Badge x={322} y={150} n={3} />
      {(
        [
          ["Gancho", "la pregunta que hace deslizar"],
          ["Una idea por lámina", "pocas palabras"],
          ["Cierre", "qué hacer ahora"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <Badge x={18} y={188 + i * 32} n={i + 1} />
          <T x={40} y={193 + i * 32} size={13.5} bold>
            {a}
          </T>
          <T x={i === 1 ? 190 : 104} y={193 + i * 32} size={12.5} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={294} size={12.5} bold fill={K.blueText} anchor="middle">
        La línea amarilla sigue en la próxima: por eso deslizas.
      </T>
    </Fig>
  );
}

export function NoEstirar() {
  const sq = (id: string) => (
    <>
      <rect width={100} height={100} fill="#fff" />
      <BPhoto x={6} y={6} w={88} h={40} id={id} />
      <rect x={6} y={50} width={88} height={22} rx={3} fill={NAVY} />
      <T x={50} y={66} size={12} bold fill="#fff" anchor="middle">
        Vigilia
      </T>
      <circle cx={18} cy={86} r={8} fill={GOLD} />
      <rect x={32} y={80} width={60} height={12} rx={3} fill="#009fda" />
    </>
  );
  return (
    <Fig h={286}>
      <Photo x={4} y={58} w={100} h={100} id="ne-a">
        {sq("ne-a1")}
      </Photo>
      <T x={54} y={180} size={13} bold anchor="middle">
        La original
      </T>
      <Arrow
        points={[
          [110, 108],
          [130, 108],
        ]}
      />
      <Photo x={138} y={8} w={100} h={200} id="ne-b">
        <g transform="scale(1 2)">{sq("ne-b1")}</g>
      </Photo>
      <Photo x={254} y={8} w={100} h={200} id="ne-c">
        <rect width={100} height={200} fill="#fff" />
        <BPhoto x={6} y={6} w={88} h={104} id="ne-c1" />
        <rect x={6} y={116} width={88} height={30} rx={3} fill={NAVY} />
        <T x={50} y={136} size={15} bold fill="#fff" anchor="middle">
          Vigilia
        </T>
        <rect x={6} y={152} width={88} height={16} rx={3} fill="#009fda" />
        <circle cx={50} cy={184} r={9} fill={GOLD} />
      </Photo>
      <Mark x={188} y={226} ok={false} />
      <Mark x={304} y={226} ok />
      <T x={188} y={254} size={13} bold anchor="middle">
        Estirada
      </T>
      <T x={188} y={271} size={12} fill={K.muted} anchor="middle">
        todo se deforma
      </T>
      <T x={304} y={254} size={13} bold anchor="middle">
        Reorganizada
      </T>
      <T x={304} y={271} size={12} fill={K.muted} anchor="middle">
        cada cosa cabe
      </T>
    </Fig>
  );
}

export function CarpetaCampana() {
  const rows: [string, string[], string][] = [
    ["1_recursos", ["fotos, íconos, letras"], "lo que usas"],
    ["2_plantillas", ["la base, sin tocar"], "de donde copias"],
    ["3_editables", ["afiche, historia, banner"], "lo que trabajas"],
    ["4_exportaciones", ["png, jpg y pdf finales"], "lo que publicas"],
  ];
  return (
    <Fig h={302}>
      <Folder x={4} y={4} width={34} height={34} color={K.gold} fill={K.goldSoft} />
      <T x={46} y={27} size={14} bold>
        2027-03_campaña-familias
      </T>
      <path d="M21,42 V246" stroke={K.line} strokeWidth={3} />
      {rows.map(([n, d, u], i) => {
        const y = 48 + i * 56;
        const last = i === 3;
        return (
          <g key={n}>
            <path d={`M21,${y + 23} H40`} stroke={K.line} strokeWidth={3} />
            <Box
              x={42}
              y={y}
              w={314}
              h={48}
              fill={last ? K.blueSoft : K.soft}
              stroke={last ? K.teal : undefined}
            />
            <Folder x={52} y={y + 12} width={24} height={24} color={last ? K.teal : K.blue} />
            <T x={86} y={y + 20} size={13.5} bold>
              {n}
            </T>
            <T x={86} y={y + 37} size={12.5} fill={K.muted}>
              {d}
            </T>
            <T x={346} y={y + 20} size={12} bold fill={last ? K.tealText : K.blueText} anchor="end">
              {u}
            </T>
          </g>
        );
      })}
      <T x={180} y={290} size={12.5} bold fill={K.blueText} anchor="middle">
        Quien publica solo abre la carpeta 4.
      </T>
    </Fig>
  );
}

export function VectorPixel() {
  const N = 11;
  const cells: ReactNode[] = [];
  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++) {
      const d = Math.hypot(c - 0.2, r - N + 0.8);
      const a = d < 7.4 ? 1 : d < 8.4 ? 0.62 : d < 9.2 ? 0.24 : 0;
      if (a)
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c * 14.6}
            y={r * 14.6}
            width={14.2}
            height={14.2}
            fill="#0b3970"
            opacity={a}
          />,
        );
    }
  const small = (x: number) => (
    <g>
      <rect x={x} y={4} width={46} height={46} rx={6} fill="#fff" stroke="#b9c8d5" />
      <circle cx={x + 23} cy={27} r={16} fill={NAVY} />
      <rect x={x + 20} y={10} width={18} height={18} fill="none" stroke="#e08a00" strokeWidth={2} />
      <path
        d={`M${x + 20},28 L${x - 57},68 M${x + 38},28 L${x + 103},68`}
        stroke="#e08a00"
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
    </g>
  );
  return (
    <Fig h={322}>
      {small(67)}
      {small(247)}
      <Photo x={8} y={68} w={164} h={160} id="vp-a">
        <rect width={164} height={160} fill="#fff" />
        {cells}
      </Photo>
      <Photo x={188} y={68} w={164} h={160} id="vp-b">
        <rect width={164} height={160} fill="#fff" />
        <circle cx={4} cy={160} r={122} fill={NAVY} />
      </Photo>
      <T x={90} y={250} size={14} bold anchor="middle">
        Mapa de bits
      </T>
      <T x={90} y={268} size={12.5} fill={K.muted} anchor="middle">
        {["JPG y PNG: al agrandar", "se ven los cuadritos"]}
      </T>
      <T x={270} y={250} size={14} bold anchor="middle">
        Vector
      </T>
      <T x={270} y={268} size={12.5} fill={K.muted} anchor="middle">
        {["SVG, PDF y AI: el borde", "siempre queda limpio"]}
      </T>
      <T x={180} y={312} size={12.5} bold fill={K.blueText} anchor="middle">
        El mismo logo, ampliado muchas veces.
      </T>
    </Fig>
  );
}

export function PlantillaBloqueada() {
  const layers: [string, boolean, typeof Type][] = [
    ["Título", false, Type],
    ["Fecha", false, Clock],
    ["Foto", false, ImageIcon],
    ["Logo", true, Hash],
    ["Fondo", true, ImageIcon],
  ];
  return (
    <Fig h={286}>
      <Photo x={4} y={4} w={150} h={210} id="pb-a">
        <rect width={150} height={210} fill={NAVY} />
        <Logo x={98} y={12} />
        <rect
          x={12}
          y={42}
          width={126}
          height={86}
          rx={4}
          fill="#c9d6e2"
          stroke="#3ddc97"
          strokeWidth={2}
          strokeDasharray="5 3"
        />
        <ImageIcon x={61} y={70} width={28} height={28} color="#56697f" />
        <rect
          x={12}
          y={138}
          width={126}
          height={28}
          rx={3}
          fill="none"
          stroke="#3ddc97"
          strokeWidth={2}
          strokeDasharray="5 3"
        />
        <T x={20} y={157} size={14} bold fill="#fff">
          Título aquí
        </T>
        <rect
          x={12}
          y={174}
          width={92}
          height={24}
          rx={3}
          fill="none"
          stroke="#3ddc97"
          strokeWidth={2}
          strokeDasharray="5 3"
        />
        <T x={20} y={190} size={12} fill={GOLD}>
          Fecha y hora
        </T>
      </Photo>
      <Box x={166} y={4} w={190} h={210} />
      <T x={178} y={25} size={13} bold>
        Capas
      </T>
      {layers.map(([n, lock], i) => {
        const Icon = lock ? Lock : LockOpen;
        return (
          <g key={n}>
            <rect
              x={174}
              y={34 + i * 35}
              width={174}
              height={30}
              rx={7}
              fill={lock ? K.soft : K.blueSoft}
              stroke={lock ? K.line : K.teal}
              strokeWidth={1.5}
            />
            <T x={186} y={53.5 + i * 35} size={13} fill={lock ? K.muted : K.fg} bold={!lock}>
              {n}
            </T>
            <Icon
              x={322}
              y={40.5 + i * 35}
              width={17}
              height={17}
              color={lock ? K.muted : K.teal}
            />
          </g>
        );
      })}
      <T x={180} y={240} size={13} bold anchor="middle">
        Solo se cambia lo que está punteado
      </T>
      <T x={180} y={259} size={12.5} fill={K.muted} anchor="middle">
        {["Alguien nuevo hace el afiche en minutos", "y no puede dañar el fondo ni el logo."]}
      </T>
    </Fig>
  );
}

function Door({ w, h, at = 0.62 }: { w: number; h: number; at?: number }) {
  const cx = w * at;
  return (
    <>
      <rect width={w} height={h} fill="#22303f" />
      <path
        d={`M${cx - w * 0.13},${h * 0.2} h${w * 0.26} v${h * 0.62} h${-w * 0.26} Z`}
        fill="#ffd98a"
      />
      <path
        d={`M${cx - w * 0.13},${h * 0.82} L${cx - w * 0.42},${h} H${cx + w * 0.42} L${cx + w * 0.13},${h * 0.82} Z`}
        fill="#ffd98a"
        opacity={0.4}
      />
    </>
  );
}

export function UnaIdeaGrafica() {
  return (
    <Fig h={322}>
      <Box x={4} y={4} w={352} h={36} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={27} size={13.5} bold anchor="middle">
        «La luz que entra por la puerta abierta»
      </T>
      <Arrow
        points={[
          [180, 43],
          [180, 58],
        ]}
      />
      <Photo x={4} y={64} w={110} h={156} id="ui-a">
        <Door w={110} h={156} />
        <T x={10} y={24} size={14} bold fill="#fff">
          Hay lugar
        </T>
        <T x={10} y={146} size={11} bold fill="#fff">
          Sáb. 7:00 p. m.
        </T>
      </Photo>
      <Photo x={126} y={64} w={92} h={156} id="ui-b">
        <Door w={92} h={156} />
        <T x={8} y={24} size={13} bold fill="#fff">
          Faltan 3 días
        </T>
      </Photo>
      <Photo x={230} y={64} w={126} h={71} id="ui-c">
        <Door w={126} h={71} at={0.8} />
        <T x={8} y={26} size={12} bold fill="#fff">
          {["Te están", "esperando"]}
        </T>
      </Photo>
      <Photo x={230} y={149} w={71} h={71} id="ui-d">
        <Door w={71} h={71} />
      </Photo>
      <T x={59} y={240} size={12.5} bold anchor="middle">
        Afiche
      </T>
      <T x={172} y={240} size={12.5} bold anchor="middle">
        Historia
      </T>
      <T x={310} y={170} size={12.5} bold>
        {["Video", "y perfil"]}
      </T>
      <Box x={4} y={254} w={352} h={62} fill={K.blueSoft} />
      <T x={180} y={276} size={12.5} anchor="middle">
        {[
          "Tapa los textos con el dedo: la puerta con luz",
          "ya te dice que son de la misma campaña.",
        ]}
      </T>
    </Fig>
  );
}

export function FasesCampana() {
  const rows: [string, string, string, string][] = [
    ["Expectativa", "3 semanas antes", "«Algo se está abriendo…»", "#56697f"],
    ["Lanzamiento", "2 semanas antes", "«Campaña familiar, 13 de marzo»", "#0b3970"],
    ["Recordatorio", "la última semana", "«Es este sábado. ¿A quién traes?»", "#066a9b"],
    ["Cierre", "después", "«Gracias por venir. Seguimos el…»", "#0e7a75"],
  ];
  return (
    <Fig h={318}>
      {rows.map(([n, when, t, c], i) => {
        const y = 4 + i * 70;
        const open = [0.1, 0.55, 1, 1][i];
        return (
          <g key={n}>
            <Box x={4} y={y} w={352} h={62} />
            <Photo x={12} y={y + 7} w={48} h={48} id={`fc-${i}`}>
              <rect width={48} height={48} fill="#22303f" />
              <rect x={24 - 12 * open} y={8} width={24 * open} height={32} fill="#ffd98a" />
              <path
                d={`M${24 - 12 * open},40 L${24 - 24 * open},48 H${24 + 24 * open} L${24 + 12 * open},40 Z`}
                fill="#ffd98a"
                opacity={0.45}
              />
            </Photo>
            <rect x={70} y={y + 8} width={98} height={22} rx={11} fill={c} />
            <T x={119} y={y + 23.5} size={12.5} bold fill="#fff" anchor="middle">
              {n}
            </T>
            <T x={178} y={y + 23.5} size={12} fill={K.muted}>
              {when}
            </T>
            <T x={72} y={y + 49} size={13}>
              {t}
            </T>
          </g>
        );
      })}
      <T x={180} y={304} size={12.5} bold fill={K.blueText} anchor="middle">
        La puerta se va abriendo; la plantilla no cambia.
      </T>
    </Fig>
  );
}

export function TiposCampana() {
  return (
    <Fig h={262}>
      <Photo x={4} y={4} w={112} h={156} id="tc-1">
        <rect width={112} height={156} fill="#fff" />
        <rect width={112} height={8} fill={NAVY} />
        <Logo x={31} y={26} w={50} h={24} fill={NAVY} text="#fff" />
        <T x={56} y={86} size={13} bold fill={NAVY} anchor="middle">
          {["Semana de", "aniversario"]}
        </T>
        <path d="M36,116 H76" stroke={GOLD} strokeWidth={3} />
        <T x={56} y={138} size={10.5} fill="#56697f" anchor="middle">
          1 al 7 de marzo
        </T>
      </Photo>
      <Photo x={124} y={4} w={112} h={156} id="tc-2">
        <rect width={112} height={156} fill="#f0d6b0" />
        <Bust x={56} y={86} s={1.4} shirt="#c4622d" />
        <T x={56} y={24} size={13} bold fill={NAVY} anchor="middle">
          {["¿Cansado de", "cargar solo?"]}
        </T>
      </Photo>
      <Photo x={244} y={4} w={112} h={156} id="tc-3">
        <rect width={112} height={156} fill="#0e7a75" />
        <T x={56} y={24} size={12} bold fill="#fff" anchor="middle">
          Retiro juvenil
        </T>
        <T x={56} y={78} size={44} bold fill={GOLD} anchor="middle">
          13
        </T>
        <T x={56} y={96} size={13} bold fill="#fff" anchor="middle">
          de marzo
        </T>
        <T x={56} y={115} size={10.5} fill="#fff" anchor="middle">
          Finca El Retiro
        </T>
        <rect x={18} y={126} width={76} height={20} rx={10} fill="#fff" />
        <T x={56} y={140} size={11} bold fill="#0b5753" anchor="middle">
          Inscríbete
        </T>
      </Photo>
      {(
        [
          ["Institucional", ["sobria, la", "identidad manda"]],
          ["Evangelística", ["una persona y", "su necesidad"]],
          ["De evento", ["la fecha es lo", "más grande"]],
        ] as [string, string[]][]
      ).map(([a, b], i) => (
        <g key={a}>
          <T x={60 + i * 120} y={184} size={13.5} bold anchor="middle">
            {a}
          </T>
          <T x={60 + i * 120} y={203} size={12.5} fill={K.muted} anchor="middle">
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={250} size={12.5} bold fill={K.blueText} anchor="middle">
        Mira qué es lo primero que ves en cada una.
      </T>
    </Fig>
  );
}
