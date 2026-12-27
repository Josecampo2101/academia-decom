import {
  Bookmark,
  Clock,
  Globe,
  HeartHandshake,
  House,
  Megaphone,
  MessageCircle,
  Phone,
  Share2,
  Smartphone,
  Store,
  Trash2,
  User,
  Users,
} from "lucide-react";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const n1 = (n: number) => Math.round(n * 10) / 10;
const TONES = ["#0b4f86", "#c4622d", "#3f7d58", "#7a5aa6", "#b08a2e"];

function Peg({ x, y, color, r = 9 }: { x: number; y: number; color: string; r?: number }) {
  return (
    <>
      <path
        d={`M${x - r * 1.25},${y + r * 2.2} q0,${-r * 1.7} ${r * 1.25},${-r * 1.7} t${r * 1.25},${r * 1.7} Z`}
        fill={color}
      />
      <circle cx={x} cy={y - r * 0.35} r={r * 0.78} fill={color} />
    </>
  );
}

export function CasaPropia() {
  const col = (x: number, own: boolean) => {
    const Icon = own ? House : Store;
    const items = own
      ? ["canal de WhatsApp", "página web", "copias guardadas"]
      : ["ellas ponen las reglas", "pueden cambiarlas", "pueden cerrar la cuenta"];
    return (
      <g key={x}>
        <Box
          x={x}
          y={4}
          w={172}
          h={196}
          fill={own ? K.blueSoft : K.goldSoft}
          stroke={own ? K.blue : K.gold}
        />
        <Icon
          x={x + 62}
          y={18}
          width={48}
          height={48}
          color={own ? K.blue : K.gold}
          strokeWidth={1.7}
        />
        <T x={x + 86} y={90} size={15} bold anchor="middle">
          {own ? "Tu casa" : "Local prestado"}
        </T>
        <T x={x + 86} y={108} size={12.5} fill={K.muted} anchor="middle">
          {own ? "canales propios" : "redes sociales"}
        </T>
        {items.map((t, i) => (
          <T key={t} x={x + 86} y={136 + i * 21} size={12.5} anchor="middle">
            {t}
          </T>
        ))}
      </g>
    );
  };
  return (
    <Fig h={262}>
      {col(4, false)}
      {col(184, true)}
      <Arrow
        points={[
          [90, 206],
          [90, 226],
          [270, 226],
          [270, 206],
        ]}
        color={K.teal}
      />
      <T x={180} y={252} size={13} bold fill={K.tealText} anchor="middle">
        Conoce gente en la plaza e invítala a tu casa
      </T>
    </Fig>
  );
}

export function Algoritmo() {
  const signals = [
    [Clock, "Se quedan viendo"],
    [MessageCircle, "Comentan"],
    [Share2, "Comparten"],
    [Bookmark, "Guardan"],
  ] as const;
  return (
    <Fig h={348}>
      <Badge x={18} y={20} n={1} />
      <T x={38} y={25} size={13.5} bold>
        La red la muestra a unos pocos
      </T>
      {Array.from({ length: 6 }, (_, i) => (
        <Peg key={i} x={120 + i * 24} y={52} color={K.muted} r={8} />
      ))}
      <Arrow
        points={[
          [180, 78],
          [180, 98],
        ]}
      />
      <Badge x={18} y={118} n={2} />
      <T x={38} y={123} size={13.5} bold>
        Mira qué hacen con ella
      </T>
      {signals.map(([Icon, t], i) => (
        <g key={t}>
          <Box x={4 + (i % 2) * 180} y={136 + Math.floor(i / 2) * 42} w={172} h={35} rx={9} />
          <Icon
            x={18 + (i % 2) * 180}
            y={144 + Math.floor(i / 2) * 42}
            width={18}
            height={18}
            color={K.blue}
          />
          <T x={46 + (i % 2) * 180} y={158 + Math.floor(i / 2) * 42} size={13}>
            {t}
          </T>
        </g>
      ))}
      <Arrow
        points={[
          [90, 218],
          [90, 240],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [270, 218],
          [270, 240],
        ]}
        color={K.alert}
      />
      <Box x={4} y={244} w={172} h={100} fill={K.blueSoft} />
      <Box x={184} y={244} w={172} h={100} fill={K.alertSoft} />
      {Array.from({ length: 24 }, (_, i) => (
        <Peg
          key={i}
          x={24 + (i % 12) * 12}
          y={262 + Math.floor(i / 12) * 18}
          color={K.teal}
          r={4.6}
        />
      ))}
      <Peg x={258} y={266} color={K.alert} r={6} />
      <Peg x={280} y={266} color={K.alert} r={6} />
      <T x={90} y={314} size={13} bold anchor="middle">
        {["Si les interesa,", "la ve mucha más gente"]}
      </T>
      <T x={270} y={314} size={13} bold anchor="middle">
        {["Si la pasan de largo,", "ahí se queda"]}
      </T>
    </Fig>
  );
}

