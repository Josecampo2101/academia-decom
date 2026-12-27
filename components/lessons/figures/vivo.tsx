import {
  Bell,
  Cable,
  Camera,
  Cpu,
  Globe,
  HardDrive,
  Headphones,
  KeyRound,
  Layers,
  ListChecks,
  MessageCircle,
  MicOff,
  MonitorOff,
  Radio,
  RefreshCw,
  Settings2,
  Smartphone,
  Snowflake,
  Timer,
  TriangleAlert,
  Unplug,
} from "lucide-react";
import type { ReactNode } from "react";
import { Bust } from "./camara";
import { Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const HALL = "#c9d6e2";
const n1 = (n: number) => Math.round(n * 10) / 10;

export function TresVerbos() {
  const rows = [
    [Radio, "Transmitir", "pasa ahora y se ve ahora", "#b8452f", 0],
    [HardDrive, "Grabar", "pasa ahora y se guarda", "#066a9b", 1],
    [RefreshCw, "Retransmitir", "ya pasó y se vuelve a mostrar", "#7a5aa6", 2],
  ] as const;
  return (
    <Fig h={322}>
      {rows.map(([Icon, n, t, c, k], i) => {
        const y = 4 + i * 88;
        return (
          <g key={n}>
            <Box x={4} y={y} w={352} h={80} />
            <rect x={4} y={y} width={50} height={80} rx={12} fill={c} />
            <Icon x={17} y={y + 28} width={24} height={24} color="#fff" />
            <T x={66} y={y + 22} size={14} bold>
              {n}
            </T>
            <T x={346} y={y + 22} size={12.5} fill={K.muted} anchor="end">
              {t}
            </T>
            <path d={`M70,${y + 52} H344`} stroke={K.line} strokeWidth={4} strokeLinecap="round" />
            {k === 0 ? (
              <>
                <circle cx={150} cy={y + 52} r={8} fill={c} />
                <circle cx={174} cy={y + 52} r={8} fill="none" stroke={c} strokeWidth={3} />
                <T x={186} y={y + 72} size={11.5} fill={K.muted}>
                  se ve segundos después
                </T>
              </>
            ) : k === 1 ? (
              <>
                <circle cx={150} cy={y + 52} r={8} fill={c} />
                <rect x={162} y={y + 45} width={110} height={14} rx={4} fill={c} />
                <T x={186} y={y + 72} size={11.5} fill={K.muted}>
                  queda en tu computador
                </T>
              </>
            ) : (
              <>
                <rect x={76} y={y + 45} width={70} height={14} rx={4} fill={K.muted} />
                <path
                  d={`M150,${y + 45} Q212,${y + 28} 262,${y + 44}`}
                  stroke={c}
                  strokeWidth={2.5}
                  strokeDasharray="5 4"
                  fill="none"
                />
                <circle cx={270} cy={y + 52} r={8} fill="none" stroke={c} strokeWidth={3} />
                <T x={76} y={y + 74} size={11.5} fill={K.muted}>
                  el domingo
                </T>
                <T x={270} y={y + 74} size={11.5} fill={K.muted} anchor="middle">
                  el miércoles
                </T>
              </>
            )}
          </g>
        );
      })}
      <T x={180} y={288} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Haz las dos primeras a la vez: si se cae la red,", "te queda la grabación."]}
      </T>
    </Fig>
  );
}

export function CaminoSenal() {
  const rows = [
    [Camera, "Captura", "cámaras, micrófonos, letras", "en el templo", "#0b3970"],
    [Layers, "Procesamiento", "OBS arma la escena", "computador", "#066a9b"],
    [Cpu, "Codificación", "se comprime para que quepa", "computador", "#0e7a75"],
    [Cable, "Envío", "sube por el cable de red", "tu internet", "#b8452f"],
    [Globe, "Distribución", "la plataforma la reparte", "la plataforma", "#7a5aa6"],
  ] as const;
  return (
    <Fig h={342}>
      {rows.map(([Icon, n, t, w, c], i) => {
        const y = 4 + i * 62;
        return (
          <g key={n}>
            <Box x={4} y={y} w={352} h={48} />
            <circle cx={30} cy={y + 24} r={18} fill={c} />
            <Icon x={20} y={y + 14} width={20} height={20} color="#fff" />
            <T x={60} y={y + 21} size={14} bold>
              {n}
            </T>
            <T x={60} y={y + 38} size={12.5} fill={K.muted}>
              {t}
            </T>
            <T x={346} y={y + 21} size={12} bold fill={K.blueText} anchor="end">
              {w}
            </T>
            {i < 4 ? (
              <Arrow
                points={[
                  [30, y + 49],
                  [30, y + 60],
                ]}
                color={K.muted}
              />
            ) : null}
          </g>
        );
      })}
      <T x={180} y={326} size={12.5} bold fill={K.blueText} anchor="middle">
        ¿Se dañó algo? Busca en cuál de los cinco.
      </T>
    </Fig>
  );
}

export function ClaveTransmision() {
  const col = (x: number, ok: boolean) => (
    <g key={x}>
      <Box x={x} y={80} w={172} h={176} fill={ok ? K.blueSoft : K.alertSoft} />
      <rect x={x + 16} y={92} width={140} height={86} rx={6} fill="#22303f" />
      <T x={x + 26} y={110} size={11} bold fill="#cfe3f3">
        Clave de transmisión
      </T>
      <rect x={x + 26} y={118} width={120} height={22} rx={4} fill="#0f1a26" />
      <T x={x + 34} y={134} size={12} fill="#fff">
        {ok ? "● ● ● ● ● ● ● ●" : "a7k2-9xqf-4mt8"}
      </T>
      <T x={x + 26} y={163} size={11} fill={ok ? "#7fe0b5" : "#ffb4a4"}>
        {ok ? "oculta" : "a la vista de todos"}
      </T>
      <Mark x={x + 86} y={196} ok={ok} />
      <T x={x + 86} y={226} size={12.5} bold anchor="middle">
        {ok ? ["Solo la maneja", "el responsable"] : ["En una captura", "por WhatsApp"]}
      </T>
    </g>
  );
  return (
    <Fig h={312}>
      <circle cx={60} cy={36} r={28} fill={K.goldSoft} stroke={K.gold} strokeWidth={1.5} />
      <KeyRound x={45} y={21} width={30} height={30} color={K.gold} />
      <Arrow
        points={[
          [96, 36],
          [126, 36],
        ]}
        color={K.gold}
      />
      <Box x={134} y={8} w={222} h={56} />
      <T x={245} y={31} size={13} bold anchor="middle">
        {["Quien la tiene transmite", "en el canal de la iglesia"]}
      </T>
      {col(4, false)}
      {col(184, true)}
      <T x={180} y={278} size={12.5} anchor="middle" bold fill={K.blueText}>
        {["¿Se vio por error? Genera otra en la plataforma:", "la anterior deja de servir."]}
      </T>
    </Fig>
  );
}

export function SubidaInternet() {
  const lane = (y: number, up: number, use: number, title: string, note: string, ok: boolean) => {
    const unit = 44;
    return (
      <g key={title}>
        <Mark x={16} y={y + 12} ok={ok} r={10} />
        <T x={34} y={y + 17} size={13.5} bold>
          {title}
        </T>
        <rect
          x={4}
          y={y + 30}
          width={up * unit}
          height={50}
          rx={8}
          fill={K.soft}
          stroke={K.muted}
          strokeWidth={2}
        />
        {Array.from({ length: use }, (_, i) => (
          <rect
            key={i}
            x={8 + i * unit}
            y={y + 36}
            width={unit - 6}
            height={38}
            rx={5}
            fill={i < up ? (ok ? "#0e7a75" : "#8a5f00") : "#b8452f"}
          />
        ))}
        {Array.from({ length: Math.max(0, up - use) }, (_, i) => (
          <T
            key={i}
            x={8 + (use + i) * unit + 19}
            y={y + 59}
            size={11}
            fill={K.muted}
            anchor="middle"
          >
            libre
          </T>
        ))}
        <T x={4} y={y + 98} size={12.5} fill={K.muted}>
          {note}
        </T>
      </g>
    );
  };
  return (
    <Fig h={318}>
      {lane(4, 5, 6, "Subida de 5, video de 6", "No cabe: se congela.", false)}
      {lane(
        120,
        6,
        3,
        "Subida de 6, video de 3",
        "Cabe, y sobra la mitad por si la red baja.",
        true,
      )}
      <Box x={4} y={236} w={352} h={78} fill={K.blueSoft} />
      <T x={180} y={258} size={13} bold anchor="middle">
        Mide la subida y divídela en dos
      </T>
      <T x={180} y={277} size={12.5} anchor="middle">
        {["Cada bloque es 1 Mbps. Mide en el templo,", "con cable y a la hora del culto."]}
      </T>
    </Fig>
  );
}

function Mini({
  x,
  y,
  id,
  children,
  w = 112,
  h = 63,
}: {
  x: number;
  y: number;
  id: string;
  children: ReactNode;
  w?: number;
  h?: number;
}) {
  return (
    <Photo x={x} y={y} w={w} h={h} id={id}>
      {children}
    </Photo>
  );
}

function Lower({ y = 46, w = 74, t }: { y?: number; w?: number; t: string }) {
  return (
    <>
      <rect x={0} y={y} width={w} height={12} fill={NAVY} />
      <T x={5} y={y + 9} size={8} bold fill="#fff">
        {t}
      </T>
    </>
  );
}

function Hall({ people = true }: { people?: boolean }) {
  return (
    <>
      <rect width={112} height={63} fill={HALL} />
      <rect y={34} width={112} height={29} fill="#9a7552" />
      <rect x={40} y={26} width={32} height={9} fill="#6b4f3a" />
      <circle cx={56} cy={18} r={4} fill="#bd8159" />
      <path d="M49,29 q1,-8 7,-8 t7,8 Z" fill="#0b4f86" />
      {people
        ? Array.from({ length: 14 }, (_, i) => (
            <circle
              key={i}
              cx={10 + (i % 7) * 15.4}
              cy={46 + Math.floor(i / 7) * 11}
              r={4.6}
              fill={["#33231c", "#4a372c", "#22303f"][i % 3]}
            />
          ))
        : null}
    </>
  );
}

export function GuionServicio() {
  const cells: [string, string, ReactNode][] = [
    [
      "Previa",
      "cuenta regresiva",
      <g key="1">
        <rect width={112} height={63} fill={NAVY} />
        <T x={56} y={40} size={24} bold fill="#fff" anchor="middle">
          5:00
        </T>
      </g>,
    ],
    [
      "Bienvenida",
      "cámara 1 y nombre",
      <g key="2">
        <rect width={112} height={63} fill={HALL} />
        <Bust x={62} y={26} s={0.72} />
        <Lower t="Marta Díaz" />
      </g>,
    ],
    [
      "Alabanza",
      "general y letras",
      <g key="3">
        <Hall />
        <rect x={0} y={44} width={112} height={19} fill="#0f1a26" opacity={0.85} />
        <T x={56} y={57} size={9} bold fill="#fff" anchor="middle">
          letra de la canción
        </T>
      </g>,
    ],
    [
      "Lectura",
      "cita bíblica",
      <g key="4">
        <rect width={112} height={63} fill="#0e7a75" />
        <T x={56} y={28} size={14} bold fill="#fff" anchor="middle">
          Salmo 100
        </T>
        {[0, 1].map((i) => (
          <rect
            key={i}
            x={20}
            y={37 + i * 8}
            width={72 - i * 14}
            height={3.5}
            rx={1.7}
            fill="#bfe5e0"
          />
        ))}
      </g>,
    ],
    [
      "Predicación",
      "cámara 1 y nombre",
      <g key="5">
        <rect width={112} height={63} fill={HALL} />
        <Bust x={50} y={24} s={0.72} shirt="#22303f" />
        <path d="M36,46 h28 l-3,17 h-22 Z" fill="#6b4f3a" />
        <Lower t="Pr. Juan Pérez" w={82} />
      </g>,
    ],
    [
      "Cierre",
      "invitación y redes",
      <g key="6">
        <rect width={112} height={63} fill={NAVY} />
        <T x={56} y={28} size={11} bold fill="#fff" anchor="middle">
          {["Te esperamos", "el jueves"]}
        </T>
      </g>,
    ],
  ];
  return (
    <Fig h={268}>
      {cells.map(([n, t, art], i) => {
        const x = 4 + (i % 3) * 120;
        const y = 4 + Math.floor(i / 3) * 116;
        return (
          <g key={n}>
            <Mini x={x} y={y} id={`gs-${i}`}>
              {art}
            </Mini>
            <T x={x + 56} y={y + 81} size={13} bold anchor="middle">
              {`${i + 1}. ${n}`}
            </T>
            <T x={x + 56} y={y + 97} size={11.5} fill={K.muted} anchor="middle">
              {t}
            </T>
          </g>
        );
      })}
      <T x={180} y={256} size={12.5} bold fill={K.blueText} anchor="middle">
        Cada momento tiene su escena lista antes de empezar.
      </T>
    </Fig>
  );
}

export function MomentoOracion() {
  return (
    <Fig h={322}>
      <T x={4} y={16} size={13} bold>
        Comienza la oración. ¿Qué sale al aire?
      </T>
      <Mini x={4} y={28} w={172} h={97} id="mo-a">
        <rect width={172} height={97} fill="#7b6a5c" />
        <g transform="translate(86 52)">
          <Bust x={0} y={0} s={1.9} shirt="#7a5aa6" />
          <path
            d="M-14,4 q5,4 10,0 M4,4 q5,4 10,0"
            stroke="#33231c"
            strokeWidth={2.2}
            fill="none"
          />
          <path d="M-10,9 q-3,8 0,9 q4,-1 0,-9" fill="#8fd0ea" />
        </g>
      </Mini>
      <Mini x={184} y={28} w={172} h={97} id="mo-b">
        <g transform="scale(1.536)">
          <Hall />
        </g>
      </Mini>
      <Mark x={90} y={146} ok={false} />
      <Mark x={270} y={146} ok />
      <T x={90} y={174} size={13.5} bold anchor="middle">
        El rostro de quien llora
      </T>
      <T x={90} y={192} size={12.5} fill={K.muted} anchor="middle">
        es un momento íntimo
      </T>
      <T x={270} y={174} size={13.5} bold anchor="middle">
        El plano general
      </T>
      <T x={270} y={192} size={12.5} fill={K.muted} anchor="middle">
        acompaña sin invadir
      </T>
      <Box x={4} y={208} w={352} h={110} />
      <T x={18} y={230} size={12} bold fill={K.muted}>
        LO QUE DICE EL REALIZADOR, EN VOZ BAJA
      </T>
      {[
        "«Cámara 2, prepárate, plano general.»",
        "«Fundido suave… en aire cámara 2.»",
        "«Quiten el rótulo.»",
      ].map((t, i) => (
        <g key={t}>
          <Badge x={28} y={250 + i * 25} n={i + 1} />
          <T x={48} y={254.5 + i * 25} size={13}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function PerfilColeccion() {
  const col = (
    x: number,
    Icon: typeof Settings2,
    name: string,
    q: string,
    items: string[],
    ex: string,
    c: string,
  ) => (
    <g key={name}>
      <Box x={x} y={4} w={172} h={232} />
      <path
        d={`M${x},16 a12,12 0 0 1 12,-12 H${x + 160} a12,12 0 0 1 12,12 V52 H${x} Z`}
        fill={c}
      />
      <Icon x={x + 12} y={16} width={24} height={24} color="#fff" />
      <T x={x + 44} y={26} size={14} bold fill="#fff">
        {name}
      </T>
      <T x={x + 44} y={43} size={12} fill="#fff">
        {q}
      </T>
      {items.map((t, i) => (
        <g key={t}>
          <rect
            x={x + 12}
            y={64 + i * 32}
            width={148}
            height={26}
            rx={6}
            fill={K.card}
            stroke={K.line}
          />
          <T x={x + 22} y={81.5 + i * 32} size={12.5}>
            {t}
          </T>
        </g>
      ))}
      <T x={x + 86} y={212} size={12} fill={K.muted} anchor="middle">
        por ejemplo:
      </T>
      <T x={x + 86} y={228} size={12.5} bold anchor="middle">
        {ex}
      </T>
    </g>
  );
  return (
    <Fig h={290}>
      {col(
        4,
        Settings2,
        "Perfil",
        "cómo sale",
        ["1280 × 720", "30 fps", "2.500 kbps", "plataforma"],
        "Culto YouTube 720p",
        "#066a9b",
      )}
      {col(
        184,
        Layers,
        "Colección",
        "qué se ve",
        ["Previa", "Bienvenida", "Alabanza", "Predicación"],
        "Culto dominical",
        "#0e7a75",
      )}
      <T x={180} y={260} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "Expórtalos y guárdalos en la nube: si se daña",
          "el computador, en otro quedas listo en minutos.",
        ]}
      </T>
    </Fig>
  );
}

export function AjustesSalida() {
  const rows: [string, string, string][] = [
    ["Lienzo (base)", "1920 × 1080", "donde armas la escena"],
    ["Salida", "1280 × 720", "lo que viaja por internet"],
    ["Cuadros", "30 fps", "lo usual"],
    ["Codificador", "por hardware", "descansa el procesador"],
    ["Control de tasa", "CBR", "siempre la misma cantidad"],
    ["Fotogramas clave", "2 s", "lo piden las plataformas"],
  ];
  return (
    <Fig h={362}>
      <rect
        x={4}
        y={4}
        width={128}
        height={72}
        rx={6}
        fill={K.blueSoft}
        stroke={K.blue}
        strokeWidth={2}
      />
      <T x={68} y={37} size={12.5} bold anchor="middle">
        1920 × 1080
      </T>
      <T x={68} y={54} size={12} fill={K.muted} anchor="middle">
        lienzo
      </T>
      <Arrow
        points={[
          [140, 40],
          [204, 40],
        ]}
      />
      <T x={171} y={30} size={11.5} fill={K.muted} anchor="middle">
        OBS reduce
      </T>
      <rect x={220} y={16} width={85} height={48} rx={5} fill="#0e7a75" />
      <T x={262.5} y={38} size={11} bold fill="#fff" anchor="middle">
        1280 × 720
      </T>
      <T x={262.5} y={53} size={11} fill="#fff" anchor="middle">
        salida
      </T>
      {rows.map(([a, b, c], i) => (
        <g key={a}>
          <Box x={4} y={90 + i * 40} w={352} h={34} rx={8} />
          <T x={14} y={111.5 + i * 40} size={12}>
            {a}
          </T>
          <T x={122} y={111.5 + i * 40} size={13} bold fill={K.blueText}>
            {b}
          </T>
          <T x={348} y={111.5 + i * 40} size={11.5} fill={K.muted} anchor="end">
            {c}
          </T>
        </g>
      ))}
      <T x={180} y={350} size={12.5} bold fill={K.blueText} anchor="middle">
        Ejemplo para un internet limitado.
      </T>
    </Fig>
  );
}

export function MedidorObs() {
  const meter = (y: number, v: number, title: string, note: string, ok: boolean) => (
    <g key={title}>
      <Mark x={16} y={y + 10} ok={ok} r={10} />
      <T x={34} y={y + 15} size={13.5} bold>
        {title}
      </T>
      <T x={356} y={y + 15} size={12.5} fill={K.muted} anchor="end">
        {note}
      </T>
      <rect x={4} y={y + 28} width={352} height={20} rx={4} fill="#0f1a26" />
      <rect x={4} y={y + 28} width={220} height={20} rx={4} fill="#1f5b3f" />
      <rect x={224} y={y + 28} width={82} height={20} fill="#6b5a17" />
      <rect x={306} y={y + 28} width={50} height={20} rx={4} fill="#6b2a20" />
      <rect x={4} y={y + 28} width={Math.min(v, 220)} height={20} rx={4} fill="#3ddc97" />
      {v > 220 ? (
        <rect x={224} y={y + 28} width={Math.min(v - 220, 82)} height={20} fill="#ffcf3f" />
      ) : null}
      {v > 302 ? <rect x={306} y={y + 28} width={v - 302} height={20} fill="#ff6b52" /> : null}
    </g>
  );
  return (
    <Fig h={304}>
      {meter(4, 100, "Muy bajo", "no se entiende", false)}
      {meter(68, 278, "Bien", "los picos en amarillo", true)}
      {meter(132, 346, "Muy alto", "la voz se rompe", false)}
      <T x={4} y={214} size={12.5} bold fill={K.muted}>
        FILTROS, EN ESTE ORDEN
      </T>
      {(
        [
          ["Puerta de ruido", "si hace falta"],
          ["Compresor", "empareja la voz"],
          ["Limitador", "tope en -1 dB"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <Box x={4 + i * 122} y={224} w={108} h={50} fill={K.blueSoft} />
          <T x={58 + i * 122} y={245} size={12} bold anchor="middle">
            {a}
          </T>
          <T x={58 + i * 122} y={262} size={11.5} fill={K.muted} anchor="middle">
            {b}
          </T>
          {i < 2 ? (
            <Arrow
              points={[
                [113 + i * 122, 249],
                [123 + i * 122, 249],
              ]}
            />
          ) : null}
        </g>
      ))}
      <T x={180} y={296} size={12.5} bold fill={K.blueText} anchor="middle">
        El medidor ayuda, pero escucha con audífonos.
      </T>
    </Fig>
  );
}

export function MezclaDoble() {
  const panel = (x: number, title: string, idea: string, vals: number[], c: string) => (
    <g key={title}>
      <Box x={x} y={4} w={172} h={214} />
      <T x={x + 86} y={26} size={14} bold anchor="middle">
        {title}
      </T>
      <T x={x + 86} y={43} size={12} fill={K.muted} anchor="middle">
        {idea}
      </T>
      {["Voz", "Coro", "Bajo", "Bat.", "Amb."].map((n, i) => {
        const cx = x + 20 + i * 33;
        const y = 178 - vals[i] * 112;
        return (
          <g key={n}>
            <rect x={cx - 3} y={58} width={6} height={128} rx={3} fill={K.line} />
            <rect x={cx - 3} y={y} width={6} height={186 - y} rx={3} fill={c} />
            <rect
              x={cx - 10}
              y={y - 7}
              width={20}
              height={14}
              rx={3}
              fill={vals[i] ? c : K.muted}
            />
            <T x={cx} y={206} size={10.5} bold anchor="middle">
              {n}
            </T>
          </g>
        );
      })}
    </g>
  );
  return (
    <Fig h={296}>
      {panel(4, "En el templo", "la batería ya se oye sola", [0.85, 0.62, 0.2, 0.08, 0], "#066a9b")}
      {panel(
        184,
        "En la transmisión",
        "solo llega la consola",
        [0.85, 0.62, 0.52, 0.48, 0.3],
        "#0e7a75",
      )}
      <Box x={4} y={230} w={352} h={62} fill={K.blueSoft} />
      <T x={180} y={252} size={12.5} anchor="middle">
        {["«Amb.» es el micrófono de ambiente:", "deja oír a la congregación cantando."]}
      </T>
    </Fig>
  );
}

export function DesfaseAudio() {
  const clap = (cx: number, y: number, c: string) =>
    [4, 7, 22, 13, 7, 4].map((a, i) => (
      <rect key={i} x={n1(cx - 9 + i * 5)} y={y - a} width={3.4} height={a * 2} rx={1.5} fill={c} />
    ));
  const noise = (y: number, c: string, skip: number) =>
    Array.from({ length: 56 }, (_, i) =>
      Math.abs(70 + i * 5 - skip) < 18 ? null : (
        <rect
          key={i}
          x={70 + i * 5}
          y={y - 1.5 - (i % 3)}
          width={3.2}
          height={3 + (i % 3) * 2}
          rx={1.5}
          fill={c}
          opacity={0.55}
        />
      ),
    );
  const video = (y: number, at: number) => (
    <>
      <rect x={64} y={y} width={292} height={44} rx={6} fill="#22303f" />
      {Array.from({ length: 6 }, (_, i) => {
        const x = 70 + i * 47.5;
        const hit = Math.abs(x + 20 - at) < 24;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y + 5}
              width={42}
              height={34}
              rx={3}
              fill={hit ? "#ffe2a3" : "#c9d6e2"}
            />
            <path
              d={
                hit
                  ? `M${x + 12},${y + 32} L${x + 21},${y + 13} L${x + 30},${y + 32}`
                  : `M${x + 8},${y + 32} L${x + 12},${y + 15} M${x + 34},${y + 32} L${x + 30},${y + 15}`
              }
              stroke="#8a5a3a"
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        );
      })}
    </>
  );
  return (
    <Fig h={330}>
      <Mark x={14} y={14} ok={false} r={10} />
      <T x={32} y={19} size={13.5} bold>
        Se oye la palmada antes de verla
      </T>
      <T x={4} y={56} size={12.5} bold>
        Video
      </T>
      {video(30, 232)}
      <T x={4} y={106} size={12.5} bold>
        Audio
      </T>
      <Box x={64} y={80} w={292} h={44} rx={6} />
      {noise(102, "#066a9b", 138)}
      {clap(138, 102, "#066a9b")}
      <path d="M138,128 V140 H232 V128" stroke={K.alert} strokeWidth={2.5} fill="none" />
      <T x={185} y={156} size={12.5} bold fill={K.alert} anchor="middle">
        200 ms de diferencia
      </T>
      <Mark x={14} y={180} ok r={10} />
      <T x={32} y={185} size={13.5} bold>
        Se retrasa el audio 200 ms
      </T>
      <T x={4} y={222} size={12.5} bold>
        Video
      </T>
      {video(196, 232)}
      <T x={4} y={272} size={12.5} bold>
        Audio
      </T>
      <Box x={64} y={246} w={292} h={44} rx={6} fill={K.blueSoft} />
      {noise(268, "#0e7a75", 232)}
      {clap(232, 268, "#0e7a75")}
      <path d="M232,192 V294" stroke={K.teal} strokeWidth={2} strokeDasharray="5 4" />
      <T x={180} y={318} size={12.5} fill={K.muted} anchor="middle">
        200 es un ejemplo: prueba hasta que coincidan.
      </T>
    </Fig>
  );
}

export function CuentaAtras() {
  const rows: [string, string, string][] = [
    ["45", "Red y computador", "cable, prueba de velocidad, reiniciar"],
    ["35", "OBS", "perfil y colección correctos"],
    ["30", "Cámaras y audio", "enfocadas y con buen nivel"],
    ["20", "Rótulos", "nombres y citas bien escritos"],
    ["15", "Prueba privada", "2 minutos, vista en un celular"],
    ["5", "Grabación local", "encendida; escena Previa al aire"],
    ["0", "Empieza el culto", "nadie toca la configuración"],
  ];
  return (
    <Fig h={352}>
      <path d="M36,24 V318" stroke={K.line} strokeWidth={4} />
      {rows.map(([m, a, b], i) => {
        const y = 4 + i * 49;
        const key = i === 4;
        const end = i === 6;
        return (
          <g key={m}>
            <circle cx={36} cy={y + 20} r={19} fill={end ? "#b8452f" : key ? K.gold : K.blue} />
            <T x={36} y={y + 25.5} size={15} bold fill={key ? K.onGold : "#fff"} anchor="middle">
              {m}
            </T>
            <Box
              x={68}
              y={y}
              w={288}
              h={42}
              rx={10}
              fill={key ? K.goldSoft : K.soft}
              stroke={key ? K.gold : undefined}
            />
            <T x={80} y={y + 18} size={13.5} bold>
              {a}
            </T>
            <T x={80} y={y + 34} size={12} fill={K.muted}>
              {b}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function Diagnostico() {
  const rows = [
    [Snowflake, "Se congela", "poca red", "baja el bitrate, mira el cable"],
    [Cpu, "Pierde cuadros", "computador cargado", "codifica por hardware, cierra"],
    [MicOff, "No hay audio", "fuente silenciada", "mira el mezclador y la interfaz"],
    [Timer, "Voz corrida", "la cámara se retrasa", "ajusta el desfase"],
    [MonitorOff, "Cámara en negro", "cable o fuente", "reconecta y reinicia la fuente"],
  ] as const;
  return (
    <Fig h={336}>
      {rows.map(([Icon, s, c, f], i) => {
        const y = 4 + i * 62;
        return (
          <g key={s}>
            <Box x={4} y={y} w={352} h={54} />
            <rect x={4} y={y} width={48} height={54} rx={12} fill="#b8452f" />
            <Icon x={16} y={y + 15} width={24} height={24} color="#fff" />
            <T x={64} y={y + 22} size={14} bold>
              {s}
            </T>
            <T x={346} y={y + 22} size={12.5} fill={K.alert} bold anchor="end">
              {c}
            </T>
            <T x={64} y={y + 42} size={12.5} fill={K.tealText} bold>
              {f}
            </T>
          </g>
        );
      })}
      <T x={180} y={328} size={12.5} bold fill={K.blueText} anchor="middle">
        Lo que ves, por qué pasa y qué haces.
      </T>
    </Fig>
  );
}

export function SeCayoInternet() {
  return (
    <Fig h={312}>
      <Unplug x={166} y={2} width={28} height={28} color={K.alert} />
      <T x={180} y={48} size={13} bold fill={K.alert} anchor="middle">
        minuto 25
      </T>
      <path d="M180,54 V206" stroke={K.alert} strokeWidth={2.5} strokeDasharray="5 4" />
      <T x={4} y={72} size={13} bold>
        Lo que ve la gente
      </T>
      <rect x={4} y={82} width={174} height={44} rx={8} fill="#066a9b" />
      <T x={91} y={109} size={13} bold fill="#fff" anchor="middle">
        el culto en vivo
      </T>
      <rect x={182} y={82} width={78} height={44} rx={8} fill="#8a5f00" />
      <T x={221} y={101} size={11.5} bold fill="#fff" anchor="middle">
        {["Volvemos", "enseguida"]}
      </T>
      <rect x={264} y={82} width={92} height={44} rx={8} fill="#066a9b" />
      <T x={310} y={101} size={11.5} bold fill="#fff" anchor="middle">
        {["vuelve con", "datos móviles"]}
      </T>
      <T x={4} y={152} size={13} bold>
        Lo que se guarda
      </T>
      <rect x={4} y={162} width={352} height={44} rx={8} fill="#0e7a75" />
      <T x={92} y={189} size={13} bold fill="#fff" anchor="middle">
        grabación local
      </T>
      <T x={268} y={189} size={13} bold fill="#fff" anchor="middle">
        completa, sin cortes
      </T>
      {(
        [
          [Layers, "Escena", "de espera"],
          [MessageCircle, "Avisar", "por las redes"],
          [HardDrive, "Publicar", "la grabación"],
        ] as const
      ).map(([Icon, a, b], i) => (
        <g key={a}>
          <Box x={4 + i * 121} y={224} w={110} h={56} />
          <Icon x={13 + i * 121} y={241} width={22} height={22} color={K.blue} />
          <T x={42 + i * 121} y={248} size={12.5} bold>
            {a}
          </T>
          <T x={42 + i * 121} y={265} size={11} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={302} size={12.5} bold fill={K.blueText} anchor="middle">
        Nadie apaga la grabación, pase lo que pase.
      </T>
    </Fig>
  );
}

export function QuinceSimulacion() {
  const parts: [string, number, string][] = [
    ["Bienvenida", 2, "#0b3970"],
    ["Canción", 4, "#7a5aa6"],
    ["Lectura", 2, "#0e7a75"],
    ["Reflexión", 5, "#066a9b"],
    ["Cierre", 2, "#8a5f00"],
  ];
  const U = 352 / 15;
  return (
    <Fig h={302}>
      <T x={4} y={18} size={13} bold>
        Un culto de 15 minutos, en privado
      </T>
      {parts.map(([n, m, c], i) => {
        const s = parts.slice(0, i).reduce((a, p) => a + p[1], 0);
        return (
          <g key={n}>
            <rect x={n1(4 + s * U)} y={30} width={n1(m * U - 2)} height={46} rx={5} fill={c} />
            <T x={n1(4 + (s + m / 2) * U)} y={58} size={13} bold fill="#fff" anchor="middle">
              {`${m}’`}
            </T>
          </g>
        );
      })}
      <path d={`M${n1(4 + 9.5 * U)},26 V92`} stroke={K.alert} strokeWidth={3} />
      <TriangleAlert x={n1(4 + 9.5 * U - 11)} y={94} width={22} height={22} color={K.alert} />
      <T x={n1(4 + 9.5 * U + 18)} y={110} size={12.5} bold fill={K.alert}>
        falla sorpresa
      </T>
      {parts.map(([n, , c], i) => (
        <g key={n}>
          <rect
            x={4 + (i % 3) * 122}
            y={130 + Math.floor(i / 3) * 24}
            width={14}
            height={14}
            rx={4}
            fill={c}
          />
          <T x={24 + (i % 3) * 122} y={141.5 + Math.floor(i / 3) * 24} size={12.5}>
            {n}
          </T>
        </g>
      ))}
      <Box x={4} y={182} w={352} h={114} />
      {(
        [
          [ListChecks, "Se usa la lista de comprobación, completa"],
          [HardDrive, "Se graba en el computador"],
          [Bell, "Nadie sabe cuándo llega la falla"],
        ] as const
      ).map(([Icon, t], i) => (
        <g key={t}>
          <Icon x={18} y={194 + i * 33} width={20} height={20} color={K.blue} />
          <T x={50} y={209 + i * 33} size={13}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function RespuestaFalla() {
  const rows = [
    [Headphones, "Lo notas", "ya no oyes nada en los audífonos", "0:00"],
    [Layers, "Cubres", "pones la escena de espera", "0:05"],
    [Cable, "Buscas", "el cable de la interfaz estaba suelto", "0:20"],
    [Smartphone, "Compruebas", "se oye bien; vuelves al aire", "0:40"],
  ] as const;
  return (
    <Fig h={322}>
      <Box x={60} y={4} w={240} h={34} fill={K.alertSoft} stroke={K.alert} />
      <T x={180} y={26} size={13} bold anchor="middle">
        Alguien desconectó el audio
      </T>
      {rows.map(([Icon, a, b, t], i) => {
        const y = 52 + i * 62;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={50} />
            <Badge x={24} y={y + 25} n={i + 1} />
            <Icon x={46} y={y + 14} width={22} height={22} color={K.blue} />
            <T x={80} y={y + 21} size={14} bold>
              {a}
            </T>
            <T x={80} y={y + 39} size={12.5} fill={K.muted}>
              {b}
            </T>
            <T x={346} y={y + 22} size={13} bold fill={K.blueText} anchor="end">
              {t}
            </T>
            {i < 3 ? (
              <Arrow
                points={[
                  [24, y + 51],
                  [24, y + 60],
                ]}
                color={K.muted}
              />
            ) : null}
          </g>
        );
      })}
      <T x={180} y={314} size={12.5} bold fill={K.blueText} anchor="middle">
        Primero cubres, después arreglas.
      </T>
    </Fig>
  );
}
