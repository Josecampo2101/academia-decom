import {
  Archive,
  Bot,
  Brain,
  Camera,
  Cloud,
  File,
  FileText,
  Film,
  Folder,
  Globe,
  HardDrive,
  House,
  Image as Picture,
  KeyRound,
  Lightbulb,
  Lock,
  Monitor,
  Music,
  Package,
  Smartphone,
  SpellCheck,
  Users,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { Arrow, Box, Fig, K, Mark, Row, T } from "./kit";

export function Huella() {
  return (
    <Fig h={330}>
      <rect x={4} y={4} width={352} height={322} rx={16} fill="#dff0f8" />
      <path d="M4,122 H356 V310 a16,16 0 0 1 -16,16 H20 a16,16 0 0 1 -16,-16 Z" fill="#0b3970" />
      <path
        d="M180,22 L216,64 L246,122 H112 L142,74 Z"
        fill="#ffffff"
        stroke="#9cc4da"
        strokeWidth={1.5}
      />
      <path d="M112,122 H246 L296,186 L262,268 L186,308 L104,272 L66,190 Z" fill="#8fbfda" />
      <T x={16} y={32} size={14} bold fill="#0b3970">
        Activa
      </T>
      <T x={16} y={50} size={12.5} fill="#33485f">
        {["lo que tú", "publicas"]}
      </T>
      <T x={180} y={92} size={12.5} bold fill="#0b3970" anchor="middle">
        {["fotos", "comentarios"]}
      </T>
      <T x={16} y={148} size={14} bold fill="#ffffff">
        Pasiva
      </T>
      <T x={16} y={166} size={12.5} fill="#cfe3f3">
        {["sin que", "lo notes"]}
      </T>
      <T x={180} y={172} size={13.5} bold fill="#0b3970" anchor="middle">
        {[
          "lo que buscas",
          "dónde estás",
          "qué páginas visitas",
          "cuánto tiempo miras",
          "qué aparato usas",
        ]}
      </T>
    </Fig>
  );
}

export function EvaluarFuente() {
  const notes = [
    ["¿Quién publica?", "nadie conocido"],
    ["¿Es oficial?", "no se sabe"],
    ["¿Tiene fecha?", "no aparece"],
    ["¿Otros lo dicen?", "solo en cadenas"],
    ["¿Qué busca?", "que lo reenvíes ya"],
  ];
  return (
    <Fig h={330}>
      <Box x={34} y={4} w={292} h={110} fill={K.card} stroke={K.alert} />
      <T x={50} y={29} size={12} fill={K.muted}>
        Reenviado muchas veces
      </T>
      <T x={50} y={54} size={15.5} bold>
        {["¡URGENTE! Van a cerrar", "todas las iglesias"]}
      </T>
      <T x={50} y={99} size={13} bold fill={K.alert}>
        Compártelo antes de que lo borren
      </T>
      {notes.map(([q, a], i) => {
        const y = 126 + i * 36;
        return (
          <g key={q}>
            <Box x={4} y={y} w={352} h={30} rx={8} />
            <Mark x={24} y={y + 15} ok={false} r={9} />
            <T x={42} y={y + 20} size={13} bold>
              {q}
            </T>
            <T x={190} y={y + 20} size={13} fill={K.muted}>
              {a}
            </T>
          </g>
        );
      })}
      <T x={180} y={324} size={13} bold fill={K.blueText} anchor="middle">
        No se comparte
      </T>
    </Fig>
  );
}

export function RamAlmacenamiento() {
  return (
    <Fig h={262}>
      <Box x={4} y={4} w={172} h={254} />
      <T x={90} y={28} size={15} bold fill={K.blueText} anchor="middle">
        Memoria RAM
      </T>
      <T x={90} y={46} size={12.5} fill={K.muted} anchor="middle">
        como un escritorio
      </T>
      {[
        [30, 96, -8],
        [70, 88, 5],
        [108, 98, -4],
      ].map(([x, y, r]) => (
        <rect
          key={x}
          x={x}
          y={y}
          width={34}
          height={42}
          rx={4}
          fill="#fff"
          stroke="#9cb3c6"
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}
      <rect x={18} y={140} width={144} height={10} rx={3} fill="#a8794f" />
      <path d="M30,150 V186 M150,150 V186" stroke="#a8794f" strokeWidth={7} />
      <T x={90} y={214} size={12.5} anchor="middle">
        {["Más grande: más tareas", "abiertas a la vez"]}
      </T>
      <T x={90} y={250} size={12} fill={K.muted} anchor="middle">
        se vacía al apagar
      </T>
      <Box x={184} y={4} w={172} h={254} />
      <T x={270} y={28} size={15} bold fill={K.tealText} anchor="middle">
        Almacenamiento
      </T>
      <T x={270} y={46} size={12.5} fill={K.muted} anchor="middle">
        como un archivador
      </T>
      <rect x={226} y={66} width={88} height={122} rx={6} fill="#7c92a8" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={232} y={72 + i * 38} width={76} height={33} rx={4} fill="#b6c6d5" />
          <rect x={258} y={85 + i * 38} width={24} height={6} rx={3} fill="#53687d" />
        </g>
      ))}
      <T x={270} y={214} size={12.5} anchor="middle">
        {["Más grande: caben", "más fotos y videos"]}
      </T>
      <T x={270} y={250} size={12} fill={K.muted} anchor="middle">
        queda guardado
      </T>
    </Fig>
  );
}

