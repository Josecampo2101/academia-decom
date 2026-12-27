import {
  AudioLines,
  Building2,
  Church,
  Clapperboard,
  FileText,
  Handshake,
  Image as ImageIcon,
  Megaphone,
  MessageCircle,
  Newspaper,
  Printer,
  Smartphone,
  User,
  Users,
  Video,
} from "lucide-react";
import { Bust } from "./camara";
import { Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const GOLD = "#ffbd00";
const n1 = (n: number) => Math.round(n * 10) / 10;

function Dot({ x, y, c, r = 6 }: { x: number; y: number; c: string; r?: number }) {
  return (
    <>
      <circle cx={x} cy={y - r * 0.7} r={r * 0.72} fill={c} />
      <path
        d={`M${n1(x - r * 1.15)},${n1(y + r * 1.5)} q0,${n1(-r * 1.5)} ${n1(r * 1.15)},${n1(-r * 1.5)} t${n1(r * 1.15)},${n1(r * 1.5)} Z`}
        fill={c}
      />
    </>
  );
}

export function MatrizDofa() {
  const cells: [string, string[], string, number, number][] = [
    ["Fortalezas", ["Marta edita", "muy bien video"], "#0e7a75", 0, 0],
    ["Debilidades", ["el equipo son", "dos personas"], "#b8452f", 1, 0],
    ["Oportunidades", ["llegaron familias", "jóvenes al barrio"], "#066a9b", 0, 1],
    ["Amenazas", ["internet se cae", "cuando llueve"], "#8a5f00", 1, 1],
  ];
  return (
    <Fig h={330}>
      <T x={132} y={16} size={13} bold fill={K.tealText} anchor="middle">
        A favor
      </T>
      <T x={281} y={16} size={13} bold fill={K.alert} anchor="middle">
        En contra
      </T>
      <T x={4} y={74} size={12.5} bold fill={K.muted}>
        {["Adentro", "del", "equipo"]}
      </T>
      <T x={4} y={190} size={12.5} bold fill={K.muted}>
        {["Afuera,", "en el", "barrio"]}
      </T>
      {cells.map(([n, t, c, cx, cy]) => {
        const x = 60 + cx * 149;
        const y = 26 + cy * 116;
        return (
          <g key={n}>
            <Box x={x} y={y} w={145} h={110} />
            <path
              d={`M${x},${y + 12} a12,12 0 0 1 12,-12 H${x + 133} a12,12 0 0 1 12,12 V${y + 34} H${x} Z`}
              fill={c}
            />
            <T x={x + 72} y={y + 23} size={14} bold fill="#fff" anchor="middle">
              {n}
            </T>
            <T x={x + 72} y={y + 67} size={13} anchor="middle">
              {t}
            </T>
          </g>
        );
      })}
      <Box x={4} y={270} w={352} h={56} fill={K.blueSoft} />
      <T x={180} y={292} size={12.5} anchor="middle">
        {[
          "Une una de adentro con una de afuera: «Marta puede",
          "hacer videos para esas familias». Ahí nace el plan.",
        ]}
      </T>
    </Fig>
  );
}

export function ObjetivoPartes() {
  const rows: [string, string, string, string][] = [
    ["Específico", "visitantes nuevos", "no «más gente»", "#0b3970"],
    ["Medible", "40", "se pueden contar", "#066a9b"],
    ["Alcanzable", "el año pasado: 25", "difícil, no imposible", "#0e7a75"],
    ["Relevante", "llegar al barrio", "lo que la iglesia busca", "#7a5aa6"],
    ["Con plazo", "15 al 17 de agosto", "tiene fecha de cierre", "#8a5f00"],
  ];
  return (
    <Fig h={334}>
      <Box x={4} y={4} w={352} h={62} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={30} size={14} bold anchor="middle">
        {["«Que 40 visitantes nuevos asistan a la", "campaña del 15 al 17 de agosto»"]}
      </T>
      {rows.map(([a, b, c, col], i) => {
        const y = 78 + i * 45;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={38} rx={9} />
            <rect x={4} y={y} width={92} height={38} rx={9} fill={col} />
            <T x={50} y={y + 24} size={12.5} bold fill="#fff" anchor="middle">
              {a}
            </T>
            <T x={106} y={y + 24} size={12.5} bold>
              {b}
            </T>
            <T x={348} y={y + 24} size={11.5} fill={K.muted} anchor="end">
              {c}
            </T>
          </g>
        );
      })}
      <T x={180} y={324} size={12.5} bold fill={K.blueText} anchor="middle">
        «Que venga mucha gente» no pasa ninguna de las cinco.
      </T>
    </Fig>
  );
}

