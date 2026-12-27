import {
  BatteryLow,
  Calendar,
  Church,
  Clock,
  Eye,
  FileText,
  Globe,
  Languages,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  MicOff,
  Pin,
  Smartphone,
  User,
  Users,
  Video,
  Volume2,
} from "lucide-react";
import { Arrow, Box, Face, Fig, K, Mark, Row, T } from "./kit";

export function QueFallo() {
  return (
    <Fig h={250}>
      <Box x={40} y={4} w={280} h={52} fill={K.blueSoft} stroke={K.blue} />
      <Megaphone x={56} y={18} width={24} height={24} color={K.blue} />
      <T x={92} y={27} size={14} bold>
        «El sábado nos vemos
      </T>
      <T x={92} y={45} size={14} bold>
        para la actividad»
      </T>
      <Arrow
        points={[
          [130, 58],
          [90, 92],
        ]}
      />
      <Arrow
        points={[
          [230, 58],
          [270, 92],
        ]}
      />
      {[
        { x: 4, hour: "8:00 a. m.", n: 10 },
        { x: 184, hour: "3:00 p. m.", n: 20 },
      ].map((g) => (
        <g key={g.hour}>
          <Box x={g.x} y={96} w={172} h={104} />
          <Clock x={g.x + 24} y={107} width={20} height={20} color={K.gold} />
          <T x={g.x + 52} y={123} size={16} bold>
            {g.hour}
          </T>
          {Array.from({ length: g.n }, (_, i) => (
            <circle
              key={i}
              cx={g.x + 23 + (i % 10) * 14}
              cy={145 + Math.floor(i / 10) * 14}
              r={5}
              fill={K.teal}
            />
          ))}
          <T x={g.x + 86} y={189} size={12.5} fill={K.muted} anchor="middle">
            {`llegan ${g.n} personas`}
          </T>
        </g>
      ))}
      <T x={180} y={224} size={13} bold anchor="middle">
        Faltaba decir qué actividad y a qué hora
      </T>
      <T x={180} y={242} size={12.5} fill={K.muted} anchor="middle">
        cada quien completó el mensaje a su manera
      </T>
    </Fig>
  );
}

export function SeisElementos() {
  return (
    <Fig h={286}>
      <rect
        x={4}
        y={4}
        width={352}
        height={278}
        rx={16}
        fill="none"
        stroke={K.gold}
        strokeWidth={2}
        strokeDasharray="7 6"
      />
      <T x={180} y={27} size={13} bold fill={K.gold} anchor="middle">
        CONTEXTO: anuncio del culto
      </T>
      <circle cx={54} cy={106} r={30} fill={K.blue} />
      <User x={39} y={91} width={30} height={30} color="#fff" />
      <T x={54} y={156} size={14} bold anchor="middle">
        Emisor
      </T>
      <T x={54} y={173} size={12} fill={K.muted} anchor="middle">
        el pastor
      </T>
      <circle cx={306} cy={106} r={30} fill={K.teal} />
      <Users x={291} y={91} width={30} height={30} color="#fff" />
      <T x={306} y={156} size={14} bold anchor="middle">
        Receptor
      </T>
      <T x={306} y={173} size={12} fill={K.muted} anchor="middle">
        la congregación
      </T>
      <Box x={97} y={50} w={166} h={44} fill={K.blueSoft} stroke={K.blue} />
      <T x={180} y={68} size={11.5} bold fill={K.blueText} anchor="middle">
        MENSAJE
      </T>
      <T x={180} y={85} size={12.5} anchor="middle">
        sábado: jornada de aseo
      </T>
      <Arrow
        points={[
          [90, 112],
          [268, 112],
        ]}
      />
      <Box x={32} y={198} w={142} h={68} />
      <Languages x={44} y={210} width={20} height={20} color={K.blue} />
      <T x={72} y={225} size={14} bold>
        Código
      </T>
      <T x={44} y={250} size={12.5} fill={K.muted}>
        español
      </T>
      <Box x={186} y={198} w={142} h={68} />
      <MessageCircle x={198} y={210} width={20} height={20} color={K.blue} />
      <T x={226} y={225} size={14} bold>
        Canal
      </T>
      <T x={198} y={250} size={12.5} fill={K.muted}>
        WhatsApp
      </T>
      <path d="M120,196 V124 M236,196 V124" stroke={K.line} strokeWidth={2} strokeDasharray="4 4" />
    </Fig>
  );
}