export function Formatos() {
  const rows = [
    { icon: FileText, name: "Documento", a: ".docx", aw: "editar", b: ".pdf", bw: "enviar" },
    { icon: Picture, name: "Imagen", a: ".png", aw: "gráficos", b: ".jpg", bw: "fotos" },
    { icon: Music, name: "Audio", a: ".wav", aw: "editar", b: ".mp3", bw: "compartir" },
    { icon: Film, name: "Video", a: "", aw: "", b: ".mp4", bw: "publicar" },
    { icon: Archive, name: "Varios juntos", a: "", aw: "", b: ".zip", bw: "enviar" },
  ];
  const chip = (x: number, y: number, ext: string, use: string, color: string): ReactNode => (
    <>
      <Box x={x} y={y} w={94} h={44} rx={9} fill={color} />
      <T x={x + 47} y={y + 20} size={15} bold fill="#fff" anchor="middle">
        {ext}
      </T>
      <T x={x + 47} y={y + 36} size={12} fill="#fff" anchor="middle">
        {use}
      </T>
    </>
  );
  return (
    <Fig h={296}>
      {rows.map(({ icon: Icon, name, a, aw, b, bw }, i) => {
        const y = 4 + i * 58;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={52} />
            <Icon x={16} y={y + 16} width={20} height={20} color={K.blue} />
            <T x={44} y={y + 31} size={13.5} bold>
              {name}
            </T>
            {a ? chip(156, y + 4, a, aw, "var(--decom-blue)") : null}
            {chip(256, y + 4, b, bw, "#0e7a75")}
          </g>
        );
      })}
    </Fig>
  );
}

function MiniPhoto() {
  return (
    <>
      <rect width={128} height={96} fill="#a9d3e8" />
      <circle cx={102} cy={20} r={10} fill="#ffe08a" />
      <path d="M0,66 L34,34 L60,62 L88,36 L128,68 V96 H0 Z" fill="#6f9fb5" />
      <rect y={72} width={128} height={24} fill="#7fae7a" />
      <path d="M50,74 V54 L64,40 L78,54 V74 Z" fill="#fff" />
      <path d="M64,28 V42 M58,33 H70" stroke="#0b3970" strokeWidth={3} />
      <rect x={59} y={60} width={10} height={14} fill="#8a5a3a" />
    </>
  );
}

// La misma escena en cuadros grandes, como queda una imagen muy comprimida.
const PIXELS = ["aaaaaaya", "aaawaaya", "aamwwama", "ammwwmmm", "ggwbwggg", "gggggggg"];
const TONES: Record<string, string> = {
  a: "#a5cfe4",
  y: "#e4dfa0",
  w: "#e6eff2",
  m: "#79a6b8",
  g: "#84b080",
  b: "#a5866f",
};