export function TresPublicos() {
  const rows = [
    [
      User,
      "Interno",
      "equipo y líderes",
      ["se enteran primero", "y saben qué decir"],
      "#56697f",
      3,
    ],
    [Users, "Secundario", "los miembros", ["reciben con qué", "invitar"], "#066a9b", 6],
    [
      Handshake,
      "Principal",
      "familias del barrio",
      ["a ellas va dirigida", "la campaña"],
      "#0e7a75",
      10,
    ],
  ] as const;
  return (
    <Fig h={306}>
      {rows.map(([Icon, n, who, t, c, k], i) => {
        const y = 4 + i * 90;
        return (
          <g key={n}>
            <Box
              x={4}
              y={y}
              w={352}
              h={72}
              fill={i === 2 ? K.blueSoft : K.soft}
              stroke={i === 2 ? K.teal : undefined}
            />
            <circle cx={34} cy={y + 36} r={20} fill={c} />
            <Icon x={23} y={y + 25} width={22} height={22} color="#fff" />
            <T x={66} y={y + 25} size={14.5} bold>
              {n}
            </T>
            <T x={66} y={y + 43} size={12.5} fill={K.muted}>
              {who}
            </T>
            {Array.from({ length: k }, (_, j) => (
              <Dot key={j} x={71 + j * 13} y={y + 58} c={c} r={4.4} />
            ))}
            <T x={222} y={y + 33} size={12.5}>
              {[...t]}
            </T>
            {i < 2 ? (
              <Arrow
                points={[
                  [34, y + 74],
                  [34, y + 88],
                ]}
                color={K.muted}
              />
            ) : null}
          </g>
        );
      })}
      <T x={180} y={282} size={12.5} bold fill={K.blueText} anchor="middle">
        {["El mensaje pasa de uno a otro. Si el primero", "no lo sabe, al último no le llega."]}
      </T>
    </Fig>
  );
}

const PIL: [string, number, string][] = [
  ["Edificación", 6, "#066a9b"],
  ["Testimonios", 5, "#7a5aa6"],
  ["Vida de la iglesia", 4, "#0e7a75"],
  ["Invitación", 3, "#b8452f"],
  ["Información", 2, "#8a5f00"],
];

export function VeintePublicaciones() {
  const flat = PIL.flatMap(([, k, c]) => Array.from({ length: k }, () => c));
  // Orden repartido, para que no salgan todas las del mismo pilar juntas.
  const order = flat.map((_, i) => flat[(i * 7) % 20]);
  return (
    <Fig h={328}>
      <T x={4} y={16} size={13} bold>
        Un mes de ejemplo: 20 publicaciones
      </T>
      {order.map((c, i) => (
        <rect
          key={i}
          x={4 + (i % 5) * 71.2}
          y={26 + Math.floor(i / 5) * 32}
          width={67}
          height={27}
          rx={6}
          fill={c}
        />
      ))}
      {PIL.map(([n, k, c], i) => (
        <g key={n}>
          <rect x={4} y={168 + i * 27} width={18} height={18} rx={5} fill={c} />
          <T x={32} y={182 + i * 27} size={13.5} bold>
            {n}
          </T>
          <T x={226} y={182 + i * 27} size={13} bold fill={K.blueText} anchor="end">
            {`${k * 5} %`}
          </T>
          <T x={244} y={182 + i * 27} size={12.5} fill={K.muted}>
            {`${k} publicaciones`}
          </T>
        </g>
      ))}
      <T x={180} y={320} size={12.5} bold fill={K.blueText} anchor="middle">
        No tiene que salir exacto: es una guía.
      </T>
    </Fig>
  );
}

