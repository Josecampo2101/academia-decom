import {
  BookOpen,
  CalendarDays,
  Check,
  Image as Picture,
  MapPin,
  Target,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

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

export function Acentuacion() {
  const rows: [string, string[], number, string, string][] = [
    ["Aguda", ["can", "ción"], 1, "fuerza en la última", "tilde si termina en vocal, n o s"],
    ["Llana", ["ár", "bol"], 0, "fuerza en la penúltima", "tilde si NO termina en vocal, n o s"],
    ["Esdrújula", ["pá", "gi", "na"], 0, "fuerza en la antepenúltima", "siempre lleva tilde"],
  ];
  return (
    <Fig h={336}>
      {rows.map(([name, parts, strong, where, rule], i) => {
        const y = 4 + i * 112;
        const total = parts.length * 74;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={102} />
            <T x={18} y={y + 28} size={16} bold>
              {name}
            </T>
            {parts.map((part, j) => (
              <g key={part}>
                <Box
                  x={346 - total + j * 74}
                  y={y + 12}
                  w={68}
                  h={j === strong ? 42 : 34}
                  rx={8}
                  fill={j === strong ? K.blue : K.card}
                  stroke={j === strong ? undefined : K.line}
                />
                <T
                  x={380 - total + j * 74}
                  y={y + (j === strong ? 40 : 35)}
                  size={j === strong ? 20 : 17}
                  bold
                  fill={j === strong ? "#fff" : K.fg}
                  anchor="middle"
                >
                  {part}
                </T>
              </g>
            ))}
            <T x={18} y={y + 73} size={12.5} bold fill={K.blueText}>
              {where}
            </T>
            <T x={18} y={y + 91} size={12.5} fill={K.muted}>
              {rule}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function Puntuacion() {
  const rows: [string, string, string][] = [
    ["Vienes el sábado?", "¿Vienes el sábado?", "se abre y se cierra"],
    ["Hermanos los esperamos", "Hermanos, los esperamos", "coma al llamar a alguien"],
    ["El pastor, invita a todos", "El pastor invita a todos", "sin coma entre sujeto y verbo"],
    ["A las 7pm", "A las 7:00 p. m.", "con espacio y puntos"],
  ];
  return (
    <Fig h={344}>
      {rows.map(([bad, good, why], i) => {
        const y = 4 + i * 85;
        return (
          <g key={bad}>
            <Box x={4} y={y} w={352} h={77} />
            <Mark x={24} y={y + 18} ok={false} r={9} />
            <T x={42} y={y + 23} size={13.5} fill={K.muted}>
              {bad}
            </T>
            <Mark x={24} y={y + 42} ok r={9} />
            <T x={42} y={y + 47} size={15} bold>
              {good}
            </T>
            <T x={42} y={y + 66} size={12} bold fill={K.blueText}>
              {why}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function HayAhiAy() {
  const cols = [
    { icon: CalendarDays, word: "hay", idea: "existe", ex: ["Hay culto", "el viernes"] },
    { icon: MapPin, word: "ahí", idea: "un lugar", ex: ["Nos vemos", "ahí"] },
    { icon: Zap, word: "¡ay!", idea: "un quejido", ex: ["¡Ay,", "qué dolor!"] },
  ];
  return (
    <Fig h={188}>
      {cols.map(({ icon: Icon, word, idea, ex }, i) => {
        const x = 4 + i * 119;
        return (
          <g key={word}>
            <Box x={x} y={4} w={114} h={180} />
            <Icon x={x + 43} y={18} width={28} height={28} color={K.gold} />
            <T x={x + 57} y={78} size={22} bold fill={K.blueText} anchor="middle">
              {word}
            </T>
            <T x={x + 57} y={100} size={12.5} fill={K.muted} anchor="middle">
              {idea}
            </T>
            <path d={`M${x + 20},114 h74`} stroke={K.line} strokeWidth={1.5} />
            <T x={x + 57} y={140} size={13.5} bold anchor="middle">
              {ex}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function CuatroTextos() {
  const cards: [string, string, string[], string][] = [
    ["Informativo", "da datos", ["Qué", "Cuándo y dónde", "Quién y cómo"], K.blue],
    [
      "Explicativo",
      "hace comprender",
      ["Tema o pregunta", "Partes y ejemplos", "Conclusión"],
      K.teal,
    ],
    [
      "Institucional",
      "decisión oficial",
      ["Quién y fecha", "Asunto y mensaje", "Firma"],
      "#0b3970",
    ],
    ["Persuasivo", "mueve a actuar", ["Gancho", "Razón y datos", "Llamado a la acción"], K.gold],
  ];
  return (
    <Fig h={366}>
      {cards.map(([name, goal, parts, color], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 184;
        const ink = color === K.gold ? K.onGold : "#fff";
        return (
          <g key={name}>
            <Box x={x} y={y} w={172} h={174} />
            <path
              d={`M${x},${y + 12} a12,12 0 0 1 12,-12 h148 a12,12 0 0 1 12,12 v32 h-172 Z`}
              fill={color}
            />
            <T x={x + 14} y={y + 20} size={14.5} bold fill={ink}>
              {name}
            </T>
            <T x={x + 14} y={y + 36} size={12} fill={ink}>
              {goal}
            </T>
            {parts.map((part, j) => (
              <g key={part}>
                <Box
                  x={x + 12}
                  y={y + 54 + j * 38}
                  w={148}
                  h={31}
                  rx={7}
                  fill={K.card}
                  stroke={K.line}
                />
                <T x={x + 24} y={y + 74 + j * 38} size={12.5} bold={j === 0}>
                  {part}
                </T>
              </g>
            ))}
          </g>
        );
      })}
    </Fig>
  );
}

export function Persuasivo() {
  const steps: [string, string[]][] = [
    ["Gancho", ["¿Necesitas un nuevo comienzo?"]],
    ["Razón", ["Hay un lugar para ti y tu familia."]],
    ["Datos", ["Sábado, 7:00 p. m., en el templo."]],
    ["Llamado", ["Ven y trae a un amigo."]],
  ];
  return (
    <Fig h={286}>
      {steps.map(([name, text], i) => {
        const y = 4 + i * 62;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={48} fill={i === 3 ? K.blue : K.soft} />
            <Badge x={26} y={y + 24} n={i + 1} />
            <T x={48} y={y + 29} size={13} bold fill={i === 3 ? "#fff" : K.blueText}>
              {name}
            </T>
            <T x={122} y={y + 29} size={13.5} bold={i === 3} fill={i === 3 ? "#fff" : K.fg}>
              {text}
            </T>
            {i < 3 ? (
              <Arrow
                points={[
                  [180, y + 49],
                  [180, y + 60],
                ]}
              />
            ) : null}
          </g>
        );
      })}
      <Mark x={36} y={266} ok={false} r={9} />
      <T x={54} y={271} size={12.5} fill={K.muted}>
        Sin exagerar ni presionar con culpa
      </T>
    </Fig>
  );
}

export function Publicacion() {
  return (
    <Fig h={352}>
      <Box x={4} y={4} w={216} h={344} rx={16} fill={K.card} stroke={K.line} />
      <circle cx={26} cy={26} r={11} fill={K.blue} />
      <rect x={44} y={22} width={90} height={8} rx={4} fill={K.line} />
      <rect x={5} y={46} width={214} height={130} fill="#0b3970" />
      <Picture x={96} y={58} width={32} height={32} color="#ffbd00" />
      <T x={112} y={120} size={18} bold fill="#fff" anchor="middle">
        {["Retiro de jóvenes", "15 de marzo"]}
      </T>
      <T x={18} y={204} size={13.5} bold>
        ¿Un día para descansar?
      </T>
      <T x={18} y={230} size={12.5}>
        {["Vamos a El Paraíso:", "oración, juegos y comida.", "Valor: $80.000."]}
      </T>
      <T x={18} y={296} size={13.5} bold fill={K.blueText}>
        Inscríbete antes del 1
      </T>
      {(
        [
          [112, "Titular", "corto y concreto"],
          [200, "Gancho", "la primera línea"],
          [244, "Mensaje", "dos o tres líneas"],
          [292, "Llamado", "qué debe hacer"],
        ] as const
      ).map(([y, name, idea]) => (
        <g key={name}>
          <path d={`M222,${y} H238`} stroke={K.teal} strokeWidth={2.5} />
          <circle cx={238} cy={y} r={4} fill={K.teal} />
          <T x={248} y={y} size={13.5} bold>
            {name}
          </T>
          <T x={248} y={y + 16} size={11} fill={K.muted}>
            {idea}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function LeerEscuchar() {
  return (
    <Fig h={322}>
      <Box x={4} y={4} w={352} h={138} />
      <BookOpen x={18} y={16} width={20} height={20} color={K.blue} />
      <T x={46} y={31} size={14} bold fill={K.blueText}>
        Para leer
      </T>
      <Box x={18} y={46} w={324} h={62} fill={K.card} stroke={K.line} rx={8} />
      <T x={30} y={69} size={14} bold>
        Vigilia · vie. 20 mar. · 9:00 p. m.
      </T>
      <T x={30} y={92} size={13}>
        Templo central. Lleva tu Biblia.
      </T>
      <T x={18} y={130} size={12} fill={K.muted}>
        el lector puede volver atrás a mirar el dato
      </T>
      <Box x={4} y={152} w={352} h={166} fill={K.blueSoft} />
      <Volume2 x={18} y={164} width={20} height={20} color={K.teal} />
      <T x={46} y={179} size={14} bold fill={K.tealText}>
        Para escuchar
      </T>
      <Box x={18} y={194} w={324} h={90} fill={K.card} stroke={K.line} rx={8} />
      <T x={30} y={217} size={13.5}>
        {[
          "«Este viernes tenemos vigilia.",
          "Empieza a las nueve de la noche.",
          "Es aquí, en el templo.",
        ]}
      </T>
      <T x={30} y={272} size={13.5} bold>
        Recuerden: viernes, nueve de la noche.»
      </T>
      <T x={18} y={306} size={12} fill={K.muted}>
        frases cortas, sin abreviaturas, y el dato se repite
      </T>
    </Fig>
  );
}