export function Comprime() {
  return (
    <Fig h={296}>
      <T x={4} y={18} size={13} bold>
        Enviada como foto
      </T>
      <g transform="translate(4 28)">
        <svg width={128} height={96} viewBox="0 0 128 96">
          <MiniPhoto />
        </svg>
      </g>
      <Arrow
        points={[
          [140, 76],
          [218, 76],
        ]}
        color={K.alert}
      />
      <T x={178} y={64} size={12} bold fill={K.alert} anchor="middle">
        comprime
      </T>
      <g transform="translate(228 28)">
        {PIXELS.flatMap((row, r) =>
          [...row].map((c, i) => (
            <rect
              key={`${r}-${i}`}
              x={i * 16}
              y={r * 16}
              width={16.4}
              height={16.4}
              fill={TONES[c]}
            />
          )),
        )}
      </g>
      <Mark x={228} y={32} ok={false} />
      <path d="M4,144 H356" stroke={K.line} strokeWidth={1.5} />
      <T x={4} y={168} size={13} bold>
        Enviada como documento o por la nube
      </T>
      <g transform="translate(4 178)">
        <svg width={128} height={96} viewBox="0 0 128 96">
          <MiniPhoto />
        </svg>
      </g>
      <Arrow
        points={[
          [140, 226],
          [218, 226],
        ]}
        color={K.teal}
      />
      <T x={178} y={214} size={12} bold fill={K.tealText} anchor="middle">
        original
      </T>
      <g transform="translate(228 178)">
        <svg width={128} height={96} viewBox="0 0 128 96">
          <MiniPhoto />
        </svg>
      </g>
      <Mark x={228} y={182} ok />
      <T x={180} y={292} size={12} fill={K.muted} anchor="middle">
        La diferencia está exagerada para que se note.
      </T>
    </Fig>
  );
}

