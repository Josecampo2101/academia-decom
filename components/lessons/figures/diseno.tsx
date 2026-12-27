import {
  Download,
  Eye,
  FileImage,
  Image as Picture,
  Layers,
  Printer,
  Smartphone,
} from "lucide-react";
import type { ReactNode } from "react";
import { Landscape, Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

// Las piezas de ejemplo usan colores fijos porque representan diseños, no la interfaz.
const NAVY = "#0b3970";
const SUN = "#ffbd00";
const SKY = "#dff0f8";

function Bars({
  x,
  y,
  widths,
  color,
  gap = 9,
  h = 5,
}: {
  x: number;
  y: number;
  widths: number[];
  color: string;
  gap?: number;
  h?: number;
}) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />
      ))}
    </>
  );
}

export function TresSegundos() {
  return (
    <Fig h={322}>
      <rect x={4} y={4} width={168} height={236} rx={10} fill="#f6d9ff" />
      <T x={14} y={28} size={10.5} bold fill="#c4312d">
        GRAN ACTIVIDAD ESPECIAL
      </T>
      <Bars x={14} y={38} widths={[148, 140, 146, 132, 148, 120]} color="#7a5aa6" />
      <circle cx={44} cy={118} r={20} fill="#f0a13c" />
      <circle cx={92} cy={112} r={16} fill="#3f7d58" />
      <circle cx={136} cy={120} r={22} fill="#0b7fb5" />
      <T x={14} y={164} size={12} bold fill="#0b7fb5">
        ven ven ven no faltes!!!
      </T>
      <Bars x={14} y={174} widths={[146, 130, 148, 118]} color="#c4622d" />
      <T x={14} y={228} size={11} fill="#333">
        vier 7pm templo traer biblia
      </T>
      <Mark x={88} y={262} ok={false} r={13} />
      <T x={88} y={294} size={13} bold anchor="middle">
        {["¿De qué se trata?", "No se sabe."]}
      </T>
      <rect x={188} y={4} width={168} height={236} rx={10} fill={NAVY} />
      <T x={272} y={84} size={27} bold fill="#fff" anchor="middle">
        {["Noche de", "oración"]}
      </T>
      <rect x={200} y={142} width={144} height={34} rx={17} fill={SUN} />
      <T x={272} y={164} size={14} bold fill={NAVY} anchor="middle">
        Viernes 7:00 p. m.
      </T>
      <T x={272} y={206} size={12} fill="#cfe3f3" anchor="middle">
        En el templo
      </T>
      <Mark x={272} y={262} ok r={13} />
      <T x={272} y={294} size={13} bold anchor="middle">
        {["Qué, cuándo y dónde,", "de una mirada."]}
      </T>
    </Fig>
  );
}

function Tile({
  x,
  y,
  w,
  name,
  idea,
  children,
  h = 92,
}: {
  x: number;
  y: number;
  w: number;
  name: string;
  idea: string;
  children: ReactNode;
  h?: number;
}) {
  return (
    <>
      <Box x={x} y={y} w={w} h={h} fill={SKY} />
      <g transform={`translate(${x} ${y})`}>{children}</g>
      <T x={x + w / 2} y={y + h + 18} size={13.5} bold anchor="middle">
        {name}
      </T>
      <T x={x + w / 2} y={y + h + 34} size={12} fill={K.muted} anchor="middle">
        {idea}
      </T>
    </>
  );
}

export function Elementos() {
  return (
    <Fig h={276}>
      <Tile x={4} y={4} w={112} name="Punto" idea="atrae el ojo">
        <circle cx={70} cy={40} r={9} fill={NAVY} />
      </Tile>
      <Tile x={124} y={4} w={112} name="Línea" idea="guía o separa">
        <path
          d="M14,74 C40,70 50,20 98,18"
          stroke={NAVY}
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
      </Tile>
      <Tile x={244} y={4} w={112} name="Forma" idea="da carácter">
        <rect x={14} y={32} width={32} height={32} fill={NAVY} />
        <path d="M70,66 q-18,-20 4,-34 q30,-12 28,14 q-4,30 -32,20 Z" fill={SUN} />
      </Tile>
      <Tile x={34} y={142} w={136} name="Espacio" idea="da aire y elegancia">
        <rect x={16} y={62} width={34} height={7} rx={3.5} fill={NAVY} />
        <rect x={16} y={74} width={22} height={5} rx={2.5} fill="#7fa3bd" />
      </Tile>
      <Tile x={190} y={142} w={136} name="Textura" idea="sensación de superficie">
        {Array.from({ length: 11 }, (_, i) => (
          <path
            key={i}
            d={`M${8 + i * 12},8 l-6,20 l8,18 l-7,20 l6,18`}
            stroke="#8a6a4e"
            strokeWidth={2.5}
            fill="none"
          />
        ))}
      </Tile>
    </Fig>
  );
}