export function Trimestre() {
  const months: [string, string, string, number, string][] = [
    ["Enero", "Nuevo comienzo", "#066a9b", 4, "4 textos de ánimo"],
    ["Febrero", "Testimonios de familias", "#7a5aa6", 4, "4 videos cortos"],
    ["Marzo", "Semana Santa", "#0e7a75", 5, "afiche, video, WhatsApp"],
  ];
  let w = 0;
  return (
    <Fig h={318}>
      {months.map(([m, t, c, k, f], i) => {
        const y = 4 + i * 84;
        const s = w;
        w += k;
        return (
          <g key={m}>
            <Box x={4} y={y} w={352} h={76} />
            <rect x={4} y={y} width={78} height={76} rx={12} fill={c} />
            <T x={43} y={y + 44} size={14.5} bold fill="#fff" anchor="middle">
              {m}
            </T>
            <T x={94} y={y + 22} size={13.5} bold>
              {t}
            </T>
            <T x={94} y={y + 39} size={12} fill={K.muted}>
              {f}
            </T>
            {Array.from({ length: k }, (_, j) => {
              const hot = i === 2 && j >= 2;
              return (
                <g key={j}>
                  <rect
                    x={94 + j * 51}
                    y={y + 48}
                    width={47}
                    height={20}
                    rx={5}
                    fill={hot ? GOLD : K.card}
                    stroke={hot ? "#e08a00" : K.line}
                    strokeWidth={1.5}
                  />
                  <T
                    x={117.5 + j * 51}
                    y={y + 62}
                    size={11}
                    bold={hot}
                    fill={hot ? NAVY : K.muted}
                    anchor="middle"
                  >
                    {`sem. ${s + j + 1}`}
                  </T>
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x={4} y={262} width={18} height={14} rx={4} fill={GOLD} stroke="#e08a00" />
      <T x={30} y={274} size={12.5}>
        semanas fuertes: ahí se concentra el equipo
      </T>
      <T x={180} y={304} size={12.5} bold fill={K.blueText} anchor="middle">
        Primero las fechas de la iglesia; después los temas.
      </T>
    </Fig>
  );
}

export function HorasEquipo() {
  const people: [string, number, string][] = [
    ["Ana", 4, "#0b4f86"],
    ["Luis", 3, "#c4622d"],
    ["Marta", 2, "#3f7d58"],
  ];
  const plan = (y: number, items: [string, number][], ok: boolean) => {
    let x = 4;
    const U = 25;
    return (
      <g key={y}>
        <Mark x={16} y={y + 10} ok={ok} r={10} />
        <T x={34} y={y + 15} size={13.5} bold>
          {ok ? "Tres piezas: 9 horas" : "Cinco piezas: 14 horas"}
        </T>
        {items.map(([t, h], i) => {
          const el = (
            <g key={i}>
              <rect
                x={x}
                y={y + 28}
                width={h * U - 3}
                height={36}
                rx={5}
                fill={(x - 4) / U >= 9 ? "#b8452f" : ok ? "#0e7a75" : "#066a9b"}
              />
              <T x={x + (h * U - 3) / 2} y={y + 50} size={11} bold fill="#fff" anchor="middle">
                {t}
              </T>
            </g>
          );
          x += h * U;
          return el;
        })}
        <path d={`M${4 + 9 * U - 1.5},${y + 22} V${y + 72}`} stroke={K.gold} strokeWidth={3} />
      </g>
    );
  };
  return (
    <Fig h={322}>
      <T x={4} y={16} size={13} bold>
        Horas libres por semana
      </T>
      {people.map(([n, h, c], i) => (
        <g key={n}>
          <Box x={4 + i * 90} y={26} w={82} h={56} />
          <Dot x={26 + i * 90} y={54} c={c} r={10} />
          <T x={46 + i * 90} y={49} size={12.5} bold>
            {n}
          </T>
          <T x={46 + i * 90} y={67} size={12.5} fill={K.muted}>
            {`${h} h`}
          </T>
        </g>
      ))}
      <T x={316} y={52} size={24} bold fill={K.gold} anchor="middle">
        9 h
      </T>
      <T x={316} y={72} size={12} fill={K.muted} anchor="middle">
        en total
      </T>
      {plan(
        104,
        [
          ["video", 4],
          ["reel", 3],
          ["afiche", 2],
          ["reel", 3],
          ["textos", 2],
        ],
        false,
      )}
      {plan(
        192,
        [
          ["video", 4],
          ["reel", 3],
          ["afiche", 2],
        ],
        true,
      )}
      <T x={180} y={290} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "La línea amarilla es lo que el equipo puede dar.",
          "Lo que se pasa, no sale o sale mal.",
        ]}
      </T>
    </Fig>
  );
}

export function DelProblemaLema() {
  const rows: [string, string[], string][] = [
    ["Problema", ["Las familias nuevas del barrio", "no saben que la iglesia existe"], "#56697f"],
    ["Objetivo", ["40 visitantes nuevos", "en tres noches"], "#066a9b"],
    ["Público", ["familias del barrio", "que no asisten a ninguna iglesia"], "#0e7a75"],
  ];
  return (
    <Fig h={330}>
      {rows.map(([a, b, c], i) => {
        const y = 4 + i * 74;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={56} />
            <rect x={4} y={y} width={96} height={56} rx={12} fill={c} />
            <T x={52} y={y + 33} size={14} bold fill="#fff" anchor="middle">
              {a}
            </T>
            <T x={114} y={y + 25} size={13}>
              {b}
            </T>
            <Arrow
              points={[
                [180, y + 58],
                [180, y + 72],
              ]}
              color={K.muted}
            />
          </g>
        );
      })}
      <rect x={4} y={226} width={352} height={64} rx={12} fill={NAVY} />
      <T x={180} y={247} size={12} bold fill="#cfe3f3" anchor="middle">
        CONCEPTO
      </T>
      <T x={180} y={274} size={20} bold fill={GOLD} anchor="middle">
        «Hay lugar para ti»
      </T>
      <T x={180} y={314} size={12.5} bold fill={K.blueText} anchor="middle">
        El lema sale de último, no de primero.
      </T>
    </Fig>
  );
}

export function CurvaCampana() {
  const ph: [string, string, string, number, number][] = [
    ["Expectativa", "¿Quién te guardó una silla?", "#56697f", 14, 92],
    ["Lanzamiento", "video principal y afiches", "#b8452f", 92, 170],
    ["Mantenimiento", "testimonios, WhatsApp", "#066a9b", 170, 284],
    ["Cierre", "gracias y resultados", "#0e7a75", 284, 346],
  ];
  return (
    <Fig h={332}>
      <Box x={4} y={4} w={352} h={168} />
      {ph.map(([n, , c, a, b]) => (
        <g key={n}>
          <rect x={a} y={14} width={b - a - 2} height={128} rx={4} fill={c} opacity={0.14} />
        </g>
      ))}
      <path
        d="M14,134 C44,130 70,112 92,92 C108,66 118,40 134,40 C156,40 168,74 196,82 C224,88 244,78 262,42 C272,24 280,26 288,52 C300,96 320,116 346,122"
        stroke={K.blue}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={270} cy={31} r={7} fill={K.gold} />
      <T x={262} y={26} size={12} bold fill={K.gold} anchor="end">
        las tres noches
      </T>
      {["semana 1", "semana 2", "semana 3", "después"].map((t, i) => (
        <T key={t} x={[53, 131, 227, 314][i]} y={160} size={11.5} fill={K.muted} anchor="middle">
          {t}
        </T>
      ))}
      {ph.map(([n, t, c], i) => (
        <g key={n}>
          <rect x={4} y={184 + i * 29} width={18} height={18} rx={5} fill={c} />
          <T x={32} y={198 + i * 29} size={13.5} bold>
            {n}
          </T>
          <T x={144} y={198 + i * 29} size={12.5} fill={K.muted}>
            {t}
          </T>
        </g>
      ))}
      <T x={180} y={320} size={12.5} bold fill={K.blueText} anchor="middle">
        La línea es la atención de la gente: se cae si no la cuidas.
      </T>
    </Fig>
  );
}

export function FichaOficial() {
  const pieces = [
    [ImageIcon, "Afiche"],
    [Video, "Video"],
    [Megaphone, "Anuncio"],
    [MessageCircle, "WhatsApp"],
  ] as const;
  const wrong = ["sáb. 13", "vie. 12", "sáb. 7 p. m.", "sáb. 6 p. m."];
  return (
    <Fig h={336}>
      <Mark x={14} y={14} ok={false} r={10} />
      <T x={32} y={19} size={13.5} bold>
        Cada uno puso lo que recordaba
      </T>
      {pieces.map(([Icon, n], i) => (
        <g key={n}>
          <Box x={4 + i * 90} y={30} w={82} h={70} fill={K.alertSoft} />
          <Icon x={34 + i * 90} y={37} width={22} height={22} color={K.alert} />
          <T x={45 + i * 90} y={74} size={12} bold anchor="middle">
            {n}
          </T>
          <T x={45 + i * 90} y={91} size={11.5} fill={K.alert} bold anchor="middle">
            {wrong[i]}
          </T>
        </g>
      ))}
      <Mark x={14} y={126} ok r={10} />
      <T x={32} y={131} size={13.5} bold>
        Todos copian de la misma ficha
      </T>
      <Box x={64} y={142} w={232} h={74} fill={K.goldSoft} stroke={K.gold} />
      <FileText x={76} y={152} width={22} height={22} color={K.gold} />
      <T x={106} y={167} size={13} bold>
        Ficha oficial, aprobada
      </T>
      <T x={106} y={186} size={12.5}>
        {["sábado 13 de marzo", "7:00 p. m., en el templo"]}
      </T>
      {[45, 135, 225, 315].map((x) => (
        <Arrow
          key={x}
          points={[
            [x < 180 ? Math.max(x, 90) : Math.min(x, 270), 219],
            [x, 240],
          ]}
          color={K.teal}
        />
      ))}
      {pieces.map(([Icon, n], i) => (
        <g key={n}>
          <Box x={4 + i * 90} y={244} w={82} h={70} fill={K.blueSoft} />
          <Icon x={34 + i * 90} y={251} width={22} height={22} color={K.teal} />
          <T x={45 + i * 90} y={288} size={12} bold anchor="middle">
            {n}
          </T>
          <T x={45 + i * 90} y={305} size={11.5} fill={K.tealText} bold anchor="middle">
            sáb. 13, 7
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function CaminoInvitado() {
  const rows = [
    [Smartphone, "Redes", "Laura ve un video y le llama la atención", "#066a9b"],
    [Printer, "Impreso", "encuentra el volante en la tienda", "#7a5aa6"],
    [Handshake, "Cara a cara", "su vecina le dice: «ven conmigo»", "#0e7a75"],
    [MessageCircle, "WhatsApp", "recibe la hora y la dirección", "#066a9b"],
    [Church, "El culto", "llega, y alguien la estaba esperando", "#b8452f"],
    [Newspaper, "Boletín", "la iglesia cuenta lo que Dios hizo", "#8a5f00"],
  ] as const;
  return (
    <Fig h={344}>
      <path d="M28,28 V300" stroke={K.line} strokeWidth={4} />
      {rows.map(([Icon, a, b, c], i) => {
        const y = 4 + i * 53;
        const key = i === 2;
        return (
          <g key={a}>
            <circle cx={28} cy={y + 23} r={20} fill={c} />
            <Icon x={17} y={y + 12} width={22} height={22} color="#fff" />
            <Box
              x={60}
              y={y}
              w={296}
              h={46}
              rx={10}
              fill={key ? K.goldSoft : K.soft}
              stroke={key ? K.gold : undefined}
            />
            <T x={72} y={y + 19} size={13.5} bold>
              {a}
            </T>
            <T x={72} y={y + 36} size={12.5} fill={K.muted}>
              {b}
            </T>
          </g>
        );
      })}
      <T x={180} y={338} size={12.5} bold fill={K.blueText} anchor="middle">
        Los medios la acercaron. La trajo su vecina.
      </T>
    </Fig>
  );
}

export function PiezaMadre() {
  const scene = (s: number) => (
    <g transform={`scale(${s})`}>
      <rect width={160} height={90} fill="#f0d6b0" />
      <Bust x={64} y={44} s={1.05} shirt="#0e7a75" />
      <Bust x={104} y={48} s={0.92} shirt="#c4622d" />
    </g>
  );
  return (
    <Fig h={308}>
      <Photo x={92} y={4} w={176} h={99} id="pm-a">
        {scene(1.1)}
        <rect x={8} y={86} width={160} height={5} rx={2.5} fill="#fff" opacity={0.6} />
        <rect x={8} y={86} width={52} height={5} rx={2.5} fill="#b8452f" />
      </Photo>
      <T x={180} y={124} size={14} bold anchor="middle">
        Video principal, 2 minutos
      </T>
      <Arrow
        points={[
          [120, 132],
          [60, 152],
        ]}
      />
      <Arrow
        points={[
          [180, 132],
          [180, 152],
        ]}
      />
      <Arrow
        points={[
          [240, 132],
          [300, 152],
        ]}
      />
      <Photo x={34} y={158} w={52} h={92} id="pm-b">
        <g transform="translate(-34 0)">{scene(1.03)}</g>
        <rect x={6} y={72} width={40} height={12} rx={2} fill={NAVY} />
        <T x={26} y={81} size={8} bold fill="#fff" anchor="middle">
          0:30
        </T>
      </Photo>
      <Photo x={146} y={158} w={68} h={92} id="pm-c">
        <rect width={68} height={92} fill={NAVY} />
        <g transform="translate(-14 0)">{scene(0.62)}</g>
        <rect y={54} width={68} height={38} fill={NAVY} />
        <T x={34} y={70} size={10} bold fill={GOLD} anchor="middle">
          {["Hay lugar", "para ti"]}
        </T>
      </Photo>
      <Box x={256} y={176} w={92} h={56} fill="#cfeee6" />
      <AudioLines x={266} y={192} width={24} height={24} color="#0e7a75" />
      <path d="M296,204 H338" stroke="#0e7a75" strokeWidth={3} strokeDasharray="3 4" />
      <T x={60} y={270} size={13} bold anchor="middle">
        Corte vertical
      </T>
      <T x={60} y={287} size={12} fill={K.muted} anchor="middle">
        para historias
      </T>
      <T x={180} y={270} size={13} bold anchor="middle">
        Un fotograma
      </T>
      <T x={180} y={287} size={12} fill={K.muted} anchor="middle">
        para el afiche
      </T>
      <T x={302} y={270} size={13} bold anchor="middle">
        El audio
      </T>
      <T x={302} y={287} size={12} fill={K.muted} anchor="middle">
        para WhatsApp
      </T>
      <Clapperboard x={64} y={10} width={20} height={20} color={K.muted} />
    </Fig>
  );
}

export function PalabrasAfuera() {
  const rows: [string[], string[]][] = [
    [
      ["«Culto de D34,", "organiza DECOM»"],
      ["«Reunión de las iglesias", "de esta zona»"],
    ],
    [["«Trae un inconverso»"], ["«Trae a un amigo»"]],
    [["«Escuela dominical»"], ["«Clases de Biblia para", "niños, los domingos»"]],
    [
      ["«Tus problemas se", "acaban esa noche»"],
      ["«Queremos escucharte", "y orar contigo»"],
    ],
  ];
  return (
    <Fig h={322}>
      <Box x={4} y={4} w={160} h={34} />
      <T x={84} y={26} size={13} bold anchor="middle">
        Como hablamos
      </T>
      <Box x={196} y={4} w={160} h={34} fill={K.blue} />
      <T x={276} y={26} size={13} bold fill="#fff" anchor="middle">
        Como invitamos
      </T>
      {rows.map(([a, b], i) => {
        const y = 48 + i * 61;
        const bad = i === 3;
        return (
          <g key={i}>
            <Box x={4} y={y} w={160} h={53} fill={bad ? K.alertSoft : K.soft} />
            <T
              x={84}
              y={y + (a.length > 1 ? 23 : 31)}
              size={12.5}
              fill={bad ? K.fg : K.muted}
              anchor="middle"
            >
              {a}
            </T>
            <Arrow
              points={[
                [168, y + 27],
                [190, y + 27],
              ]}
              color={bad ? K.alert : K.blue}
            />
            <Box x={196} y={y} w={160} h={53} fill={K.blueSoft} />
            <T x={276} y={y + (b.length > 1 ? 23 : 31)} size={12.5} bold anchor="middle">
              {b}
            </T>
          </g>
        );
      })}
      <T x={180} y={312} size={12.5} bold fill={K.blueText} anchor="middle">
        La roja es una promesa que la Iglesia no hace.
      </T>
    </Fig>
  );
}

export function MostrarServicio() {
  return (
    <Fig h={292}>
      <Photo x={4} y={4} w={172} h={118} id="ms-a">
        <rect width={172} height={118} fill="#b7a48d" />
        <Bust x={52} y={48} s={1.15} shirt="#56697f" hair="#7b7b7b" />
        <Bust x={122} y={44} s={1.15} shirt="#0b4f86" />
        <rect x={68} y={82} width={40} height={30} rx={3} fill="#c4622d" />
        <T x={88} y={101} size={7.5} bold fill="#fff" anchor="middle">
          MERCADO
        </T>
      </Photo>
      <Photo x={184} y={4} w={172} h={118} id="ms-b">
        <rect width={172} height={118} fill="#d9c4a5" />
        <rect y={78} width={172} height={40} fill="#9a7552" />
        {[30, 70, 110].map((x, i) => (
          <g key={x}>
            <rect
              x={x}
              y={54}
              width={34}
              height={36}
              rx={3}
              fill={["#c4622d", "#0e7a75", "#b08a2e"][i]}
            />
            <path d={`M${x + 17},54 V90`} stroke="#fff" strokeWidth={2.5} opacity={0.6} />
          </g>
        ))}
        <path d="M-4,42 q28,-4 44,14 q4,7 -4,9 l-40,-3 Z" fill="#bd8159" />
        <path d="M176,30 q-34,2 -46,20 q-3,8 5,9 l41,-6 Z" fill="#8a5a3a" />
      </Photo>
      <Mark x={90} y={144} ok={false} />
      <Mark x={270} y={144} ok />
      <T x={90} y={172} size={13.5} bold anchor="middle">
        El rostro de quien recibe
      </T>
      <T x={90} y={190} size={12.5} fill={K.muted} anchor="middle">
        exhibe su necesidad
      </T>
      <T x={270} y={172} size={13.5} bold anchor="middle">
        Las manos que preparan
      </T>
      <T x={270} y={190} size={12.5} fill={K.muted} anchor="middle">
        cuenta lo mismo, con respeto
      </T>
      <Box x={4} y={206} w={352} h={80} fill={K.blueSoft} />
      <T x={180} y={229} size={13} bold anchor="middle">
        Pregúntate antes de publicar
      </T>
      <T x={180} y={249} size={12.5} anchor="middle">
        {["¿Te gustaría que subieran esa foto si fueras tú", "o si fuera tu mamá?"]}
      </T>
    </Fig>
  );
}

export function AntesPublicar() {
  return (
    <Fig h={322}>
      <Box x={90} y={4} w={180} h={44} fill={K.blue} />
      <T x={180} y={31} size={14} bold fill="#fff" anchor="middle">
        El equipo la prepara
      </T>
      <Arrow
        points={[
          [130, 50],
          [90, 72],
        ]}
      />
      <Arrow
        points={[
          [230, 50],
          [270, 72],
        ]}
      />
      {(
        [
          [4, Church, "Es de la congregación", ["la aprueba", "el pastor"]],
          [184, Building2, "Es del distrito", ["la aprueba la", "instancia distrital"]],
        ] as const
      ).map(([x, Icon, a, b]) => (
        <g key={x}>
          <Box x={x} y={76} w={172} h={98} fill={K.goldSoft} stroke={K.gold} />
          <Icon x={x + 74} y={85} width={24} height={24} color={K.gold} />
          <T x={x + 86} y={127} size={12.5} fill={K.muted} anchor="middle">
            {a}
          </T>
          <T x={x + 86} y={146} size={13.5} bold anchor="middle">
            {[...b]}
          </T>
        </g>
      ))}
      <Arrow
        points={[
          [90, 177],
          [130, 200],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [270, 177],
          [230, 200],
        ]}
        color={K.teal}
      />
      <Box x={90} y={204} w={180} h={44} fill="#0e7a75" />
      <T x={180} y={231} size={14} bold fill="#fff" anchor="middle">
        Se publica tal cual
      </T>
      <T x={180} y={274} size={12.5} bold fill={K.blueText} anchor="middle">
        ¿Cambiaste algo después de la aprobación?
      </T>
      <T x={180} y={293} size={12.5} fill={K.muted} anchor="middle">
        {["Vuelve a pasar por el mismo camino,", "aunque sea solo una palabra o una foto."]}
      </T>
    </Fig>
  );
}

export function CuatroIndicadores() {
  const rows: [string, string, string, string, number][] = [
    ["Producción", "12", "piezas publicadas a tiempo", "#56697f", 352],
    ["Alcance", "2.400", "personas la vieron", "#066a9b", 312],
    ["Interacción", "180", "respondieron o compartieron", "#7a5aa6", 272],
    ["Resultado", "31", "visitantes nuevos", "#0e7a75", 232],
  ];
  return (
    <Fig h={318}>
      {rows.map(([a, b, c, col, w], i) => {
        const x = (360 - w) / 2;
        const y = 4 + i * 64;
        return (
          <g key={a}>
            <rect x={x} y={y} width={w} height={56} rx={12} fill={col} />
            <T x={180} y={y + 23} size={16} bold fill="#fff" anchor="middle">
              {`${a}: ${b}`}
            </T>
            <T x={180} y={y + 42} size={12.5} fill="#fff" anchor="middle">
              {c}
            </T>
          </g>
        );
      })}
      <T x={180} y={278} size={12.5} bold fill={K.blueText} anchor="middle">
        Los tres primeros explican. El último responde.
      </T>
      <T x={180} y={297} size={12.5} fill={K.muted} anchor="middle">
        {["El objetivo era 40: se logró una buena parte.", "Cifras de ejemplo."]}
      </T>
    </Fig>
  );
}

export function ComoSeEntero() {
  const groups: [string, number, string, string][] = [
    ["Alguien los invitó", 19, "#0e7a75", "más de la mitad"],
    ["Vieron el afiche o el volante", 9, "#066a9b", "casi un tercio"],
    ["Por las redes", 3, "#b8452f", "uno de cada diez"],
  ];
  const flat = groups.flatMap(([, k, c]) => Array.from({ length: k }, () => c));
  return (
    <Fig h={322}>
      <T x={180} y={18} size={14} bold anchor="middle">
        A los 31 visitantes: «¿Cómo se enteró?»
      </T>
      {flat.map((c, i) => (
        <Dot key={i} x={24 + (i % 11) * 31.2} y={50 + Math.floor(i / 11) * 38} c={c} r={11} />
      ))}
      {groups.map(([n, k, c, f], i) => (
        <g key={n}>
          <Box x={4} y={162 + i * 38} w={352} h={32} rx={9} />
          <rect x={4} y={162 + i * 38} width={40} height={32} rx={9} fill={c} />
          <T x={24} y={183 + i * 38} size={14} bold fill="#fff" anchor="middle">
            {String(k)}
          </T>
          <T x={56} y={183 + i * 38} size={13} bold>
            {n}
          </T>
          <T x={348} y={183 + i * 38} size={12} fill={K.muted} anchor="end">
            {f}
          </T>
        </g>
      ))}
      <T x={180} y={296} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "La próxima vez: más material para que los",
          "miembros inviten, no solo más publicaciones.",
        ]}
      </T>
    </Fig>
  );
}

export function InformePagina() {
  const rows: [string, string[]][] = [
    ["Objetivo", ["40 visitantes nuevos en tres noches"]],
    ["Resultado", ["31 visitantes; 12 volvieron el domingo"]],
    ["Funcionó", ["la invitación de persona a persona"]],
    ["No funcionó", ["el video salió dos días tarde"]],
    ["Recomendación", ["volantes listos un mes antes"]],
  ];
  return (
    <Fig h={330}>
      <rect
        x={24}
        y={4}
        width={312}
        height={262}
        rx={8}
        fill="#fff"
        stroke="#b9c8d5"
        strokeWidth={1.5}
      />
      <rect x={24} y={4} width={312} height={36} rx={8} fill={NAVY} />
      <T x={38} y={27} size={13.5} bold fill="#fff">
        Informe · «Hay lugar para ti»
      </T>
      {rows.map(([a, b], i) => (
        <g key={a}>
          <Badge x={24} y={62 + i * 37} n={i + 1} />
          <T x={44} y={59 + i * 37} size={12} bold fill="#066a9b">
            {a}
          </T>
          <T x={44} y={75 + i * 37} size={12.5} fill="#102d4d">
            {b}
          </T>
          <path d={`M44,${84 + i * 37} H322`} stroke="#dbe3ea" />
        </g>
      ))}
      <T x={44} y={248} size={12} fill="#56697f">
        Damos gracias a Dios por cada vida.
      </T>
      <T x={180} y={290} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Una página que alguien sí va a leer.", "Guárdala: la próxima campaña empieza ahí."]}
      </T>
    </Fig>
  );
}