export function Ruido() {
  return (
    <Fig h={342}>
      <circle cx={40} cy={42} r={24} fill={K.blue} />
      <User x={28} y={30} width={24} height={24} color="#fff" />
      <circle cx={320} cy={42} r={24} fill={K.teal} />
      <Users x={308} y={30} width={24} height={24} color="#fff" />
      <Arrow
        points={[
          [70, 34],
          [288, 34],
        ]}
      />
      <T x={110} y={24} size={12.5} bold fill={K.blueText} anchor="middle">
        mensaje
      </T>
      <path
        d="M156,34 l8,-14 l8,28 l8,-28 l8,28 l8,-28 l8,14"
        fill={K.card}
        stroke={K.alert}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <T x={250} y={24} size={12.5} bold fill={K.alert} anchor="middle">
        ruido
      </T>
      <Arrow
        points={[
          [292, 58],
          [72, 58],
        ]}
        color={K.teal}
      />
      <T x={180} y={77} size={12.5} bold fill={K.tealText} anchor="middle">
        retroalimentación: «¿a qué hora?»
      </T>
      <Row y={94} icon={MicOff} title="Físico" text="un micrófono que falla" color={K.alert} />
      <Row
        y={156}
        icon={MessagesSquare}
        title="Semántico"
        text="«la actividad»: ¿cuál de todas?"
        color={K.alert}
      />
      <Row
        y={218}
        icon={BatteryLow}
        title="Psicológico"
        text="cansancio, prejuicios, preocupaciones"
        color={K.alert}
      />
      <Row
        y={280}
        icon={Smartphone}
        title="Técnico o de canal"
        text="un grupo con 200 mensajes sin leer"
        color={K.alert}
      />
    </Fig>
  );
}

function Chip({
  x,
  y,
  w,
  label,
  color = K.blue,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  color?: string;
}) {
  return (
    <>
      <Box x={x} y={y} w={w} h={30} rx={8} fill={K.card} stroke={color} />
      <T x={x + w / 2} y={y + 19.5} size={11.5} bold anchor="middle">
        {label}
      </T>
    </>
  );
}

export function TresModelos() {
  return (
    <Fig h={348}>
      <Box x={4} y={4} w={352} h={98} />
      <T x={18} y={26} size={14} bold fill={K.blueText}>
        Lineal: ¿se oyó?, ¿se vio?
      </T>
      <Chip x={14} y={40} w={66} label="Fuente" />
      <Arrow
        points={[
          [82, 55],
          [98, 55],
        ]}
      />
      <Chip x={100} y={40} w={152} label="Canal (con ruido)" color={K.alert} />
      <Arrow
        points={[
          [254, 55],
          [270, 55],
        ]}
      />
      <Chip x={272} y={40} w={74} label="Destino" />
      <T x={18} y={91} size={12} fill={K.muted}>
        va en una sola dirección
      </T>
      <Box x={4} y={112} w={352} h={98} />
      <T x={18} y={134} size={14} bold fill={K.blueText}>
        Lasswell: para planear
      </T>
      {["Quién", "Qué", "Canal", "A quién", "Efecto"].map((label, i) => (
        <g key={label}>
          <Chip x={14 + i * 67} y={148} w={60} label={label} color={K.gold} />
        </g>
      ))}
      <T x={18} y={199} size={12} fill={K.muted}>
        cinco preguntas antes de publicar
      </T>
      <Box x={4} y={220} w={352} h={124} />
      <T x={18} y={242} size={14} bold fill={K.blueText}>
        Circular: para conversar
      </T>
      <circle cx={84} cy={290} r={22} fill={K.blue} />
      <User x={73} y={279} width={22} height={22} color="#fff" />
      <circle cx={276} cy={290} r={22} fill={K.teal} />
      <User x={265} y={279} width={22} height={22} color="#fff" />
      <Arrow
        points={[
          [112, 280],
          [246, 280],
        ]}
      />
      <Arrow
        points={[
          [248, 300],
          [114, 300],
        ]}
        color={K.teal}
      />
      <T x={180} y={271} size={12} fill={K.muted} anchor="middle">
        habla
      </T>
      <T x={180} y={331} size={12} fill={K.muted} anchor="middle">
        responde, y cambian de papel
      </T>
    </Fig>
  );
}