export function Principios() {
  const r = (x: number, y: number, w: number, h: number, f = NAVY) => (
    <rect x={x} y={y} width={w} height={h} rx={3} fill={f} />
  );
  const tiles: [string, string, ReactNode][] = [
    [
      "Equilibrio",
      "pesos repartidos",
      <>
        {r(14, 24, 36, 44)}
        {r(66, 24, 32, 12, "#5f95b5")}
        {r(66, 40, 32, 12, "#5f95b5")}
        {r(66, 56, 32, 12, "#5f95b5")}
      </>,
    ],
    [
      "Contraste",
      "lo distinto resalta",
      <>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle
            key={i}
            cx={24 + (i % 3) * 32}
            cy={30 + Math.floor(i / 3) * 32}
            r={10}
            fill={i === 4 ? SUN : "#9fbfd3"}
          />
        ))}
      </>,
    ],
    [
      "Repetición",
      "da unidad",
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {r(12 + i * 31, 24, 26, 26)}
            {r(12 + i * 31, 55, 26, 6, SUN)}
          </g>
        ))}
      </>,
    ],
    [
      "Alineación",
      "da orden",
      <>
        <path d="M20,12 V80" stroke="#b8452f" strokeWidth={2} strokeDasharray="4 3" />
        {r(20, 20, 72, 12)}
        {r(20, 39, 48, 9, "#5f95b5")}
        {r(20, 55, 60, 9, "#5f95b5")}
      </>,
    ],
    [
      "Proximidad",
      "junto lo que va junto",
      <>
        {r(14, 16, 50, 9)}
        {r(14, 29, 40, 7, "#5f95b5")}
        {r(14, 40, 44, 7, "#5f95b5")}
        {r(58, 68, 40, 9)}
        {r(58, 80, 30, 6, "#5f95b5")}
      </>,
    ],
    ["Espacio", "no llenar todo", <>{r(44, 40, 26, 12)}</>],
  ];
  return (
    <Fig h={276}>
      {tiles.map(([name, idea, art], i) => (
        <g key={name}>
          <Tile
            x={4 + (i % 3) * 120}
            y={4 + Math.floor(i / 3) * 138}
            w={112}
            name={name}
            idea={idea}
          >
            {art}
          </Tile>
        </g>
      ))}
    </Fig>
  );
}