export function AudienciaComunidad() {
  const ring = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    return [n1(270 + 52 * Math.cos(a)), n1(80 + 48 * Math.sin(a))] as const;
  });
  return (
    <Fig h={258}>
      <Box x={4} y={4} w={172} h={166} />
      <rect x={52} y={16} width={76} height={42} rx={6} fill={NAVY} />
      <Megaphone x={79} y={26} width={22} height={22} color="#fff" />
      {Array.from({ length: 12 }, (_, i) => (
        <Peg key={i} x={27 + (i % 6) * 25} y={88 + Math.floor(i / 6) * 38} color={K.muted} />
      ))}
      <Box x={184} y={4} w={172} h={166} fill={K.blueSoft} />
      {ring.map(([x, y], i) =>
        ring
          .slice(i + 1)
          .map(([x2, y2], j) =>
            (i + j) % 2 ? null : (
              <path
                key={`${i}-${j}`}
                d={`M${x},${y} L${x2},${y2}`}
                stroke={K.teal}
                strokeWidth={1.6}
                opacity={0.55}
              />
            ),
          ),
      )}
      {ring.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={15} fill={TONES[i % 5]} />
          <User x={x - 9} y={y - 9} width={18} height={18} color="#fff" />
        </g>
      ))}
      <T x={90} y={194} size={15} bold anchor="middle">
        Audiencia
      </T>
      <T x={90} y={213} size={12.5} fill={K.muted} anchor="middle">
        {["mira y sigue de largo;", "se cuenta en números"]}
      </T>
      <T x={270} y={194} size={15} bold anchor="middle">
        Comunidad
      </T>
      <T x={270} y={213} size={12.5} fill={K.muted} anchor="middle">
        {["se conoce y participa;", "tiene nombres"]}
      </T>
      <T x={180} y={252} size={12.5} bold fill={K.blueText} anchor="middle">
        La meta es la segunda.
      </T>
    </Fig>
  );
}