export function Carpetas() {
  const rows: [number, string, boolean][] = [
    [0, "01 Identidad", false],
    [0, "02 Eventos", true],
    [1, "2026-03-15 Retiro de jóvenes", true],
    [2, "Fotos originales", true],
    [2, "Fotos editadas", false],
    [2, "Piezas gráficas", false],
    [0, "03 Predicaciones y transmisiones", false],
    [0, "04 Redes sociales", false],
    [0, "05 Administración", false],
  ];
  return (
    <Fig h={312}>
      {rows.map(([level, name, open], i) => {
        const y = 4 + i * 34;
        const x = 8 + level * 32;
        return (
          <g key={name}>
            {open ? <Box x={x - 4} y={y} w={356 - x} h={30} rx={8} fill={K.blueSoft} /> : null}
            {level ? (
              <path
                d={`M${x - 18},${y - 8} V${y + 15} H${x}`}
                stroke={K.muted}
                strokeWidth={1.5}
                fill="none"
              />
            ) : null}
            <Folder
              x={x + 4}
              y={y + 5}
              width={20}
              height={20}
              color={K.gold}
              fill={open ? K.gold : "none"}
            />
            <T x={x + 32} y={y + 20} size={13.5} bold={open}>
              {name}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function NombreArchivo() {
  const parts: [string, string, string][] = [
    ["2026-03-15", "Fecha al revés", "año, mes, día: se ordenan solos"],
    ["retiro-jovenes", "Tema", "de qué evento es"],
    ["afiche", "Detalle", "qué pieza es"],
    ["v2", "Versión", "la segunda; no «final-final»"],
  ];
  const colors = [K.blue, "#0e7a75", "#0b3970", "#8a5f00"];
  return (
    <Fig h={318}>
      <File x={8} y={10} width={26} height={26} color={K.blue} />
      <T x={42} y={29} size={14.5} bold>
        2026-03-15_retiro-jovenes_afiche_v2.png
      </T>
      {parts.map(([value, name, idea], i) => {
        const y = 50 + i * 54;
        return (
          <g key={name}>
            <Box x={4} y={y} w={124} h={44} rx={9} fill={colors[i]} />
            <T x={66} y={y + 27} size={14} bold fill="#fff" anchor="middle">
              {value}
            </T>
            <T x={142} y={y + 18} size={14} bold>
              {name}
            </T>
            <T x={142} y={y + 36} size={12.5} fill={K.muted}>
              {idea}
            </T>
          </g>
        );
      })}
      <Mark x={18} y={286} ok={false} r={9} />
      <T x={36} y={291} size={13} fill={K.muted}>
        afiche final final AHORA SI (3).png
      </T>
      <T x={36} y={311} size={12} fill={K.muted}>
        ¿de qué evento?, ¿de cuándo?, ¿es la última?
      </T>
    </Fig>
  );
}

export function Respaldo321() {
  return (
    <Fig h={296}>
      {(
        [
          [4, Monitor, "Original", "en el computador"],
          [124, HardDrive, "Copia", "en un disco externo"],
          [244, Cloud, "Copia", "en la nube"],
        ] as const
      ).map(([x, Icon, name, where]) => (
        <g key={x}>
          <Box x={x} y={4} w={112} h={98} fill={K.blueSoft} stroke={K.blue} />
          <Icon x={x + 40} y={16} width={32} height={32} color={K.blue} />
          <T x={x + 56} y={69} size={14} bold anchor="middle">
            {name}
          </T>
          <T x={x + 56} y={87} size={11} fill={K.muted} anchor="middle">
            {where}
          </T>
        </g>
      ))}
      {(
        [
          ["3", "copias de lo importante", "si una se daña, quedan dos"],
          ["2", "tipos de almacenamiento", "disco y nube no fallan igual"],
          ["1", "fuera del templo", "por si hay un robo o una inundación"],
        ] as const
      ).map(([n, a, b], i) => (
        <g key={n}>
          <Box x={4} y={114 + i * 61} w={352} h={54} />
          <T x={34} y={152 + i * 61} size={32} bold fill={K.blueText} anchor="middle">
            {n}
          </T>
          <T x={66} y={137 + i * 61} size={14} bold>
            {a}
          </T>
          <T x={66} y={155 + i * 61} size={12.5} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function UnaVersion() {
  return (
    <Fig h={300}>
      <Box x={4} y={4} w={352} h={132} fill={K.alertSoft} />
      <Mark x={24} y={24} ok={false} />
      <T x={44} y={29} size={13.5} bold>
        Cada quien con su copia
      </T>
      {["guion_ana", "guion_luis", "guion_final2"].map((name, i) => (
        <g key={name}>
          <FileText x={48 + i * 116} y={46} width={32} height={32} color={K.muted} />
          <T x={64 + i * 116} y={96} size={12} anchor="middle">
            {name}
          </T>
        </g>
      ))}
      <T x={180} y={123} size={12.5} fill={K.muted} anchor="middle">
        ¿Cuál es el bueno? Nadie lo sabe.
      </T>
      <Box x={4} y={146} w={352} h={150} fill={K.blueSoft} />
      <Mark x={24} y={166} ok />
      <T x={44} y={171} size={13.5} bold>
        Un solo archivo en la nube
      </T>
      {[60, 180, 300].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={256} r={16} fill={K.teal} />
          <Users x={x - 9} y={247} width={18} height={18} color="#fff" />
          <T x={x} y={288} size={12} anchor="middle">
            {["Ana sugiere", "Luis comenta", "Marta aprueba"][i]}
          </T>
        </g>
      ))}
      <Arrow
        points={[
          [70, 240],
          [156, 218],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [180, 238],
          [180, 224],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [290, 240],
          [204, 218],
        ]}
        color={K.teal}
      />
      <FileText x={164} y={184} width={32} height={32} color={K.blue} />
    </Fig>
  );
}

export function UsoIA() {
  const yes = [
    [Lightbulb, "Proponer ideas"],
    [SpellCheck, "Corregir un texto"],
    [FileText, "Resumir sin datos personales"],
  ] as const;
  const no = [
    [Brain, "Crear doctrina o versículos"],
    [Users, "Inventar testimonios"],
    [KeyRound, "Recibir datos personales"],
    [Picture, "Hacer pasar algo falso por real"],
  ] as const;
  return (
    <Fig h={362}>
      <Mark x={18} y={18} ok />
      <T x={38} y={23} size={14} bold fill={K.tealText}>
        Sí puede ayudar a
      </T>
      {yes.map(([Icon, label], i) => (
        <g key={label}>
          <Box x={4} y={36 + i * 36} w={352} h={31} rx={8} />
          <Icon x={16} y={43 + i * 36} width={17} height={17} color={K.teal} />
          <T x={44} y={56 + i * 36} size={13.5}>
            {label}
          </T>
        </g>
      ))}
      <Mark x={18} y={166} ok={false} />
      <T x={38} y={171} size={14} bold fill={K.alert}>
        Nunca se usa para
      </T>
      {no.map(([Icon, label], i) => (
        <g key={label}>
          <Box x={4} y={184 + i * 36} w={352} h={31} rx={8} fill={K.alertSoft} />
          <Icon x={16} y={191 + i * 36} width={17} height={17} color={K.alert} />
          <T x={44} y={204 + i * 36} size={13.5}>
            {label}
          </T>
        </g>
      ))}
      <Bot x={36} y={335} width={20} height={20} color={K.blue} />
      <T x={64} y={350} size={13} bold>
        Todo lo que produce lo revisa una persona
      </T>
    </Fig>
  );
}

export function FraseContrasena() {
  const rows: [string, string, number, string, boolean][] = [
    ["iglesia123", "fácil de adivinar", 60, K.alert, false],
    ["Ig1es!a", "difícil de recordar y muy corta", 120, K.gold, false],
    ["mango-tren-lluvia-7-piano", "larga y fácil de recordar", 320, K.teal, true],
  ];
  return (
    <Fig h={264}>
      {rows.map(([pass, why, w, color, ok], i) => {
        const y = 4 + i * 78;
        return (
          <g key={pass}>
            <Box x={4} y={y} w={352} h={70} />
            <Mark x={24} y={y + 20} ok={ok} r={9} />
            <T x={42} y={y + 25} size={15.5} bold>
              {pass}
            </T>
            <T x={42} y={y + 43} size={12.5} fill={K.muted}>
              {why}
            </T>
            <rect x={20} y={y + 54} width={320} height={7} rx={3.5} fill={K.line} />
            <rect x={20} y={y + 54} width={w} height={7} rx={3.5} fill={color} />
          </g>
        );
      })}
      <T x={180} y={256} size={12.5} bold fill={K.blueText} anchor="middle">
        Son ejemplos: inventa la tuya, no copies esta.
      </T>
    </Fig>
  );
}

export function DosPasos() {
  return (
    <Fig h={286}>
      <T x={6} y={20} size={13.5} bold fill={K.tealText}>
        Tú
      </T>
      <Box x={4} y={30} w={96} h={70} fill={K.blueSoft} stroke={K.blue} />
      <KeyRound x={41} y={40} width={22} height={22} color={K.blue} />
      <T x={52} y={84} size={12.5} bold anchor="middle">
        Contraseña
      </T>
      <Arrow
        points={[
          [102, 65],
          [128, 65],
        ]}
        color={K.teal}
      />
      <Box x={132} y={30} w={96} h={70} fill={K.blueSoft} stroke={K.blue} />
      <Smartphone x={169} y={40} width={22} height={22} color={K.blue} />
      <T x={180} y={84} size={12.5} bold anchor="middle">
        Código
      </T>
      <Arrow
        points={[
          [230, 65],
          [256, 65],
        ]}
        color={K.teal}
      />
      <Box x={260} y={30} w={96} h={70} fill={K.teal} />
      <House x={297} y={40} width={22} height={22} color="#fff" />
      <T x={308} y={84} size={12.5} bold fill="#fff" anchor="middle">
        Entras
      </T>
      <path d="M4,120 H356" stroke={K.line} strokeWidth={1.5} />
      <T x={6} y={146} size={13.5} bold fill={K.alert}>
        Quien robó tu contraseña
      </T>
      <Box x={4} y={156} w={96} h={70} fill={K.alertSoft} stroke={K.alert} />
      <KeyRound x={41} y={166} width={22} height={22} color={K.alert} />
      <T x={52} y={210} size={12.5} bold anchor="middle">
        Contraseña
      </T>
      <Arrow
        points={[
          [102, 191],
          [128, 191],
        ]}
        color={K.alert}
      />
      <Box x={132} y={156} w={96} h={70} fill={K.soft} stroke={K.muted} />
      <Lock x={169} y={166} width={22} height={22} color={K.muted} />
      <T x={180} y={210} size={12.5} bold anchor="middle">
        ¿Código?
      </T>
      <Mark x={252} y={191} ok={false} r={14} />
      <T x={276} y={187} size={13} bold>
        {["No puede", "entrar"]}
      </T>
      <T x={180} y={252} size={12.5} fill={K.muted} anchor="middle">
        {["El código llega solo a tu celular.", "Por eso no se le dicta a nadie."]}
      </T>
    </Fig>
  );
}

export function Phishing() {
  const flags: [number, string, string][] = [
    [1, "Remitente desconocido", "no es la plataforma"],
    [2, "Urgencia", "te asusta para que no pienses"],
    [3, "Errores de ortografía", "«eliminda», «verifike»"],
    [4, "Enlace raro", "no es la dirección oficial"],
  ];
  const dot = (n: number, x: number, y: number) => (
    <>
      <circle cx={x} cy={y} r={10} fill={K.alert} />
      <T x={x} y={y + 4.5} size={12.5} bold fill="#fff" anchor="middle">
        {String(n)}
      </T>
    </>
  );
  return (
    <Fig h={364}>
      <Box x={4} y={4} w={352} h={144} fill={K.card} stroke={K.line} />
      {dot(1, 24, 26)}
      <T x={42} y={31} size={13.5} bold>
        Soporte-Paginas-Oficial99
      </T>
      <path d="M5,46 H355" stroke={K.line} />
      {dot(2, 24, 66)}
      <T x={42} y={71} size={13.5}>
        Tiene 24 horas o perderá su página.
      </T>
      {dot(3, 24, 94)}
      <T x={42} y={99} size={13.5}>
        Su página será eliminda. Verifike aquí:
      </T>
      {dot(4, 24, 124)}
      <T x={42} y={129} size={13.5} bold fill={K.blueText}>
        verificar-pagina.ejemplo
      </T>
      {flags.map(([n, name, idea], i) => (
        <g key={n}>
          {dot(n, 18, 174 + i * 38)}
          <T x={38} y={172 + i * 38} size={13.5} bold>
            {name}
          </T>
          <T x={38} y={188 + i * 38} size={12.5} fill={K.muted}>
            {idea}
          </T>
        </g>
      ))}
      <Box x={4} y={318} w={352} h={42} fill={K.blue} />
      <T x={180} y={336} size={12.5} bold fill="#fff" anchor="middle">
        {["Regla de oro: nadie de soporte te pide", "tu contraseña ni tu código."]}
      </T>
    </Fig>
  );
}

export function TresCambios() {
  return (
    <Fig h={190}>
      <Row y={4} icon={Zap} title="Velocidad" text="en segundos ya lo vieron cien personas" />
      <Row
        y={68}
        icon={Globe}
        title="Alcance"
        text="llega a quien no conoces, en otro país"
        color={K.teal}
      />
      <Row
        y={132}
        icon={Camera}
        title="Permanencia"
        text="lo borras, pero alguien hizo captura"
        color={K.gold}
      />
    </Fig>
  );
}

export function PaqueteNube() {
  return (
    <Fig h={214}>
      <Cloud
        x={144}
        y={2}
        width={72}
        height={72}
        color={K.blue}
        fill={K.blueSoft}
        strokeWidth={1.5}
      />
      <Package x={168} y={36} width={24} height={24} color={K.blue} />
      <T x={180} y={90} size={12.5} bold fill={K.blueText} anchor="middle">
        el archivo está en un servidor
      </T>
      {(
        [
          [4, Smartphone, "Celular"],
          [128, Monitor, "Computador"],
          [252, Users, "Otra persona"],
        ] as const
      ).map(([x, Icon, name]) => (
        <g key={name}>
          <Arrow
            points={[
              [x + 52, 100],
              [x + 52, 126],
            ]}
            color={K.teal}
          />
          <Box x={x} y={130} w={104} h={66} />
          <Icon x={x + 40} y={140} width={24} height={24} color={K.teal} />
          <T x={x + 52} y={184} size={12.5} bold anchor="middle">
            {name}
          </T>
        </g>
      ))}
      <T x={180} y={211} size={12} fill={K.muted} anchor="middle">
        todos abren el mismo archivo
      </T>
    </Fig>
  );
}
