import {
  Camera,
  Check,
  Cpu,
  Disc3,
  FileVideo,
  Gauge,
  HardDrive,
  Laptop,
  MemoryStick,
  Mic,
  Monitor,
  Projector,
  SlidersVertical,
  Speaker,
  Tag,
  Usb,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { Bust } from "./camara";
import { Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";

export function FichaInventario() {
  const rows: [string, string][] = [
    ["Equipo", "Cámara de video"],
    ["Marca y modelo", "según la etiqueta"],
    ["N.º de serie", "el del fabricante"],
    ["Salidas", "micro HDMI, USB-C"],
    ["Ubicación", "armario 2, estante A"],
    ["Responsable", "Marta"],
    ["Última revisión", "10 de marzo"],
  ];
  return (
    <Fig h={330}>
      <rect x={4} y={18} width={104} height={76} rx={10} fill="#22303f" />
      <circle cx={52} cy={56} r={25} fill="#53687d" />
      <circle cx={52} cy={56} r={16} fill="#0f1a26" />
      <circle cx={47} cy={51} r={4} fill="#9fc6dd" />
      <rect x={18} y={8} width={34} height={12} rx={4} fill="#22303f" />
      <rect x={66} y={74} width={62} height={30} rx={5} fill="#ffbd00" />
      <T x={97} y={94} size={13} bold fill={NAVY} anchor="middle">
        VID-03
      </T>
      <Tag x={150} y={24} width={20} height={20} color={K.gold} />
      <T x={178} y={39} size={13.5} bold>
        Un código por equipo
      </T>
      <T x={150} y={64} size={12.5} fill={K.muted}>
        {["pegado al equipo y escrito", "igual en la hoja de cálculo"]}
      </T>
      <Box x={4} y={118} w={352} h={208} fill={K.card} stroke={K.line} />
      {rows.map(([k, v], i) => (
        <g key={k}>
          {i % 2 ? null : <rect x={5} y={122 + i * 28.6} width={350} height={28.6} fill={K.soft} />}
          <T x={18} y={141 + i * 28.6} size={12.5} bold fill={K.blueText}>
            {k}
          </T>
          <T x={146} y={141 + i * 28.6} size={13}>
            {v}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function Compatibilidad() {
  const checks: [string, string][] = [
    ["¿Encaja?", "salida micro HDMI, entrada HDMI: falta un cable"],
    ["¿Hablan igual?", "los dos aceptan 1080 a 30 fps"],
    ["¿Puede con eso?", "el computador tiene USB 3.0 libre"],
  ];
  return (
    <Fig h={286}>
      <Box x={4} y={4} w={104} h={84} />
      <Camera x={42} y={16} width={28} height={28} color={K.blue} />
      <T x={56} y={64} size={13} bold anchor="middle">
        Cámara
      </T>
      <T x={56} y={80} size={11.5} fill={K.muted} anchor="middle">
        salida
      </T>
      <rect x={112} y={38} width={26} height={16} rx={3} fill={K.blue} />
      <rect x={138} y={42} width={12} height={8} fill="#8fa3b7" />
      <T x={180} y={54} size={26} bold fill={K.gold} anchor="middle">
        ?
      </T>
      <path d="M212,34 h26 v24 h-26 v-7 h10 v-10 h-10 Z" fill={K.teal} />
      <Box x={242} y={4} w={114} h={84} />
      <Usb x={285} y={16} width={28} height={28} color={K.teal} />
      <T x={299} y={64} size={13} bold anchor="middle">
        Capturadora
      </T>
      <T x={299} y={80} size={11.5} fill={K.muted} anchor="middle">
        entrada
      </T>
      {checks.map(([q, a], i) => (
        <g key={q}>
          <Box x={4} y={102 + i * 60} w={352} h={52} />
          <Badge x={26} y={128 + i * 60} n={i + 1} />
          <T x={48} y={124 + i * 60} size={14} bold>
            {q}
          </T>
          <T x={48} y={142 + i * 60} size={12.5} fill={K.muted}>
            {a}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function ConectoresVideo() {
  const metal = "#c9d4de";
  const dark = "#33485f";
  const items: [string, string, ReactNode][] = [
    [
      "HDMI",
      "cámara, pantalla",
      <path
        key="h"
        d="M24,22 H76 V36 L68,46 H32 L24,36 Z"
        fill={metal}
        stroke={dark}
        strokeWidth={3}
        strokeLinejoin="round"
      />,
    ],
    [
      "SDI (BNC)",
      "profesional, largo",
      <g key="s">
        <circle cx={50} cy={33} r={22} fill={metal} stroke={dark} strokeWidth={3} />
        <circle cx={50} cy={33} r={11} fill="#fff" stroke={dark} strokeWidth={2} />
        <circle cx={50} cy={33} r={3} fill="#b08a2e" />
        <path d="M24,33 h-6 M76,33 h6" stroke={dark} strokeWidth={6} />
      </g>,
    ],
    [
      "RJ45",
      "red, internet",
      <g key="r">
        <rect
          x={26}
          y={14}
          width={48}
          height={38}
          rx={3}
          fill="#e9eef2"
          stroke={dark}
          strokeWidth={3}
        />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${32 + i * 5.2},17 v13`} stroke="#b08a2e" strokeWidth={2.6} />
        ))}
        <rect x={41} y={42} width={18} height={10} fill={dark} />
      </g>,
    ],
    [
      "USB-A",
      "el de siempre",
      <g key="a">
        <rect
          x={20}
          y={20}
          width={60}
          height={26}
          rx={2}
          fill={metal}
          stroke={dark}
          strokeWidth={3}
        />
        <rect x={26} y={34} width={48} height={8} fill="#2f6d9e" />
      </g>,
    ],
    [
      "USB-B",
      "impresora, interfaz",
      <g key="b">
        <path
          d="M30,52 V26 L38,14 H62 L70,26 V52 Z"
          fill={metal}
          stroke={dark}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <rect x={40} y={28} width={20} height={14} fill={dark} />
      </g>,
    ],
    [
      "USB-C",
      "entra por ambos lados",
      <g key="c">
        <rect
          x={22}
          y={23}
          width={56}
          height={20}
          rx={10}
          fill={metal}
          stroke={dark}
          strokeWidth={3}
        />
        <rect x={34} y={31} width={32} height={4} rx={2} fill={dark} />
      </g>,
    ],
  ];
  return (
    <Fig h={272}>
      {items.map(([name, use, art], i) => {
        const x = 4 + (i % 3) * 120;
        const y = 4 + Math.floor(i / 3) * 124;
        return (
          <g key={name}>
            <rect x={x} y={y} width={112} height={70} rx={10} fill="#dfe8ef" />
            <g transform={`translate(${x + 6} ${y + 2})`}>{art}</g>
            <T x={x + 56} y={y + 89} size={14} bold anchor="middle">
              {name}
            </T>
            <T x={x + 56} y={y + 105} size={11} fill={K.muted} anchor="middle">
              {use}
            </T>
          </g>
        );
      })}
      <T x={180} y={264} size={12.5} bold fill={K.blueText} anchor="middle">
        Ojo: no todo USB-C lleva video.
      </T>
    </Fig>
  );
}

export function DistanciaCable() {
  const rows: [string, number, string, string][] = [
    ["USB 3.0", 3, "unos 3 m", "#8a5f00"],
    ["HDMI", 15, "10 a 15 m", "#b8452f"],
    ["Cable de red", 100, "hasta 100 m", "#0e7a75"],
    ["SDI", 100, "unos 100 m", "#066a9b"],
  ];
  return (
    <Fig h={276}>
      {rows.map(([name, m, label, c], i) => {
        const y = 4 + i * 52;
        const w = (m / 100) * 330;
        return (
          <g key={name}>
            <T x={4} y={y + 14} size={13.5} bold>
              {name}
            </T>
            <T x={356} y={y + 14} size={12.5} fill={K.muted} anchor="end">
              {label}
            </T>
            <rect x={4} y={y + 22} width={352} height={16} rx={8} fill={K.soft} />
            <rect x={4} y={y + 22} width={Math.max(16, w + 22)} height={16} rx={8} fill={c} />
          </g>
        );
      })}
      <Box x={4} y={214} w={352} h={58} fill={K.blueSoft} />
      <T x={180} y={237} size={12.5} anchor="middle">
        {[
          "¿La cámara queda a 30 metros? Un HDMI común",
          "no llega: usa SDI o un extensor por cable de red.",
        ]}
      </T>
    </Fig>
  );
}

export function AdaptadorConversor() {
  const panel = (
    y: number,
    title: string,
    idea: string,
    a: string,
    b: string,
    sa: string,
    sb: string,
    mid: ReactNode,
    changed: boolean,
  ) => (
    <g key={title}>
      <Box x={4} y={y} w={352} h={132} />
      <T x={18} y={y + 24} size={15} bold fill={K.blueText}>
        {title}
      </T>
      <T x={122} y={y + 24} size={12.5} fill={K.muted}>
        {idea}
      </T>
      <rect x={18} y={y + 42} width={92} height={46} rx={9} fill="#066a9b" />
      <T x={64} y={y + 70} size={13.5} bold fill="#fff" anchor="middle">
        {a}
      </T>
      <Arrow
        points={[
          [112, y + 65],
          [136, y + 65],
        ]}
      />
      {mid}
      <Arrow
        points={[
          [222, y + 65],
          [246, y + 65],
        ]}
      />
      <rect
        x={250}
        y={y + 42}
        width={92}
        height={46}
        rx={9}
        fill={changed ? "#0e7a75" : "#066a9b"}
      />
      <T x={296} y={y + 70} size={13.5} bold fill="#fff" anchor="middle">
        {b}
      </T>
      <T x={64} y={y + 110} size={12} anchor="middle">
        {sa}
      </T>
      <T x={296} y={y + 110} size={12} anchor="middle">
        {sb}
      </T>
    </g>
  );
  return (
    <Fig h={286}>
      {panel(
        4,
        "Adaptador",
        "cambia la forma del conector",
        "mini HDMI",
        "HDMI",
        "señal HDMI",
        "señal HDMI",
        <rect x={140} y={56} width={78} height={26} rx={6} fill="#8fa3b7" />,
        false,
      )}
      {panel(
        146,
        "Conversor",
        "cambia el tipo de señal",
        "HDMI",
        "USB",
        "señal HDMI",
        "datos USB",
        <g>
          <rect x={140} y={186} width={78} height={50} rx={8} fill="#33485f" />
          <circle cx={154} cy={198} r={3.5} fill="#3ddc97" />
          <T x={179} y={217} size={11.5} bold fill="#fff" anchor="middle">
            circuito
          </T>
        </g>,
        true,
      )}
    </Fig>
  );
}

export function PartesComputador() {
  const rows = [
    { icon: Cpu, name: "Procesador", idea: "hace los cálculos", fail: "todo va lento" },
    {
      icon: MemoryStick,
      name: "Memoria RAM",
      idea: "16 GB o más para video",
      fail: "se traba con varios programas",
    },
    {
      icon: Gauge,
      name: "Tarjeta gráfica",
      idea: "ayuda a codificar video",
      fail: "la transmisión pierde cuadros",
    },
    {
      icon: HardDrive,
      name: "Disco SSD",
      idea: "abre y guarda rápido",
      fail: "tarda en abrir y exportar",
    },
  ];
  return (
    <Fig h={306}>
      {rows.map(({ icon: Icon, name, idea, fail }, i) => {
        const y = 4 + i * 76;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={68} />
            <rect
              x={14}
              y={y + 12}
              width={44}
              height={44}
              rx={10}
              fill={["#0b3970", "#066a9b", "#0e7a75", "#8a5f00"][i]}
            />
            <Icon x={24} y={y + 22} width={24} height={24} color="#fff" />
            <T x={70} y={y + 23} size={14} bold>
              {name}
            </T>
            <T x={70} y={y + 40} size={12.5} fill={K.muted}>
              {idea}
            </T>
            <T x={70} y={y + 57} size={12.5} bold fill={K.alert}>
              {`Si falta: ${fail}`}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function SsdHdd() {
  return (
    <Fig h={298}>
      <T x={4} y={16} size={12.5} bold fill={K.muted}>
        TIEMPO PARA COPIAR 50 GB DE VIDEO
      </T>
      <T x={4} y={44} size={13.5} bold>
        Disco duro (HDD)
      </T>
      <rect x={4} y={52} width={352} height={26} rx={8} fill="#8a5f00" />
      <T x={344} y={70} size={13} bold fill="#fff" anchor="end">
        unos 6 minutos
      </T>
      <T x={4} y={102} size={13.5} bold>
        SSD
      </T>
      <rect x={4} y={110} width={352} height={26} rx={8} fill={K.soft} />
      <rect x={4} y={110} width={92} height={26} rx={8} fill="#0e7a75" />
      <T x={106} y={128} size={13} bold>
        cerca de minuto y medio
      </T>
      <Box x={4} y={152} w={172} h={104} fill={K.blueSoft} />
      <Laptop x={18} y={164} width={26} height={26} color={K.blue} />
      <T x={52} y={182} size={13.5} bold>
        SSD adentro
      </T>
      <T x={18} y={212} size={12.5}>
        {["aquí editas lo que", "estás haciendo hoy"]}
      </T>
      <Box x={184} y={152} w={172} h={104} />
      <Disc3 x={198} y={164} width={26} height={26} color={K.gold} />
      <T x={232} y={182} size={13.5} bold>
        Disco externo
      </T>
      <T x={198} y={212} size={12.5}>
        {["aquí guardas lo que", "ya terminaste"]}
      </T>
      <T x={180} y={278} size={12} fill={K.muted} anchor="middle">
        {["Tiempos aproximados: cambian según el modelo", "y el puerto."]}
      </T>
    </Fig>
  );
}

function SceneArt() {
  return (
    <>
      <rect width={200} height={112} fill="#c9d6e2" />
      <rect y={84} width={200} height={28} fill="#9a7552" />
      <Bust x={100} y={34} s={1.05} />
      <path d="M72,78 h56 l-6,34 h-44 Z" fill="#6b4f3a" />
    </>
  );
}

export function VentanaObs() {
  return (
    <Fig h={398}>
      <rect x={4} y={4} width={352} height={236} rx={10} fill="#22303f" />
      <Photo x={80} y={14} w={200} h={112} id="ob-a">
        <SceneArt />
        <rect x={0} y={86} width={128} height={18} fill={NAVY} />
        <T x={8} y={99} size={11} bold fill="#fff">
          Pr. Juan Pérez
        </T>
        <circle cx={182} cy={16} r={9} fill="#ffbd00" />
      </Photo>
      {(
        [
          [10, 84, "Escenas", ["Inicio", "Prédica", "Letras"], 1],
          [98, 84, "Fuentes", ["Logo", "Nombre", "Cámara"], 9],
          [186, 86, "Audio", [], 9],
          [276, 74, "Controles", ["Transmitir", "Grabar"], 9],
        ] as const
      ).map(([x, w, name, items, on]) => (
        <g key={name}>
          <rect x={x} y={136} width={w} height={96} rx={6} fill="#33485f" />
          <T x={x + 8} y={152} size={11} bold fill="#cfe3f3">
            {name}
          </T>
          {items.map((t, i) => (
            <g key={t}>
              <rect
                x={x + 5}
                y={159 + i * 23}
                width={w - 10}
                height={19}
                rx={4}
                fill={i === on ? "#066a9b" : "#22303f"}
              />
              <T x={x + 11} y={173 + i * 23} size={11} fill="#fff">
                {t}
              </T>
            </g>
          ))}
          {name === "Audio"
            ? [58, 40].map((v, i) => (
                <g key={v}>
                  <rect x={x + 7} y={168 + i * 26} width={72} height={8} rx={4} fill="#0f1a26" />
                  <rect x={x + 7} y={168 + i * 26} width={v} height={8} rx={4} fill="#3ddc97" />
                </g>
              ))
            : null}
        </g>
      ))}
      <Badge x={82} y={129} n={1} />
      <Badge x={170} y={129} n={2} />
      <Badge x={260} y={129} n={3} />
      <Badge x={338} y={129} n={4} />
      {(
        [
          ["Escenas", "cada momento del culto"],
          ["Fuentes", "lo que se ve en esa escena"],
          ["Audio", "las barras deben moverse"],
          ["Controles", "grabar o transmitir"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <Badge x={18} y={264 + i * 36} n={i + 1} />
          <T x={40} y={269 + i * 36} size={14} bold>
            {a}
          </T>
          <T x={124} y={269 + i * 36} size={12.5} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function CapasObs() {
  const list = ["Logo", "Nombre del predicador", "Cámara"];
  return (
    <Fig h={304}>
      <Box x={4} y={4} w={172} h={148} />
      <T x={18} y={26} size={13} bold fill={K.blueText}>
        Lista de fuentes
      </T>
      {list.map((t, i) => (
        <g key={t}>
          <Box x={14} y={36 + i * 37} w={152} h={31} rx={7} fill={K.card} stroke={K.line} />
          <T x={26} y={56 + i * 37} size={12.5}>
            {t}
          </T>
        </g>
      ))}
      <Mark x={200} y={20} ok r={9} />
      <T x={216} y={25} size={13} bold>
        Cámara abajo
      </T>
      <Photo x={190} y={38} w={166} h={93} id="co-a">
        <g transform="scale(0.83)">
          <SceneArt />
          <rect x={0} y={86} width={138} height={18} fill={NAVY} />
          <T x={8} y={99} size={12} bold fill="#fff">
            Pr. Juan Pérez
          </T>
          <circle cx={182} cy={16} r={9} fill="#ffbd00" />
        </g>
      </Photo>
      <T x={273} y={150} size={12} fill={K.muted} anchor="middle">
        se ve todo
      </T>
      <Box x={4} y={164} w={172} h={136} />
      {["Cámara", "Logo", "Nombre del predicador"].map((t, i) => (
        <g key={t}>
          <Box
            x={14}
            y={178 + i * 37}
            w={152}
            h={31}
            rx={7}
            fill={i ? K.card : K.alertSoft}
            stroke={i ? K.line : K.alert}
          />
          <T x={26} y={198 + i * 37} size={12.5} fill={i ? K.muted : K.fg}>
            {t}
          </T>
        </g>
      ))}
      <Mark x={200} y={174} ok={false} r={9} />
      <T x={216} y={179} size={13} bold>
        Cámara arriba
      </T>
      <Photo x={190} y={190} w={166} h={93} id="co-b">
        <g transform="scale(0.83)">
          <SceneArt />
        </g>
      </Photo>
      <T x={273} y={300} size={12} fill={K.muted} anchor="middle">
        tapó el logo y el nombre
      </T>
    </Fig>
  );
}

export function GrabarMkv() {
  return (
    <Fig h={306}>
      <Box x={4} y={4} w={352} h={92} fill={K.alertSoft} />
      <FileVideo x={18} y={22} width={34} height={34} color={K.alert} />
      <T x={35} y={76} size={13} bold anchor="middle">
        MP4
      </T>
      <Zap x={76} y={36} width={26} height={26} color={K.gold} />
      <Arrow
        points={[
          [110, 49],
          [136, 49],
        ]}
        color={K.alert}
      />
      <T x={150} y={42} size={13.5} bold>
        Se va la luz a mitad del culto
      </T>
      <T x={150} y={62} size={12.5}>
        el archivo queda dañado
      </T>
      <Mark x={334} y={76} ok={false} r={10} />
      <Box x={4} y={106} w={352} h={92} fill={K.blueSoft} />
      <FileVideo x={18} y={124} width={34} height={34} color={K.teal} />
      <T x={35} y={178} size={13} bold anchor="middle">
        MKV
      </T>
      <Zap x={76} y={138} width={26} height={26} color={K.gold} />
      <Arrow
        points={[
          [110, 151],
          [136, 151],
        ]}
        color={K.teal}
      />
      <T x={150} y={144} size={13.5} bold>
        Se va la luz a mitad del culto
      </T>
      <T x={150} y={164} size={12.5}>
        se conserva lo ya grabado
      </T>
      <Mark x={334} y={178} ok r={10} />
      {["Grabar en MKV", "Convertir a MP4", "Editar o publicar"].map((t, i) => (
        <g key={t}>
          <Box x={4 + i * 121} y={214} w={110} h={58} />
          <Badge x={59 + i * 121} y={230} n={i + 1} />
          <T x={59 + i * 121} y={262} size={11.5} bold anchor="middle">
            {t}
          </T>
          {i < 2 ? (
            <Arrow
              points={[
                [115 + i * 121, 243],
                [124 + i * 121, 243],
              ]}
            />
          ) : null}
        </g>
      ))}
      <T x={180} y={296} size={12.5} fill={K.muted} anchor="middle">
        OBS mismo hace la conversión, en el menú Archivo.
      </T>
    </Fig>
  );
}

export function OrdenEncendido() {
  const row = (y: number, order: number[], title: string, on: boolean) => {
    const items = [
      [Mic, "Fuentes"],
      [SlidersVertical, "Consola"],
      [Speaker, "Parlantes"],
    ] as const;
    return (
      <g key={title}>
        <T x={4} y={y + 14} size={14} bold fill={on ? K.tealText : K.blueText}>
          {title}
        </T>
        {order.map((k, i) => {
          const [Icon, name] = items[k];
          const x = 4 + i * 124;
          return (
            <g key={name}>
              <Box
                x={x}
                y={y + 24}
                w={104}
                h={80}
                stroke={k === 2 ? K.gold : undefined}
                fill={k === 2 ? K.goldSoft : K.soft}
              />
              <Badge x={x + 16} y={y + 40} n={i + 1} />
              <Icon
                x={x + 40}
                y={y + 36}
                width={28}
                height={28}
                color={k === 2 ? K.gold : K.blue}
              />
              <T x={x + 52} y={y + 88} size={13} bold anchor="middle">
                {name}
              </T>
              {i < 2 ? (
                <Arrow
                  points={[
                    [x + 107, y + 64],
                    [x + 121, y + 64],
                  ]}
                  color={on ? K.teal : K.blue}
                />
              ) : null}
            </g>
          );
        })}
      </g>
    );
  };
  return (
    <Fig h={284}>
      {row(4, [0, 1, 2], "Para encender: parlantes de últimos", true)}
      {row(124, [2, 1, 0], "Para apagar: parlantes de primeros", false)}
      <T x={180} y={254} size={12.5} fill={K.muted} anchor="middle">
        {[
          "Si los parlantes están encendidos cuando prendes",
          "lo demás, suena un golpe que puede dañarlos.",
        ]}
      </T>
    </Fig>
  );
}

export function EnrollarCable() {
  return (
    <Fig h={356}>
      <Box x={4} y={4} w={172} h={150} fill={K.alertSoft} />
      <path
        d="M28,76 C40,30 74,120 92,70 C108,24 132,118 154,60"
        stroke="#33485f"
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M40,112 C64,64 84,132 112,96 C126,76 142,104 150,110"
        stroke="#33485f"
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
      />
      <Mark x={24} y={136} ok={false} r={9} />
      <T x={42} y={141} size={12.5} bold>
        Torcido y anudado
      </T>
      <Box x={184} y={4} w={172} h={150} fill={K.blueSoft} />
      {[0, 1, 2].map((i) => (
        <ellipse
          key={i}
          cx={270}
          cy={64 + i * 5}
          rx={54 - i * 2}
          ry={40}
          fill="none"
          stroke={i % 2 ? "#066a9b" : "#33485f"}
          strokeWidth={6}
        />
      ))}
      <rect x={258} y={100} width={24} height={20} rx={3} fill="#ffbd00" />
      <Mark x={204} y={136} ok r={9} />
      <T x={222} y={141} size={12.5} bold>
        Vueltas parejas
      </T>
      <Badge x={18} y={180} n={1} />
      <T x={40} y={185} size={13.5}>
        Primera vuelta normal, por encima
      </T>
      <Badge x={18} y={212} n={2} />
      <T x={40} y={217} size={13.5}>
        La siguiente gira la mano y va por debajo
      </T>
      <Badge x={18} y={244} n={3} />
      <T x={40} y={249} size={13.5}>
        Alterna hasta el final y amárralo sin apretar
      </T>
      <Box x={4} y={266} w={172} h={86} />
      <path d="M20,292 H160" stroke="#33485f" strokeWidth={6} strokeLinecap="round" />
      <rect x={26} y={282} width={38} height={20} rx={4} fill="#ffbd00" />
      <rect x={116} y={282} width={38} height={20} rx={4} fill="#ffbd00" />
      <T x={45} y={296} size={11} bold fill={NAVY} anchor="middle">
        MIC 1
      </T>
      <T x={135} y={296} size={11} bold fill={NAVY} anchor="middle">
        MIC 1
      </T>
      <T x={90} y={324} size={12.5} anchor="middle">
        {["Marca las", "dos puntas"]}
      </T>
      <Box x={184} y={266} w={172} h={86} />
      <path d="M200,292 H340" stroke="#33485f" strokeWidth={6} strokeLinecap="round" />
      {[222, 262, 302].map((x) => (
        <rect key={x} x={x} y={280} width={16} height={24} rx={2} fill="#8fa3b7" opacity={0.95} />
      ))}
      <T x={270} y={324} size={12.5} anchor="middle">
        {["Pega con cinta el que", "cruza un pasillo"]}
      </T>
    </Fig>
  );
}

export function DespuesCulto() {
  const items = [
    "Apagar en orden: parlantes primero",
    "Sacar las pilas de los micrófonos",
    "Enrollar y marcar los cables",
    "Guardar en estuches, lugar seco",
    "Copiar las grabaciones al archivo",
    "Anotar cualquier falla",
  ];
  return (
    <Fig h={332}>
      <Box x={4} y={4} w={352} h={238} fill={K.card} stroke={K.line} />
      <path d="M4,16 a12,12 0 0 1 12,-12 H344 a12,12 0 0 1 12,12 V38 H4 Z" fill={NAVY} />
      <T x={18} y={27} size={14} bold fill="#fff">
        Al terminar el culto
      </T>
      {items.map((t, i) => (
        <g key={t}>
          <rect x={18} y={49 + i * 32} width={20} height={20} rx={5} fill={K.teal} />
          <Check x={20} y={51 + i * 32} width={16} height={16} color="#fff" strokeWidth={3} />
          <T x={50} y={64 + i * 32} size={13.5}>
            {t}
          </T>
        </g>
      ))}
      <Box x={4} y={252} w={352} h={76} fill={K.goldSoft} />
      <T x={18} y={272} size={12} bold fill={K.gold}>
        ASÍ SE ANOTA UNA FALLA
      </T>
      <T x={18} y={292} size={12.5}>
        {[
          "15 mar. · Micrófono 2 · se corta al mover el cable",
          "Reportó: Luis · Solución: se cambió el cable",
        ]}
      </T>
    </Fig>
  );
}

export function TiposEquipo() {
  const items = [
    [Mic, "Audio", "AUD", "micrófono, consola"],
    [Camera, "Video y foto", "VID", "cámara, trípode"],
    [Projector, "Pantallas", "PAN", "proyector, televisor"],
    [Zap, "Iluminación", "LUZ", "panel, reflector"],
    [Monitor, "Computación", "COM", "computador, discos"],
  ] as const;
  return (
    <Fig h={272}>
      {items.map(([Icon, name, code, ex], i) => {
        const y = 4 + i * 50;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={43} rx={10} />
            <rect
              x={4}
              y={y}
              width={52}
              height={43}
              rx={10}
              fill={["#0b3970", "#066a9b", "#0e7a75", "#8a5f00", "#7a5aa6"][i]}
            />
            <Icon x={19} y={y + 11} width={22} height={22} color="#fff" />
            <T x={68} y={y + 19} size={13.5} bold>
              {name}
            </T>
            <T x={68} y={y + 35} size={12} fill={K.muted}>
              {ex}
            </T>
            <rect x={276} y={y + 10} width={68} height={23} rx={5} fill="#ffbd00" />
            <T x={310} y={y + 26} size={12.5} bold fill={NAVY} anchor="middle">
              {`${code}-01`}
            </T>
          </g>
        );
      })}
      <T x={180} y={266} size={12} fill={K.muted} anchor="middle">
        La sigla dice el grupo y el número, cuál de todos.
      </T>
    </Fig>
  );
}