export function CualRed() {
  const rows: [string, string, string, string][] = [
    ["Facebook", "adultos", "eventos y transmisiones", "#2f6d9e"],
    ["Instagram", "jóvenes y adultos", "fotos, Reels, historias", "#a8386e"],
    ["YouTube", "quien busca", "prédicas y series", "#b8452f"],
    ["WhatsApp", "los de la iglesia", "avisos y recordatorios", "#0e7a75"],
    ["TikTok", "público joven", "solo con aprobación", "#22303f"],
    ["X", "opinión pública", "uso institucional limitado", "#56697f"],
  ];
  return (
    <Fig h={318}>
      <T x={120} y={16} size={11.5} bold fill={K.muted}>
        A QUIÉN LLEGA
      </T>
      <T x={232} y={16} size={11.5} bold fill={K.muted}>
        PARA QUÉ
      </T>
      {rows.map(([name, who, what, c], i) => {
        const y = 26 + i * 49;
        const w = what.split(" ");
        const cut = Math.ceil(w.length / 2);
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={42} rx={9} />
            <path
              d={`M4,${y + 9} a9,9 0 0 1 9,-9 H108 V${y + 42} H13 a9,9 0 0 1 -9,-9 Z`}
              fill={c}
            />
            <T x={56} y={y + 26} size={13.5} bold fill="#fff" anchor="middle">
              {name}
            </T>
            <T x={120} y={y + 26} size={12.5}>
              {who}
            </T>
            <T x={232} y={y + 18} size={12.5} fill={K.muted}>
              {[w.slice(0, cut).join(" "), w.slice(cut).join(" ")]}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function DosBien() {
  const phone = (x: number, y: number, w: number, h: number, good: boolean, label: string) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx={7} fill="#22303f" />
      <rect
        x={x + 4}
        y={y + 6}
        width={w - 8}
        height={h - 12}
        rx={3}
        fill={good ? "#dff0f8" : "#5b6b7b"}
      />
      {good ? (
        [0, 1, 2].map((r) => (
          <g key={r}>
            <rect
              x={x + 9}
              y={y + 12 + r * 31}
              width={w - 18}
              height={19}
              rx={2}
              fill={["#0b3970", "#009fda", "#0e7a75"][r]}
            />
            <rect
              x={x + 9}
              y={y + 34 + r * 31}
              width={(w - 18) * 0.7}
              height={3.5}
              rx={1.7}
              fill="#7c92a8"
            />
          </g>
        ))
      ) : (
        <T x={x + w / 2} y={y + h / 2 + 4} size={11} fill="#fff" anchor="middle">
          {label}
        </T>
      )}
    </g>
  );
  return (
    <Fig h={286}>
      <Box x={4} y={4} w={172} h={196} fill={K.alertSoft} />
      {["2019", "vacía", "2021", "1 post", "nada", "2020"].map((l, i) =>
        phone(14 + (i % 3) * 53, 18 + Math.floor(i / 3) * 90, 46, 78, false, l),
      )}
      <Box x={184} y={4} w={172} h={196} fill={K.blueSoft} />
      {phone(202, 36, 62, 116, true, "")}
      {phone(276, 36, 62, 116, true, "")}
      <Mark x={90} y={222} ok={false} />
      <Mark x={270} y={222} ok />
      <T x={90} y={250} size={13.5} bold anchor="middle">
        Seis abandonadas
      </T>
      <T x={90} y={268} size={12.5} fill={K.muted} anchor="middle">
        parece que ya no existen
      </T>
      <T x={270} y={250} size={13.5} bold anchor="middle">
        Dos bien atendidas
      </T>
      <T x={270} y={268} size={12.5} fill={K.muted} anchor="middle">
        alguien publica y responde
      </T>
    </Fig>
  );
}

const PILLARS: [string, string, string][] = [
  ["Edificación", "un versículo", "#066a9b"],
  ["Vida de la iglesia", "jornada de aseo", "#0e7a75"],
  ["Testimonio", "lo que Dios hizo", "#7a5aa6"],
  ["Invitación", "culto del domingo", "#b8452f"],
  ["Información", "cambio de horario", "#8a5f00"],
];

export function Pilares() {
  const weeks = [
    { name: "Solo anuncios", days: [3, 4, 3, 3, 4, 3, 3], ok: false },
    { name: "Mezcla sana", days: [0, 1, 4, 2, 0, 1, 3], ok: true },
  ];
  return (
    <Fig h={342}>
      {weeks.map((w, r) => (
        <g key={w.name}>
          <Mark x={14} y={16 + r * 78} ok={w.ok} r={9} />
          <T x={32} y={21 + r * 78} size={13} bold>
            {w.name}
          </T>
          {w.days.map((p, i) => (
            <g key={i}>
              <rect
                x={4 + i * 50.5}
                y={30 + r * 78}
                width={47}
                height={36}
                rx={6}
                fill={PILLARS[p][2]}
              />
              <T x={27.5 + i * 50.5} y={53 + r * 78} size={13} bold fill="#fff" anchor="middle">
                {["L", "M", "M", "J", "V", "S", "D"][i]}
              </T>
            </g>
          ))}
        </g>
      ))}
      {PILLARS.map(([name, ex, c], i) => (
        <g key={name}>
          <rect x={4} y={168 + i * 35} width={18} height={18} rx={5} fill={c} />
          <T x={32} y={182 + i * 35} size={13.5} bold>
            {name}
          </T>
          <T x={176} y={182 + i * 35} size={12.5} fill={K.muted}>
            {ex}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function CopyRedes() {
  const rows: [string, string[], string, string][] = [
    [
      "Instagram",
      ["¿Cansado de cargar solo?", "Este domingo hay un lugar para ti."],
      "gancho primero",
      "#a8386e",
    ],
    [
      "Facebook",
      ["Este domingo oraremos por las familias.", "Ven con la tuya. 9:00 a. m., en el templo."],
      "puede explicar más",
      "#2f6d9e",
    ],
    [
      "WhatsApp",
      ["Domingo 9:00 a. m. Culto familiar.", "Templo central. ¡Te esperamos!"],
      "corto, con datos",
      "#0e7a75",
    ],
    [
      "YouTube",
      ["Cómo orar por tu familia", "Predicación · Culto del domingo"],
      "lo que la gente busca",
      "#b8452f",
    ],
  ];
  return (
    <Fig h={344}>
      {rows.map(([name, text, why, c], i) => {
        const y = 4 + i * 86;
        return (
          <g key={name}>
            <rect x={4} y={y} width={96} height={24} rx={12} fill={c} />
            <T x={52} y={y + 16.5} size={12.5} bold fill="#fff" anchor="middle">
              {name}
            </T>
            <T x={110} y={y + 17} size={12.5} fill={K.muted}>
              {why}
            </T>
            <Box x={4} y={y + 29} w={352} h={48} rx={9} />
            <T x={16} y={y + 48} size={13} bold>
              {text[0]}
            </T>
            <T x={16} y={y + 67} size={13}>
              {text[1]}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function CalendarioEditorial() {
  const rows: [string, string, string, string, string][] = [
    ["Lun 9", "Instagram", "Versículo", "Ana", "Listo"],
    ["Mié 11", "Facebook", "Aseo del templo", "Luis", "Diseño"],
    ["Vie 13", "WhatsApp", "Recordar vigilia", "Ana", "Listo"],
    ["Dom 15", "YouTube", "Predicación", "Marta", "Pendiente"],
  ];
  const c: Record<string, string> = { Listo: "#0e7a75", Diseño: "#066a9b", Pendiente: "#8a5f00" };
  const X = [12, 68, 142, 244, 286];
  return (
    <Fig h={236}>
      <Box x={4} y={4} w={352} h={176} fill={K.card} stroke={K.line} />
      <path d="M4,16 a12,12 0 0 1 12,-12 H344 a12,12 0 0 1 12,12 V34 H4 Z" fill={NAVY} />
      {["Fecha", "Red", "Tema", "Quién", "Estado"].map((h, i) => (
        <T key={h} x={X[i]} y={24} size={12} bold fill="#fff">
          {h}
        </T>
      ))}
      {rows.map((r, i) => (
        <g key={r[0]}>
          {i % 2 ? <rect x={5} y={34 + i * 36} width={350} height={36} fill={K.soft} /> : null}
          {r.slice(0, 4).map((v, k) => (
            <T key={k} x={X[k]} y={57 + i * 36} size={12} bold={k === 0}>
              {v}
            </T>
          ))}
          <rect x={282} y={43 + i * 36} width={70} height={20} rx={10} fill={c[r[4]]} />
          <T x={317} y={57 + i * 36} size={11.5} bold fill="#fff" anchor="middle">
            {r[4]}
          </T>
        </g>
      ))}
      <Box x={4} y={190} w={352} h={42} fill={K.blueSoft} />
      <T x={180} y={208} size={12.5} anchor="middle">
        {["Con una semana de anticipación.", "Deja un día libre para lo imprevisto."]}
      </T>
    </Fig>
  );
}

function Bubble({
  x,
  y,
  w,
  text,
  mine,
  time,
}: {
  x: number;
  y: number;
  w: number;
  text: string[];
  mine?: boolean;
  time: string;
}) {
  const h = 20 + text.length * 16.5 + 12;
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill={mine ? "#cfeee6" : "#ffffff"}
        stroke="#b9c8d5"
      />
      <T x={x + 12} y={y + 21} size={12.5} fill="#102d4d">
        {text}
      </T>
      <T x={x + w - 10} y={y + h - 7} size={10.5} fill="#56697f" anchor="end">
        {time}
      </T>
    </>
  );
}

export function ResponderHoy() {
  return (
    <Fig h={352}>
      <rect x={4} y={4} width={352} height={112} rx={12} fill="#e4ebf1" />
      <Bubble
        x={16}
        y={16}
        w={210}
        text={["Hola, ¿a qué hora es el culto?"]}
        time="sáb. 4:10 p. m."
      />
      <T x={344} y={98} size={12.5} bold fill="#8f3422" anchor="end">
        (martes: nadie ha respondido)
      </T>
      <Mark x={16} y={134} ok={false} r={9} />
      <T x={34} y={139} size={13} bold>
        Quizás no vuelva a escribir
      </T>
      <rect x={4} y={156} width={352} height={162} rx={12} fill="#e4ebf1" />
      <Bubble
        x={16}
        y={166}
        w={210}
        text={["Hola, ¿a qué hora es el culto?"]}
        time="sáb. 4:10 p. m."
      />
      <Bubble
        x={92}
        y={222}
        w={254}
        mine
        text={[
          "¡Hola, Laura! Mañana a las 9:00 a. m.",
          "Estamos en la calle 10 # 5-20.",
          "Te esperamos en la puerta.",
        ]}
        time="sáb. 5:02 p. m."
      />
      <Mark x={16} y={336} ok r={9} />
      <T x={34} y={341} size={13} bold>
        El mismo día, con nombre y datos completos
      </T>
    </Fig>
  );
}

export function Moderar() {
  const rows = [
    {
      icon: MessageCircle,
      name: "Pregunta",
      ex: "«¿Dónde quedan?»",
      act: "Responder",
      c: "#0e7a75",
    },
    { icon: Users, name: "Crítica", ex: "«No me gustó cómo…»", act: "Con calma", c: "#066a9b" },
    { icon: Megaphone, name: "Ofensa", ex: "insultos", act: "Ocultar", c: "#8a5f00" },
    { icon: Trash2, name: "Spam", ex: "«Gana dinero ya»", act: "Eliminar", c: "#b8452f" },
  ];
  return (
    <Fig h={278}>
      {rows.map(({ icon: Icon, name, ex, act, c }, i) => {
        const y = 4 + i * 60;
        return (
          <g key={name}>
            <Box x={4} y={y} w={210} h={52} />
            <Icon x={16} y={y + 15} width={22} height={22} color={c} />
            <T x={50} y={y + 23} size={14} bold>
              {name}
            </T>
            <T x={50} y={y + 41} size={12.5} fill={K.muted}>
              {ex}
            </T>
            <Arrow
              points={[
                [218, y + 26],
                [244, y + 26],
              ]}
            />
            <rect x={248} y={y} width={108} height={52} rx={12} fill={c} />
            <T x={302} y={y + 31} size={14} bold fill="#fff" anchor="middle">
              {act}
            </T>
          </g>
        );
      })}
      <T x={180} y={266} size={12.5} bold fill={K.blueText} anchor="middle">
        Con las ofensas no se discute.
      </T>
    </Fig>
  );
}

export function AQuienPasa() {
  return (
    <Fig h={332}>
      <Box x={90} y={4} w={180} h={44} fill={K.blue} />
      <T x={180} y={31} size={14} bold fill="#fff" anchor="middle">
        Llega un mensaje
      </T>
      <Arrow
        points={[
          [140, 50],
          [62, 78],
        ]}
      />
      <Arrow
        points={[
          [180, 50],
          [180, 78],
        ]}
      />
      <Arrow
        points={[
          [220, 50],
          [298, 78],
        ]}
        color={K.alert}
      />
      {(
        [
          [4, MessageCircle, ["Horario,", "dirección"], ["Responde", "el equipo"], "#0e7a75"],
          [
            124,
            HeartHandshake,
            ["Oración,", "consejería"],
            ["El pastor o", "quien él diga"],
            "#066a9b",
          ],
          [244, Phone, ["Alguien", "en peligro"], ["En privado,", "ya mismo"], "#b8452f"],
        ] as const
      ).map(([x, Icon, what, who, c]) => (
        <g key={x}>
          <Box x={x} y={82} w={112} h={84} />
          <Icon x={x + 45} y={92} width={22} height={22} color={c} />
          <T x={x + 56} y={134} size={13} bold anchor="middle">
            {[...what]}
          </T>
          <Arrow
            points={[
              [x + 56, 170],
              [x + 56, 190],
            ]}
            color={c === "#b8452f" ? K.alert : K.blue}
          />
          <rect x={x} y={194} width={112} height={54} rx={12} fill={c} />
          <T x={x + 56} y={217} size={13} bold fill="#fff" anchor="middle">
            {[...who]}
          </T>
        </g>
      ))}
      <Box x={4} y={260} w={352} h={68} fill={K.alertSoft} stroke={K.alert} />
      <T x={180} y={281} size={13} bold anchor="middle">
        Si hay peligro inminente: línea 123
      </T>
      <T x={180} y={300} size={12.5} anchor="middle">
        {["Avisa al pastor enseguida.", "No dejes a la persona esperando."]}
      </T>
    </Fig>
  );
}

export function AlcanceImpresiones() {
  const people: [string, number][] = [
    ["Ana", 3],
    ["Luis", 1],
    ["Marta", 2],
  ];
  return (
    <Fig h={272}>
      {people.map(([name, n], i) => {
        const x = 4 + i * 119;
        return (
          <g key={name}>
            <Box x={x} y={4} w={114} h={146} />
            <circle cx={x + 57} cy={38} r={22} fill={TONES[i]} />
            <User x={x + 45} y={26} width={24} height={24} color="#fff" />
            <T x={x + 57} y={78} size={13.5} bold anchor="middle">
              {name}
            </T>
            {Array.from({ length: n }, (_, k) => (
              <Smartphone
                key={k}
                x={x + 57 - n * 13 + k * 26 + 2}
                y={90}
                width={22}
                height={22}
                color={K.blue}
              />
            ))}
            <T x={x + 57} y={136} size={12.5} fill={K.muted} anchor="middle">
              {`la vio ${n} ${n === 1 ? "vez" : "veces"}`}
            </T>
          </g>
        );
      })}
      <Box x={4} y={162} w={172} h={70} fill={K.blueSoft} />
      <T x={90} y={196} size={26} bold fill={K.blueText} anchor="middle">
        3
      </T>
      <T x={90} y={219} size={13} bold anchor="middle">
        Alcance: personas
      </T>
      <Box x={184} y={162} w={172} h={70} fill={K.blueSoft} />
      <T x={270} y={196} size={26} bold fill={K.blueText} anchor="middle">
        6
      </T>
      <T x={270} y={219} size={13} bold anchor="middle">
        Impresiones: veces
      </T>
      <T x={180} y={258} size={12.5} fill={K.muted} anchor="middle">
        Las impresiones nunca son menos que el alcance.
      </T>
    </Fig>
  );
}

export function TasaInteraccion() {
  return (
    <Fig h={302}>
      {Array.from({ length: 100 }, (_, i) => (
        <Peg
          key={i}
          x={18 + (i % 20) * 17}
          y={14 + Math.floor(i / 20) * 26}
          color={i < 5 ? "#e08a00" : "var(--border)"}
          r={6.4}
        />
      ))}
      <T x={180} y={164} size={13} bold anchor="middle">
        De cada 100 que la vieron, 5 hicieron algo
      </T>
      <Box x={4} y={180} w={352} h={76} />
      <T x={62} y={210} size={20} bold anchor="middle">
        45
      </T>
      <T x={62} y={234} size={11.5} fill={K.muted} anchor="middle">
        interacciones
      </T>
      <T x={112} y={212} size={20} bold fill={K.blueText} anchor="middle">
        ÷
      </T>
      <T x={164} y={210} size={20} bold anchor="middle">
        900
      </T>
      <T x={164} y={234} size={11.5} fill={K.muted} anchor="middle">
        alcance
      </T>
      <T x={236} y={211} size={17} bold fill={K.blueText} anchor="middle">
        × 100 =
      </T>
      <T x={312} y={213} size={26} bold fill={K.gold} anchor="middle">
        5 %
      </T>
      <T x={312} y={234} size={11.5} fill={K.muted} anchor="middle">
        tasa
      </T>
      <T x={180} y={278} size={12.5} fill={K.muted} anchor="middle">
        {["Reacciones, comentarios, compartidos", "y guardados: todo eso son interacciones."]}
      </T>
    </Fig>
  );
}

export function Retencion() {
  return (
    <Fig h={310}>
      <Box x={4} y={4} w={352} h={212} />
      <path d="M46,18 V180 H344" stroke={K.muted} strokeWidth={2} fill="none" />
      <path
        d="M46,24 C58,28 62,82 82,92 C130,108 180,112 216,118 C228,120 232,152 248,156 C280,162 310,164 340,166 V180 H46 Z"
        fill={K.blueSoft}
      />
      <path
        d="M46,24 C58,28 62,82 82,92 C130,108 180,112 216,118 C228,120 232,152 248,156 C280,162 310,164 340,166"
        stroke={K.blue}
        strokeWidth={4}
        fill="none"
      />
      {["100 %", "50 %", "0 %"].map((t, i) => (
        <T key={t} x={42} y={28 + i * 78} size={10.5} fill={K.muted} anchor="end">
          {t}
        </T>
      ))}
      {["0 s", "15 s", "30 s", "45 s", "60 s"].map((t, i) => (
        <T key={t} x={52 + i * 70} y={200} size={11} fill={K.muted} anchor="middle">
          {t}
        </T>
      ))}
      <Badge x={92} y={62} n={1} />
      <Badge x={252} y={124} n={2} />
      <Badge x={18} y={238} n={1} />
      <T x={40} y={236} size={13.5} bold>
        Se van en los primeros segundos
      </T>
      <T x={40} y={253} size={12.5} fill={K.muted}>
        falta un buen gancho al inicio
      </T>
      <Badge x={18} y={282} n={2} />
      <T x={40} y={280} size={13.5} bold>
        Otra caída a mitad del video
      </T>
      <T x={40} y={297} size={12.5} fill={K.muted}>
        mira qué pasa ahí: ¿se alargó?, ¿falló el audio?
      </T>
    </Fig>
  );
}

export function MedirObjetivo() {
  return (
    <Fig h={250}>
      {(
        [
          [4, Globe, "2.400", "vieron la invitación", 332],
          [66, MessageCircle, "130", "escribieron o comentaron", 260],
          [128, HeartHandshake, "18", "visitaron y dijeron que la vieron", 260],
        ] as const
      ).map(([y, Icon, n, t], i) => (
        <g key={n}>
          <Box x={4 + i * 20} y={y} w={352 - i * 40} h={52} fill={i === 2 ? "#0e7a75" : K.soft} />
          <Icon
            x={18 + i * 20}
            y={y + 15}
            width={22}
            height={22}
            color={i === 2 ? "#fff" : K.blue}
          />
          <T x={50 + i * 20} y={y + 33} size={18} bold fill={i === 2 ? "#fff" : K.fg}>
            {n}
          </T>
          <T
            x={i === 0 ? 116 : i === 1 ? 116 : 122}
            y={y + 32}
            size={i === 2 ? 12 : 13}
            fill={i === 2 ? "#fff" : K.muted}
          >
            {t}
          </T>
        </g>
      ))}
      <T x={180} y={206} size={13.5} bold fill={K.blueText} anchor="middle">
        El objetivo era que vinieran
      </T>
      <T x={180} y={225} size={12.5} fill={K.muted} anchor="middle">
        {["Por eso el número que importa es el último.", "Cifras de ejemplo."]}
      </T>
    </Fig>
  );
}