export function LasswellAfiche() {
  const notes: [number, string, string, number][] = [
    [1, "¿Quién?", "La congregación", 30],
    [2, "¿Dice qué?", "Hay noche de jóvenes", 100],
    [3, "¿A quién?", "Jóvenes del barrio", 156],
    [4, "¿Por qué canal?", "Un afiche y redes", 306],
    [5, "¿Con qué efecto?", "Que se inscriban", 252],
  ];
  return (
    <Fig h={330}>
      <Box x={6} y={6} w={186} h={318} rx={10} fill="#0b3970" />
      <circle cx={99} cy={60} r={19} fill="#ffbd00" />
      <path d="M90,67 q9,-22 18,0 Z" fill="#0b3970" />
      <T x={99} y={104} size={21} bold fill="#fff" anchor="middle">
        {["Noche de", "jóvenes"]}
      </T>
      <T x={99} y={158} size={12.5} fill="#cfe3f3" anchor="middle">
        ¿Tienes entre 14 y 25?
      </T>
      <T x={99} y={193} size={13} bold fill="#fff" anchor="middle">
        {["Viernes 7:00 p. m.", "En el templo"]}
      </T>
      <rect x={36} y={234} width={126} height={32} rx={16} fill="#ffbd00" />
      <T x={99} y={255} size={13} bold fill="#0b3970" anchor="middle">
        Inscríbete hoy
      </T>
      <T x={99} y={29} size={11.5} fill="#cfe3f3" anchor="middle">
        IPUC · Tu congregación
      </T>
      {notes.map(([n, q, a, y]) => (
        <g key={n}>
          <circle cx={208} cy={y - 4} r={11} fill={K.teal} />
          <T x={208} y={y} size={12} bold fill="#fff" anchor="middle">
            {String(n)}
          </T>
          <T x={226} y={y - 4} size={13} bold>
            {q}
          </T>
          <T x={226} y={y + 12} size={12} fill={K.muted}>
            {a}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function NoVerbal() {
  return (
    <Fig h={226}>
      {(
        [
          [4, "aburrido", false, "El público cree", "que están aburridos"],
          [184, "feliz", true, "El público cree", "que están felices"],
        ] as const
      ).map(([x, mood, ok, a, b]) => (
        <g key={x}>
          <Box x={x} y={4} w={172} h={218} />
          <Box x={x + 14} y={18} w={144} h={34} fill={K.card} stroke={K.line} rx={17} />
          <T x={x + 86} y={40} size={12.5} bold anchor="middle">
            «¡Estamos felices!»
          </T>
          <path d={`M${x + 78},51 l8,10 l8,-10 Z`} fill={K.card} />
          <Face x={x + 86} y={104} r={36} mood={mood} />
          <Mark x={x + 86} y={160} ok={ok} />
          <T x={x + 86} y={191} size={12.5} anchor="middle">
            {[a, b]}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function DosPublicos() {
  return (
    <Fig h={330}>
      <Box x={30} y={4} w={300} h={48} fill={K.blueSoft} stroke={K.blue} />
      <T x={180} y={23} size={11.5} bold fill={K.blueText} anchor="middle">
        EL MISMO MENSAJE
      </T>
      <T x={180} y={41} size={13} bold anchor="middle">
        Consejería familiar gratuita, martes
      </T>
      <Arrow
        points={[
          [90, 54],
          [90, 78],
        ]}
      />
      <Arrow
        points={[
          [270, 54],
          [270, 78],
        ]}
      />
      <Box x={4} y={82} w={172} h={244} />
      <Smartphone x={18} y={94} width={20} height={20} color={K.blue} />
      <T x={44} y={109} size={13} bold>
        Parejas jóvenes
      </T>
      <Box x={18} y={126} w={144} h={112} fill={K.card} stroke={K.line} />
      <T x={30} y={148} size={13} bold>
        {["¿Discusiones", "en casa?"]}
      </T>
      <T x={30} y={186} size={12.5}>
        {["Los martes hay", "consejería gratis.", "Escríbenos."]}
      </T>
      <T x={90} y={264} size={12.5} fill={K.muted} anchor="middle">
        {["Corto, en redes,", "empieza con", "una pregunta"]}
      </T>
      <Box x={184} y={82} w={172} h={244} />
      <Volume2 x={198} y={94} width={20} height={20} color={K.teal} />
      <T x={224} y={109} size={13} bold>
        Adultos mayores
      </T>
      <Box x={198} y={126} w={144} h={112} fill={K.card} stroke={K.line} />
      <T x={210} y={147} size={12.5}>
        {[
          "«Los martes a las",
          "4 de la tarde, el",
          "pastor atiende a las",
          "familias. Es gratis",
          "y sin cita.»",
        ]}
      </T>
      <T x={270} y={264} size={12.5} fill={K.muted} anchor="middle">
        {["De viva voz en el", "culto, con pausa y", "todos los datos"]}
      </T>
    </Fig>
  );
}

export function ClaroCoherente() {
  const rows: [string, string, string[], string[]][] = [
    [
      "Claro",
      "se entiende a la primera",
      ["«Actividad el sábado»"],
      ["«Aseo del templo,", "sábado 8:00 a. m.»"],
    ],
    [
      "Coherente",
      "todo apunta a lo mismo",
      ["«Entrada libre.", "Valor: $10.000»"],
      ["«Entrada libre.", "Trae a un amigo»"],
    ],
    [
      "Pertinente",
      "sirve en ese momento",
      ["Contar una historia", "larga en un aviso", "urgente"],
      ["«Hoy no hay culto", "por la lluvia»"],
    ],
  ];
  return (
    <Fig h={350}>
      {rows.map(([name, idea, bad, good], i) => {
        const y = 4 + i * 116;
        return (
          <g key={name}>
            <T x={6} y={y + 16} size={15} bold fill={K.blueText}>
              {name}
            </T>
            <T x={96} y={y + 16} size={12.5} fill={K.muted}>
              {idea}
            </T>
            <Box x={4} y={y + 28} w={172} h={74} fill={K.alertSoft} />
            <Mark x={22} y={y + 48} ok={false} r={9} />
            <T x={38} y={y + 52} size={12.5}>
              {bad}
            </T>
            <Box x={184} y={y + 28} w={172} h={74} fill={K.blueSoft} />
            <Mark x={202} y={y + 48} ok r={9} />
            <T x={218} y={y + 52} size={12.5}>
              {good}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function FichaPublico() {
  const rows: [string, string][] = [
    ["¿Quiénes son?", "Jóvenes de 14 a 20 años"],
    ["¿Qué saben?", "Que hay culto los viernes"],
    ["¿Qué les interesa?", "Amigos, música, propósito"],
    ["¿Dónde se informan?", "Instagram y WhatsApp"],
    ["¿Cómo hablan?", "Corto, directo, con imagen"],
    ["¿Qué queremos?", "Que traigan a un amigo"],
  ];
  return (
    <Fig h={306}>
      <Box x={4} y={4} w={352} h={298} fill={K.card} stroke={K.line} />
      <path d="M4,16 a12,12 0 0 1 12,-12 h328 a12,12 0 0 1 12,12 v32 H4 Z" fill={K.blue} />
      <Users x={18} y={15} width={22} height={22} color="#fff" />
      <T x={50} y={31} size={14.5} bold fill="#fff">
        Ficha: jóvenes de la congregación
      </T>
      {rows.map(([q, a], i) => (
        <g key={q}>
          {i % 2 === 0 ? (
            <rect x={5} y={49 + i * 42} width={350} height={42} fill={K.soft} />
          ) : null}
          <T x={18} y={75 + i * 42} size={12.5} bold fill={K.blueText}>
            {q}
          </T>
          <T x={160} y={75 + i * 42} size={13}>
            {a}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function CuatroMedios() {
  const rows = [
    { icon: FileText, name: "Escrita", plus: "Queda: se puede releer", minus: "Pide atención" },
    { icon: Volume2, name: "Oral", plus: "Cercana, transmite emoción", minus: "Se olvida rápido" },
    { icon: Eye, name: "Visual", plus: "Atrae a primera vista", minus: "Pocos detalles" },
    {
      icon: Video,
      name: "Audiovisual",
      plus: "Une imagen, voz y música",
      minus: "Más tiempo y recursos",
    },
  ];
  return (
    <Fig h={306}>
      {rows.map(({ icon: Icon, name, plus, minus }, i) => {
        const y = 4 + i * 76;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={68} />
            <circle cx={50} cy={y + 25} r={18} fill={K.blue} />
            <Icon x={40} y={y + 15} width={20} height={20} color="#fff" />
            <T x={50} y={y + 60} size={13} bold anchor="middle">
              {name}
            </T>
            <Mark x={118} y={y + 20} ok r={9} />
            <T x={136} y={y + 25} size={13}>
              {plus}
            </T>
            <Mark x={118} y={y + 47} ok={false} r={9} />
            <T x={136} y={y + 52} size={13} fill={K.muted}>
              {minus}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function ElegirCanal() {
  const rows = [
    { icon: MessageCircle, q: "¿Es urgente, para hoy?", a: "WhatsApp" },
    { icon: Globe, q: "¿Es para gente de afuera?", a: "Redes públicas" },
    { icon: Church, q: "¿Es para quienes asisten?", a: "En el culto" },
    { icon: Pin, q: "¿Dura varias semanas?", a: "Cartelera" },
  ];
  return (
    <Fig h={262}>
      {rows.map(({ icon: Icon, q, a }, i) => {
        const y = 4 + i * 58;
        return (
          <g key={q}>
            <Box x={4} y={y} w={176} h={46} />
            <T x={14} y={y + 28} size={12.5} bold>
              {q}
            </T>
            <Arrow
              points={[
                [184, y + 23],
                [206, y + 23],
              ]}
            />
            <Box x={210} y={y} w={146} h={46} fill={K.blueSoft} stroke={K.blue} />
            <Icon x={219} y={y + 14} width={18} height={18} color={K.blue} />
            <T x={242} y={y + 28} size={12} bold>
              {a}
            </T>
          </g>
        );
      })}
      <T x={180} y={254} size={12.5} fill={K.muted} anchor="middle">
        ¿Más de un sí? Combina los canales.
      </T>
    </Fig>
  );
}

export function CombinarCanales() {
  const steps = [
    { icon: Globe, when: ["2 semanas", "antes"], what: "Redes", why: "que el barrio se entere" },
    { icon: Church, when: ["El domingo"], what: "Anuncio en el culto", why: "invitar de viva voz" },
    { icon: MessageCircle, when: ["Un día antes"], what: "WhatsApp", why: "recordar hora y lugar" },
    { icon: Calendar, when: ["Después"], what: "Preguntar", why: "¿cómo te enteraste?" },
  ];
  return (
    <Fig h={276}>
      <path d="M124,34 V242" stroke={K.line} strokeWidth={4} />
      {steps.map(({ icon: Icon, when, what, why }, i) => {
        const y = 34 + i * 69;
        return (
          <g key={what}>
            <T
              x={96}
              y={y + 4 - (when.length - 1) * 8}
              size={12.5}
              bold
              fill={K.blueText}
              anchor="end"
            >
              {when}
            </T>
            <circle cx={124} cy={y} r={20} fill={i === 3 ? K.teal : K.blue} />
            <Icon x={113} y={y - 11} width={22} height={22} color="#fff" />
            <T x={158} y={y - 2} size={14.5} bold>
              {what}
            </T>
            <T x={158} y={y + 16} size={12.5} fill={K.muted}>
              {why}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}