export function Jerarquia() {
  return (
    <Fig h={312}>
      <rect x={4} y={4} width={196} height={304} rx={10} fill={NAVY} />
      <circle cx={102} cy={50} r={22} fill={SUN} />
      <T x={102} y={116} size={33} bold fill="#fff" anchor="middle">
        {["Retiro de", "jóvenes"]}
      </T>
      <rect x={24} y={186} width={156} height={38} rx={8} fill={SUN} />
      <T x={102} y={211} size={17} bold fill={NAVY} anchor="middle">
        15 de marzo
      </T>
      <T x={102} y={258} size={11} fill="#cfe3f3" anchor="middle">
        {["Finca El Paraíso, vía al mar", "Informes: 300 000 0000", "IPUC · Tu congregación"]}
      </T>
      {(
        [
          [1, 124, "Título", ["lo más grande:", "¿de qué se trata?"]],
          [2, 200, "Dato clave", ["fecha y hora,", "con otro color"]],
          [3, 260, "Lo demás", ["pequeño: lugar,", "contacto y logo"]],
        ] as const
      ).map(([n, y, name, idea]) => (
        <g key={n}>
          <path d={`M202,${y} H222`} stroke={K.blue} strokeWidth={2.5} />
          <Badge x={232} y={y} n={n} />
          <T x={250} y={y + 5} size={14} bold>
            {name}
          </T>
          <T x={250} y={y + 22} size={12.5} fill={K.muted}>
            {[...idea]}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function RgbCmyk() {
  return (
    <Fig h={300}>
      <Box x={4} y={4} w={172} h={246} fill="#0f1720" />
      <g style={{ isolation: "isolate" }}>
        {(
          [
            [90, 66, "#ff2a2a"],
            [66, 106, "#22e04a"],
            [114, 106, "#2a50ff"],
          ] as const
        ).map(([x, y, c]) => (
          <circle key={c} cx={x} cy={y} r={38} fill={c} style={{ mixBlendMode: "screen" }} />
        ))}
      </g>
      <T x={90} y={182} size={17} bold fill="#fff" anchor="middle">
        RGB
      </T>
      <T x={90} y={204} size={12.5} fill="#cfe3f3" anchor="middle">
        {["luz: rojo, verde, azul", "todas juntas dan blanco"]}
      </T>
      <Box x={184} y={4} w={172} h={246} fill="#ffffff" stroke={K.line} />
      <g style={{ isolation: "isolate" }}>
        <rect x={190} y={20} width={160} height={130} fill="#fff" />
        {(
          [
            [270, 66, "#00b4e6"],
            [246, 106, "#e6188c"],
            [294, 106, "#ffe600"],
          ] as const
        ).map(([x, y, c]) => (
          <circle key={c} cx={x} cy={y} r={38} fill={c} style={{ mixBlendMode: "multiply" }} />
        ))}
      </g>
      <T x={270} y={182} size={17} bold fill="#102d4d" anchor="middle">
        CMYK
      </T>
      <T x={270} y={204} size={12.5} fill="#56697f" anchor="middle">
        {["tinta: cian, magenta,", "amarillo y negro"]}
      </T>
      <Smartphone x={48} y={264} width={22} height={22} color={K.blue} />
      <T x={76} y={280} size={13} bold>
        Pantalla
      </T>
      <Printer x={228} y={264} width={22} height={22} color={K.blue} />
      <T x={256} y={280} size={13} bold>
        Impresión
      </T>
    </Fig>
  );
}

const WHEEL = [
  "#e53935",
  "#f4711f",
  "#fb9d1c",
  "#fdc615",
  "#f5e61d",
  "#a5c935",
  "#43a047",
  "#1b9e8f",
  "#1e88c8",
  "#3355b5",
  "#6a3fa8",
  "#b02f7d",
];

export function Armonias() {
  const wheel = (cx: number, cy: number, on: number[]) =>
    WHEEL.map((c, i) => {
      const p = (k: number, r: number) => {
        const a = (Math.PI / 6) * k - Math.PI / 2;
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      };
      const sel = on.includes(i);
      const R = sel ? 48 : 40;
      return (
        <path
          key={i}
          d={`M${p(i - 0.5, 18)} L${p(i - 0.5, R)} A${R},${R} 0 0 1 ${p(i + 0.5, R)} L${p(i + 0.5, 18)} A18,18 0 0 0 ${p(i - 0.5, 18)} Z`}
          fill={c}
          opacity={sel ? 1 : 0.22}
        />
      );
    });
  return (
    <Fig h={316}>
      {(
        [
          [60, [8], "Monocromática", "un solo color", ["#0f5f91", "#1e88c8", "#8cc8e8"]],
          [180, [7, 8, 9], "Análoga", "colores vecinos", ["#1b9e8f", "#1e88c8", "#3355b5"]],
          [300, [8, 2], "Complementaria", "colores opuestos", ["#1e88c8", "#cfe6f3", "#fb9d1c"]],
        ] as const
      ).map(([cx, on, name, idea, sw]) => (
        <g key={name}>
          {wheel(cx, 54, [...on])}
          <T x={cx} y={122} size={13} bold anchor="middle">
            {name}
          </T>
          <T x={cx} y={139} size={12} fill={K.muted} anchor="middle">
            {idea}
          </T>
          {sw.map((c, i) => (
            <rect key={c} x={cx - 41 + i * 28} y={149} width={26} height={16} rx={4} fill={c} />
          ))}
        </g>
      ))}
      <T x={4} y={200} size={13} bold fill={K.blueText}>
        REGLA 60-30-10
      </T>
      <rect x={4} y={210} width={211} height={48} fill={NAVY} />
      <rect x={215} y={210} width={106} height={48} fill="#009fda" />
      <rect x={321} y={210} width={35} height={48} fill={SUN} />
      <T x={110} y={240} size={18} bold fill="#fff" anchor="middle">
        60 %
      </T>
      <T x={268} y={240} size={16} bold fill="#06263a" anchor="middle">
        30 %
      </T>
      <T x={338} y={239} size={12} bold fill={NAVY} anchor="middle">
        10 %
      </T>
      <T x={110} y={278} size={12.5} fill={K.muted} anchor="middle">
        {["dominante:", "el fondo"]}
      </T>
      <T x={260} y={278} size={12.5} fill={K.muted} anchor="middle">
        {["secundario:", "bloques"]}
      </T>
      <T x={330} y={278} size={12.5} fill={K.muted} anchor="middle">
        {["acento:", "lo clave"]}
      </T>
    </Fig>
  );
}

export function TextoFoto() {
  const pic = (id: string, x: number, layer: boolean) => (
    <Photo x={x} y={4} w={170} h={190} id={id}>
      <g transform="scale(2)">
        <Landscape />
      </g>
      {layer ? <rect width={170} height={190} fill="#0b2a4d" opacity={0.72} /> : null}
      <T x={85} y={92} size={22} bold fill={layer ? "#ffffff" : "#d9f0e2"} anchor="middle">
        {["Campaña", "familiar"]}
      </T>
      <T x={85} y={146} size={13} fill={layer ? "#ffffff" : "#d9f0e2"} anchor="middle">
        sábado 6:00 p. m.
      </T>
    </Photo>
  );
  return (
    <Fig h={256}>
      {pic("tf-a", 4, false)}
      {pic("tf-b", 186, true)}
      <Mark x={24} y={216} ok={false} />
      <T x={42} y={214} size={13} bold>
        Directo en la foto
      </T>
      <T x={42} y={231} size={12.5} fill={K.muted}>
        se pierde
      </T>
      <Mark x={206} y={216} ok />
      <T x={224} y={214} size={13} bold>
        Con una capa
      </T>
      <T x={224} y={231} size={12.5} fill={K.muted}>
        oscura en medio
      </T>
    </Fig>
  );
}

export function Tipografias() {
  const rows = [
    {
      font: "Georgia, 'Times New Roman', serif",
      name: "Con serifa",
      use: "textos largos impresos",
      ok: true,
    },
    { font: "inherit", name: "Sin serifa", use: "pantallas y afiches", ok: true },
    {
      font: "'Snell Roundhand', 'Segoe Script', 'Brush Script MT', 'Dancing Script', cursive",
      name: "Manuscrita",
      use: "solo títulos cortos",
      ok: true,
    },
  ];
  return (
    <Fig h={330}>
      {rows.map(({ font, name, use }, i) => {
        const y = 4 + i * 74;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={66} />
            <text
              x={50}
              y={y + 45}
              fontSize={38}
              fontFamily={font}
              fill={K.blueText}
              textAnchor="middle"
            >
              Aa
            </text>
            <text
              x={98}
              y={y + 29}
              fontSize={18}
              fontFamily={font}
              fontStyle={name === "Manuscrita" ? "italic" : undefined}
              fill={K.fg}
            >
              Dios es amor
            </text>
            <T x={98} y={y + 51} size={12.5} fill={K.muted}>
              {`${name}: ${use}`}
            </T>
          </g>
        );
      })}
      <Mark x={18} y={246} ok r={10} />
      <T x={36} y={251} size={13.5} bold>
        Máximo dos familias por pieza
      </T>
      <Mark x={18} y={276} ok={false} r={10} />
      <T x={36} y={281} size={12.5}>
        UN TEXTO LARGO TODO EN MAYÚSCULAS
      </T>
      <T x={36} y={299} size={12.5} fill={K.muted}>
        cuesta leerlo y parece que gritas
      </T>
    </Fig>
  );
}

export function Reticula() {
  const good = (
    <>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={12 + i * 37.5}
          y={12}
          width={32}
          height={206}
          fill="#009fda"
          opacity={0.16}
        />
      ))}
      <rect x={12} y={12} width={144} height={76} rx={4} fill="#7fb6cf" />
      <rect x={12} y={100} width={107} height={16} rx={4} fill={NAVY} />
      <Bars x={12} y={128} widths={[144, 144, 107]} color="#7c92a8" gap={12} h={6} />
      <rect x={12} y={178} width={69} height={24} rx={4} fill={SUN} />
    </>
  );
  const bad = (
    <>
      <rect x={3} y={10} width={120} height={70} rx={4} fill="#7fb6cf" />
      <rect x={44} y={94} width={107} height={16} rx={4} fill={NAVY} />
      <Bars x={8} y={124} widths={[130]} color="#7c92a8" h={6} />
      <Bars x={28} y={138} widths={[120]} color="#7c92a8" h={6} />
      <Bars x={18} y={152} widths={[90]} color="#7c92a8" h={6} />
      <rect x={96} y={184} width={69} height={24} rx={4} fill={SUN} />
    </>
  );
  return (
    <Fig h={292}>
      {(
        [
          [4, bad, false, "Cada cosa por su lado"],
          [188, good, true, "Todo sobre columnas"],
        ] as const
      ).map(([x, art, ok, label]) => (
        <g key={label}>
          <rect
            x={x}
            y={4}
            width={168}
            height={230}
            rx={8}
            fill="#ffffff"
            stroke={K.line}
            strokeWidth={1.5}
          />
          <g transform={`translate(${x} 4)`}>{art}</g>
          <Mark x={x + 84} y={254} ok={ok} />
          <T x={x + 84} y={284} size={13} bold anchor="middle">
            {label}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function Proximidad() {
  const line = (x: number, y: number, t: string, size = 12, bold = false, fill = "#fff") => (
    <T key={t + y} x={x} y={y} size={size} bold={bold} fill={fill}>
      {t}
    </T>
  );
  return (
    <Fig h={280}>
      <rect x={4} y={4} width={168} height={220} rx={10} fill={NAVY} />
      {line(16, 30, "7:00 p. m.")}
      {line(16, 78, "Vigilia", 15, true)}
      {line(70, 112, "@tucongregacion", 10.5)}
      {line(16, 148, "En el templo")}
      {line(100, 176, "20 de marzo", 11)}
      {line(16, 210, "300 000 0000")}
      <Mark x={88} y={244} ok={false} />
      <T x={88} y={273} size={13} bold anchor="middle">
        Hay que buscar
      </T>
      <rect x={188} y={4} width={168} height={220} rx={10} fill={NAVY} />
      {line(204, 52, "Vigilia", 30, true)}
      <rect x={200} y={78} width={144} height={72} rx={8} fill={SUN} />
      <T x={212} y={100} size={14} bold fill={NAVY}>
        {["20 de marzo", "7:00 p. m.", "En el templo"]}
      </T>
      <path d="M204,176 H340" stroke="#5f95b5" />
      {line(204, 195, "300 000 0000")}
      {line(204, 212, "@tucongregacion")}
      <Mark x={272} y={244} ok />
      <T x={272} y={273} size={13} bold anchor="middle">
        Se lee por bloques
      </T>
    </Fig>
  );
}

export function SistemaVisual() {
  const odd = [
    "#c4312d",
    "#f6d9ff",
    "#3f7d58",
    "#ffe600",
    "#22303f",
    "#f0a13c",
    "#7a5aa6",
    "#a9d3e8",
    "#e6188c",
  ];
  return (
    <Fig h={330}>
      {odd.map((c, i) => {
        const x = 4 + (i % 3) * 57;
        const y = 4 + Math.floor(i / 3) * 57;
        return (
          <g key={c}>
            <rect x={x} y={y} width={54} height={54} rx={4} fill={c} />
            {i % 3 === 0 ? (
              <circle cx={x + 18} cy={y + 20} r={11} fill="#fff" opacity={0.8} />
            ) : null}
            <rect
              x={x + 6 + (i % 2) * 14}
              y={y + 12 + (i % 4) * 9}
              width={30}
              height={5 + (i % 3) * 3}
              rx={2}
              fill={i % 4 === 1 ? "#22303f" : "#fff"}
            />
          </g>
        );
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 188 + (i % 3) * 57;
        const y = 4 + Math.floor(i / 3) * 57;
        const c = [NAVY, "#009fda", "#ffffff"][
          i % 3 === 1 ? 1 : (i + Math.floor(i / 3)) % 2 ? 2 : 0
        ];
        const ink = c === NAVY ? "#fff" : NAVY;
        return (
          <g key={i}>
            <rect x={x} y={y} width={54} height={54} rx={4} fill={c} stroke={K.line} />
            <Bars x={x + 7} y={y + 14} widths={[34, 24]} color={ink} gap={9} h={6} />
            <rect x={x + 7} y={y + 39} width={16} height={5} rx={2.5} fill={SUN} />
            <circle cx={x + 44} cy={y + 42} r={4} fill={ink} />
          </g>
        );
      })}
      <Mark x={89} y={192} ok={false} />
      <Mark x={273} y={192} ok />
      <T x={89} y={222} size={13} bold anchor="middle">
        ¿De quién son?
      </T>
      <T x={273} y={222} size={13} bold anchor="middle">
        Se reconoce
      </T>
      <Box x={4} y={238} w={352} h={88} />
      <T x={18} y={260} size={12.5} bold fill={K.blueText}>
        LO QUE SE FIJA UNA VEZ
      </T>
      {[NAVY, "#009fda", SUN].map((c, i) => (
        <circle key={c} cx={28 + i * 16} cy={289} r={11} fill={c} stroke={K.card} strokeWidth={2} />
      ))}
      <T x={44} y={317} size={11.5} fill={K.muted} anchor="middle">
        paleta
      </T>
      <text x={121} y={297} fontSize={22} fontWeight={700} fill={K.fg} textAnchor="middle">
        Aa
      </text>
      <T x={121} y={317} size={11.5} fill={K.muted} anchor="middle">
        dos letras
      </T>
      <rect
        x={187}
        y={277}
        width={24}
        height={24}
        rx={4}
        fill="none"
        stroke={K.fg}
        strokeWidth={2}
      />
      <circle cx={205} cy={295} r={3.5} fill={K.blue} />
      <T x={199} y={317} size={11.5} fill={K.muted} anchor="middle">
        sitio del logo
      </T>
      <Layers x={286} y={275} width={26} height={26} color={K.blue} />
      <T x={299} y={317} size={11.5} fill={K.muted} anchor="middle">
        plantilla base
      </T>
    </Fig>
  );
}

export function DistanciaPieza() {
  return (
    <Fig h={332}>
      <Box x={4} y={4} w={352} h={156} />
      <T x={18} y={26} size={14} bold fill={K.blueText}>
        Afiche: a 3 metros, caminando
      </T>
      <Eye x={26} y={74} width={30} height={30} color={K.fg} />
      <Arrow
        points={[
          [66, 90],
          [218, 90],
        ]}
        color={K.muted}
      />
      <T x={140} y={80} size={14} bold anchor="middle">
        3 m
      </T>
      <T x={140} y={112} size={12.5} fill={K.muted} anchor="middle">
        {["título enorme,", "fecha muy visible"]}
      </T>
      <rect x={232} y={36} width={84} height={114} rx={4} fill={NAVY} />
      <T x={274} y={74} size={19} bold fill="#fff" anchor="middle">
        {["Gran", "vigilia"]}
      </T>
      <rect x={242} y={112} width={64} height={22} rx={4} fill={SUN} />
      <T x={274} y={128} size={12} bold fill={NAVY} anchor="middle">
        20 mar.
      </T>
      <Box x={4} y={170} w={352} h={158} />
      <T x={18} y={192} size={14} bold fill={K.blueText}>
        Redes: a 30 cm, pasando el dedo
      </T>
      <Eye x={26} y={238} width={30} height={30} color={K.fg} />
      <Arrow
        points={[
          [66, 254],
          [128, 254],
        ]}
        color={K.muted}
      />
      <T x={97} y={244} size={13} bold anchor="middle">
        30 cm
      </T>
      <rect x={140} y={204} width={72} height={118} rx={10} fill="#22303f" />
      <rect x={145} y={212} width={62} height={62} fill={NAVY} />
      <T x={176} y={240} size={11} bold fill="#fff" anchor="middle">
        {["¿Vienes a", "orar?"]}
      </T>
      <Bars x={149} y={282} widths={[52, 46, 30]} color="#9cb3c6" />
      <T x={226} y={236} size={12.5} fill={K.muted}>
        {["un solo mensaje;", "el detalle va en", "el texto de abajo"]}
      </T>
    </Fig>
  );
}

export function ErroresAfiche() {
  const list = [
    "Letra ilegible o recargada",
    "Demasiado texto",
    "Logo deformado",
    "Foto pixelada",
    "Sin fecha ni lugar",
  ];
  const dot = (n: number, x: number, y: number) => (
    <>
      <circle cx={x} cy={y} r={11} fill={K.alert} stroke="#fff" strokeWidth={1.5} />
      <T x={x} y={y + 4.5} size={12.5} bold fill="#fff" anchor="middle">
        {String(n)}
      </T>
    </>
  );
  const px = ["#a5cfe4", "#c4622d", "#79a6b8", "#e6d9a0", "#84b080", "#a5866f"];
  return (
    <Fig h={300}>
      <rect x={4} y={4} width={178} height={292} rx={10} fill="#ffe600" />
      <text
        x={93}
        y={40}
        fontSize={23}
        fontFamily="'Brush Script MT', 'Segoe Script', cursive"
        fill="#c4312d"
        textAnchor="middle"
        fontStyle="italic"
      >
        Gran Evento
      </text>
      <Bars
        x={14}
        y={56}
        widths={[156, 150, 158, 146, 154, 158, 140, 152]}
        color="#7a5aa6"
        gap={10}
      />
      <ellipse cx={42} cy={176} rx={28} ry={12} fill="#fff" stroke="#0b7fb5" strokeWidth={3} />
      <T x={42} y={180} size={11} bold fill="#0b7fb5" anchor="middle">
        LOGO
      </T>
      {Array.from({ length: 20 }, (_, i) => (
        <rect
          key={i}
          x={88 + (i % 5) * 16}
          y={148 + Math.floor(i / 5) * 16}
          width={16.4}
          height={16.4}
          fill={px[(i * 7 + Math.floor(i / 5) * 3) % 6]}
        />
      ))}
      <T x={93} y={258} size={14} bold fill="#0b7fb5" anchor="middle">
        ¡¡¡No faltes!!!
      </T>
      {dot(1, 166, 22)}
      {dot(2, 166, 92)}
      {dot(3, 20, 158)}
      {dot(4, 166, 150)}
      {dot(5, 93, 281)}
      {list.map((t, i) => {
        const [a, ...rest] = t.split(" ");
        const words = [a, ...rest];
        const cut = Math.ceil(words.length / 2);
        return (
          <g key={t}>
            {dot(i + 1, 206, 40 + i * 54)}
            <T x={226} y={38 + i * 54} size={13} bold>
              {[words.slice(0, cut).join(" "), words.slice(cut).join(" ")]}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function Capas() {
  const plane = (y: number, fill: string, art: ReactNode) => (
    <g transform={`translate(20 ${y})`}>
      <path d="M44,0 H196 L152,62 H0 Z" fill={fill} stroke="#7c92a8" strokeWidth={1.5} />
      {art}
    </g>
  );
  return (
    <Fig h={318}>
      {plane(236, NAVY, null)}
      {plane(
        164,
        "#ffffffcc",
        <path d="M52,54 L92,20 L112,36 L134,14 L160,46 L154,54 Z" fill="#6f9fb5" />,
      )}
      {plane(92, "#ffffffcc", <path d="M30,46 h84 l12,-17 h-84 Z" fill={SUN} />)}
      {plane(
        20,
        "#ffffffcc",
        <text transform="matrix(1 0 -0.7 1 70 40)" fontSize={24} fontWeight={700} fill={NAVY}>
          Retiro
        </text>,
      )}
      {(
        [
          [50, "4 · Textos", "siempre encima"],
          [122, "3 · Formas", "bloques y botones"],
          [194, "2 · Imágenes", "fotos y logo"],
          [266, "1 · Fondo", "color o textura"],
        ] as const
      ).map(([y, name, idea]) => (
        <g key={name}>
          <path d={`M206,${y} H226`} stroke={K.line} strokeWidth={2} />
          <T x={232} y={y} size={13.5} bold>
            {name}
          </T>
          <T x={232} y={y + 17} size={12} fill={K.muted}>
            {idea}
          </T>
        </g>
      ))}
      <T x={180} y={314} size={12.5} fill={K.muted} anchor="middle">
        Mueves una capa sin dañar las otras.
      </T>
    </Fig>
  );
}

export function Exportar() {
  return (
    <Fig h={234}>
      {(
        [
          ["PNG", FileImage, "Texto y gráficos", "bordes nítidos", "#066a9b"],
          ["JPG", Picture, "Fotos", "pesa menos", "#0e7a75"],
          ["PDF", Printer, "Imprimir", "alta calidad", NAVY],
        ] as const
      ).map(([ext, Icon, use, why, color], i) => {
        const y = 4 + i * 66;
        return (
          <g key={ext}>
            <Box x={4} y={y} w={154} h={56} />
            <Icon x={16} y={y + 17} width={22} height={22} color={K.blue} />
            <T x={46} y={y + 33} size={13} bold>
              {use}
            </T>
            <Arrow
              points={[
                [162, y + 28],
                [192, y + 28],
              ]}
            />
            <Box x={196} y={y} w={160} h={56} fill={color} />
            <T x={214} y={y + 36} size={21} bold fill="#fff">
              {ext}
            </T>
            <T x={268} y={y + 33} size={11.5} fill="#fff">
              {why}
            </T>
          </g>
        );
      })}
      <Download x={62} y={208} width={18} height={18} color={K.muted} />
      <T x={88} y={222} size={12.5} fill={K.muted}>
        Elige el formato antes de descargar
      </T>
    </Fig>
  );
}

export function Medidas() {
  // Todas a la misma escala: 1 unidad = 12 px.
  const s = 1 / 12;
  const items: [string, string, number, number, number, number][] = [
    ["Cuadrada", "1080 × 1080", 1080, 1080, 4, 74],
    ["Vertical", "1080 × 1350", 1080, 1350, 106, 51.5],
    ["Historia", "1080 × 1920", 1080, 1920, 208, 4],
  ];
  return (
    <Fig h={352}>
      {items.map(([name, size, w, h, x, y], i) => (
        <g key={name}>
          <rect
            x={x}
            y={164 - h * s}
            width={w * s}
            height={h * s}
            rx={5}
            fill={[NAVY, "#066a9b", "#0e7a75"][i]}
          />
          <T x={x + 45} y={164 - (h * s) / 2 + 5} size={13} bold fill="#fff" anchor="middle">
            {`${["1:1", "4:5", "9:16"][i]}`}
          </T>
          <T x={x + 45} y={184} size={13} bold anchor="middle">
            {name}
          </T>
          <T x={x + 45} y={201} size={12} fill={K.muted} anchor="middle">
            {size}
          </T>
          <rect x={x} y={y} width={0} height={0} />
        </g>
      ))}
      <rect x={4} y={222} width={106.7} height={60} rx={5} fill="#c4312d" />
      <T x={57} y={257} size={13} bold fill="#fff" anchor="middle">
        16:9
      </T>
      <T x={122} y={246} size={13} bold>
        Miniatura de YouTube
      </T>
      <T x={122} y={264} size={12} fill={K.muted}>
        1280 × 720
      </T>
      <rect
        x={272}
        y={218}
        width={66}
        height={85}
        rx={3}
        fill="#ffffff"
        stroke={K.muted}
        strokeWidth={1.5}
      />
      <Printer x={294} y={244} width={22} height={22} color="#56697f" />
      <T x={305} y={320} size={12} bold anchor="middle">
        Afiche carta
      </T>
      <T x={305} y={336} size={11.5} fill={K.muted} anchor="middle">
        2550 × 3300
      </T>
      <T x={4} y={316} size={12} fill={K.muted}>
        {["Medidas en píxeles. El afiche no está", "a la misma escala que los demás."]}
      </T>
    </Fig>
  );
}
