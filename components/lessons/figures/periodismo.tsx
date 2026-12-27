import {
  CalendarDays,
  FileText,
  HandCoins,
  History,
  Megaphone,
  Mic,
  Newspaper,
  Quote,
  ScrollText,
  Search,
} from "lucide-react";
import { Bust, Plaza } from "./camara";
import { Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const INK = "#102d4d";
const GREY = "#56697f";

/** Hoja blanca: siempre clara, también en modo oscuro. */
function Sheet({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <rect x={x} y={y} width={w} height={h} rx={8} fill="#fff" stroke="#b9c8d5" strokeWidth={1.5} />
  );
}

function Bars({
  x,
  y,
  ws,
  gap = 11,
  h = 5,
  fill = "#b4c2cf",
}: {
  x: number;
  y: number;
  ws: number[];
  gap?: number;
  h?: number;
  fill?: string;
}) {
  return (
    <>
      {ws.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={fill} />
      ))}
    </>
  );
}

export function HechoOpinion() {
  const rows: [string, boolean][] = [
    ["Asistieron 300 personas.", true],
    ["Fue la mejor convención de la historia.", false],
    ["Empezó el viernes a las 6:00 p. m.", true],
    ["Nadie se la podía perder.", false],
    ["Hubo 14 bautismos, según el registro.", true],
  ];
  return (
    <Fig h={318}>
      <Sheet x={4} y={4} w={352} h={210} />
      <T x={18} y={28} size={13.5} bold fill={INK}>
        Borrador de la nota
      </T>
      {rows.map(([t, fact], i) => (
        <g key={t}>
          <rect
            x={14}
            y={40 + i * 34}
            width={332}
            height={28}
            rx={6}
            fill={fact ? "#cfe8f4" : "#ffe3ad"}
          />
          <T x={24} y={59 + i * 34} size={13} fill={INK}>
            {t}
          </T>
          {fact ? null : (
            <path
              d={`M22,${55 + i * 34} H${i === 1 ? 268 : 188}`}
              stroke="#b8452f"
              strokeWidth={2}
            />
          )}
        </g>
      ))}
      <rect x={4} y={228} width={18} height={18} rx={5} fill="#7cc3e2" />
      <T x={30} y={242} size={13} bold>
        Información:
      </T>
      <T x={118} y={242} size={12.5} fill={K.muted}>
        se puede comprobar. Se queda.
      </T>
      <rect x={4} y={256} width={18} height={18} rx={5} fill="#f2b544" />
      <T x={30} y={270} size={13} bold>
        Opinión:
      </T>
      <T x={118} y={270} size={12.5} fill={K.muted}>
        es lo que alguien piensa. Se quita.
      </T>
      <T x={180} y={304} size={12.5} bold fill={K.blueText} anchor="middle">
        La opinión sí cabe si la dice alguien, entre comillas.
      </T>
    </Fig>
  );
}

export function CuatroGeneros() {
  const rows = [
    [Newspaper, "Noticia", ["«14 personas se bautizaron el", "domingo en el río.»"], "#066a9b"],
    [
      Search,
      "Reportaje",
      ["«En tres años se bautizaron 90.", "¿Qué cambió en el barrio?»"],
      "#0b3970",
    ],
    [
      Mic,
      "Entrevista",
      ["«—¿Qué sintió al salir del agua?", "—Paz. No sé decirlo mejor.»"],
      "#0e7a75",
    ],
    [
      ScrollText,
      "Crónica",
      ["«A las cinco, el río todavía estaba", "frío. Marta llegó de primera.»"],
      "#7a5aa6",
    ],
  ] as const;
  return (
    <Fig h={340}>
      <Box x={56} y={4} w={248} h={34} fill={K.blueSoft} />
      <T x={180} y={26} size={13} bold anchor="middle">
        El mismo bautismo, cuatro textos
      </T>
      {rows.map(([Icon, n, t, c], i) => {
        const y = 48 + i * 73;
        return (
          <g key={n}>
            <Box x={4} y={y} w={352} h={65} />
            <rect x={4} y={y} width={92} height={65} rx={12} fill={c} />
            <Icon x={39} y={y + 10} width={22} height={22} color="#fff" />
            <T x={50} y={y + 51} size={13} bold fill="#fff" anchor="middle">
              {n}
            </T>
            <T x={108} y={y + 29} size={13}>
              {[...t]}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function SeisPreguntas() {
  const rows: [string, string, string, string][] = [
    ["Qué", "14 bautismos", "acta", "#066a9b"],
    ["Quién", "la congregación Central", "pastor", "#0b3970"],
    ["Cuándo", "domingo 14 de marzo, 8:00 a. m.", "acta", "#0e7a75"],
    ["Dónde", "en el río, sector El Puente", "pastor", "#7a5aa6"],
    ["Cómo", "después de seis clases", "maestra", "#b8452f"],
    ["Por qué", "", "", "#8a5f00"],
  ];
  return (
    <Fig h={326}>
      <T x={104} y={16} size={11.5} bold fill={K.muted}>
        LO QUE SÉ
      </T>
      <T x={350} y={16} size={11.5} bold fill={K.muted} anchor="end">
        ¿QUIÉN LO DICE?
      </T>
      {rows.map(([q, a, s, c], i) => {
        const y = 24 + i * 43;
        return (
          <g key={q}>
            <Box
              x={4}
              y={y}
              w={352}
              h={37}
              rx={9}
              fill={a ? K.soft : K.alertSoft}
              stroke={a ? undefined : K.alert}
            />
            <rect x={4} y={y} width={88} height={37} rx={9} fill={c} />
            <T x={48} y={y + 24} size={14} bold fill="#fff" anchor="middle">
              {`¿${q}?`}
            </T>
            <T x={104} y={y + 23.5} size={12.5} bold={!a} fill={a ? K.fg : K.alert}>
              {a || "todavía no lo sé: falta preguntar"}
            </T>
            {s ? (
              <T x={346} y={y + 23.5} size={12} bold fill={K.blueText} anchor="end">
                {s}
              </T>
            ) : null}
          </g>
        );
      })}
      <T x={180} y={302} size={12.5} fill={K.muted} anchor="middle">
        {["La casilla vacía te dice a quién llamar", "antes de publicar."]}
      </T>
    </Fig>
  );
}

export function CadenaCifra() {
  const chain: [string, string, string][] = [
    ["Luis", "«como 15»", "#c4622d"],
    ["Ana", "«unos 20»", "#3f7d58"],
    ["Marta", "«¡casi 30!»", "#7a5aa6"],
  ];
  return (
    <Fig h={318}>
      <Sheet x={122} y={4} w={116} h={86} />
      <T x={180} y={24} size={12} bold fill={GREY} anchor="middle">
        REGISTRO
      </T>
      <T x={180} y={60} size={30} bold fill={NAVY} anchor="middle">
        14
      </T>
      <T x={180} y={80} size={12} fill={INK} anchor="middle">
        bautismos
      </T>
      <T x={112} y={40} size={13} bold fill={K.tealText} anchor="end">
        Primaria
      </T>
      <T x={112} y={57} size={12} fill={K.muted} anchor="end">
        lo registró ahí
      </T>
      <Arrow
        points={[
          [134, 94],
          [58, 118],
        ]}
        color={K.muted}
      />
      {chain.map(([n, t, c], i) => {
        const x = 4 + i * 122;
        return (
          <g key={n}>
            <Box x={x} y={122} w={108} h={104} />
            <Bust x={x + 54} y={146} s={0.82} shirt={c} />
            <T x={x + 54} y={215} size={13} bold anchor="middle">
              {t}
            </T>
            {i < 2 ? (
              <Arrow
                points={[
                  [x + 110, 174],
                  [x + 120, 174],
                ]}
                color={K.muted}
              />
            ) : null}
          </g>
        );
      })}
      <T x={180} y={248} size={12.5} bold fill={K.alert} anchor="middle">
        Secundarias: a cada uno se lo contó el anterior
      </T>
      <Box x={4} y={262} w={352} h={50} fill={K.blueSoft} />
      <T x={180} y={283} size={12.5} anchor="middle">
        {["Nadie quiso mentir. Pero si publicas lo de Marta,", "le doblaste la cifra."]}
      </T>
    </Fig>
  );
}

export function BusquedaInversa() {
  return (
    <Fig h={318}>
      <rect x={4} y={4} width={150} height={178} rx={12} fill="#e4ebf1" />
      <rect x={14} y={14} width={130} height={158} rx={10} fill="#fff" stroke="#b9c8d5" />
      <T x={24} y={32} size={11} bold fill={GREY}>
        Muy reenviado
      </T>
      <Photo x={22} y={40} w={114} h={78} id="bi-a">
        <g transform="scale(0.4) translate(-8 0)">
          <Plaza />
        </g>
      </Photo>
      <T x={24} y={138} size={12.5} fill={INK}>
        {["«Así estuvo la", "vigilia anoche»"]}
      </T>
      <Arrow
        points={[
          [160, 92],
          [184, 92],
        ]}
      />
      <Box x={190} y={4} w={166} h={178} />
      <Search x={202} y={14} width={20} height={20} color={K.blue} />
      <T x={230} y={29} size={12.5} bold>
        Buscar la imagen
      </T>
      {[
        ["2023", "página de otro país"],
        ["2024", "un blog"],
        ["ayer", "tu grupo"],
      ].map(([a, b], i) => (
        <g key={a}>
          <rect
            x={200}
            y={44 + i * 45}
            width={146}
            height={38}
            rx={8}
            fill={i ? K.card : K.goldSoft}
            stroke={i ? K.line : K.gold}
            strokeWidth={1.5}
          />
          <T x={210} y={60 + i * 45} size={12.5} bold>
            {a}
          </T>
          <T x={210} y={75 + i * 45} size={12} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
      <Mark x={18} y={206} ok={false} />
      <T x={38} y={211} size={14} bold>
        La foto existe desde hace años
      </T>
      <T x={38} y={230} size={12.5} fill={K.muted}>
        No es de anoche ni de tu iglesia. No se comparte.
      </T>
      <Box x={4} y={246} w={352} h={66} fill={K.blueSoft} />
      <T x={180} y={267} size={12.5} anchor="middle">
        {[
          "Cómo hacerlo en el celular: abre la foto,",
          "tócala con Google Lens y mira en qué otras páginas",
          "aparece y desde qué fecha.",
        ]}
      </T>
    </Fig>
  );
}

export function PartesNoticia() {
  return (
    <Fig h={334}>
      <Sheet x={4} y={4} w={352} h={210} />
      <T x={40} y={34} size={16.5} bold fill={INK}>
        {["120 jóvenes participaron", "en el campamento distrital"]}
      </T>
      <Badge x={22} y={40} n={1} />
      <rect x={34} y={68} width={312} height={56} rx={6} fill="#dff0f8" />
      <T x={42} y={86} size={12.5} fill={INK}>
        {[
          "Jóvenes de nueve congregaciones se reunieron",
          "del 12 al 14 de marzo en la finca El Retiro,",
          "para estudiar la Biblia y orar.",
        ]}
      </T>
      <Badge x={18} y={96} n={2} />
      <Photo x={250} y={134} w={94} h={68} id="pn-a">
        <g transform="scale(0.34) translate(-10 0)">
          <Plaza />
        </g>
      </Photo>
      <Badge x={22} y={148} n={3} />
      <Bars x={42} y={138} ws={[196, 188, 198, 180, 194, 120]} />
      {(
        [
          ["Titular", "corto, con verbo y verdadero"],
          ["Entradilla", "quién, qué, cuándo y dónde"],
          ["Cuerpo", "los detalles, del más al menos importante"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <Badge x={18} y={240 + i * 36} n={i + 1} />
          <T x={40} y={245 + i * 36} size={14} bold>
            {a}
          </T>
          <T x={116} y={245 + i * 36} size={12} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function PiramideInvertida() {
  return (
    <Fig h={312}>
      <path d="M4,4 H356 L298,78 H62 Z" fill="#0b3970" />
      <path d="M66,83 H294 L240,152 H120 Z" fill="#066a9b" />
      <path d="M124,157 H236 L180,228 Z" fill="#8fa3b7" />
      <T x={180} y={32} size={15} bold fill="#fff" anchor="middle">
        Lo esencial
      </T>
      <T x={180} y={52} size={13} fill="#fff" anchor="middle">
        120 jóvenes, campamento, del 12 al 14
      </T>
      <T x={180} y={108} size={14} bold fill="#fff" anchor="middle">
        Detalles
      </T>
      <T x={180} y={127} size={12.5} fill="#fff" anchor="middle">
        temas, invitados
      </T>
      <T x={180} y={177} size={13} bold fill={INK} anchor="middle">
        Extra
      </T>
      <T x={180} y={193} size={12} fill={INK} anchor="middle">
        el menú
      </T>
      <path d="M20,154.5 H340" stroke={K.alert} strokeWidth={2.5} strokeDasharray="7 5" />
      <T x={340} y={174} size={12.5} bold fill={K.alert} anchor="end">
        {["si no cabe,", "corta aquí"]}
      </T>
      <T x={180} y={256} size={13} bold anchor="middle">
        Quien solo lee arriba, ya se enteró
      </T>
      <T x={180} y={275} size={12.5} fill={K.muted} anchor="middle">
        {["Prueba: tapa los últimos párrafos.", "¿Todavía se entiende la noticia?"]}
      </T>
    </Fig>
  );
}

export function CitarBien() {
  return (
    <Fig h={332}>
      <Bust x={40} y={28} s={0.88} shirt="#0e7a75" />
      <Box x={82} y={4} w={274} h={76} fill={K.goldSoft} stroke={K.gold} />
      <T x={96} y={26} size={11.5} bold fill={K.gold}>
        LO QUE DIJO MARTA, EN LA GRABACIÓN
      </T>
      <T x={96} y={47} size={13}>
        {["Aquí empezamos cuatro familias", "y hoy somos treinta."]}
      </T>
      {(
        [
          [
            true,
            "Directa",
            ["«Aquí empezamos cuatro familias y hoy", "somos treinta», contó Marta Díaz."],
          ],
          [
            true,
            "Indirecta",
            ["Marta Díaz explicó que comenzaron", "cuatro familias y ahora son treinta."],
          ],
          [false, "Inventada", ["«Hemos crecido de una forma", "impresionante», dijo Marta Díaz."]],
        ] as [boolean, string, string[]][]
      ).map(([ok, n, t], i) => {
        const y = 94 + i * 70;
        return (
          <g key={n}>
            <Box x={4} y={y} w={352} h={62} fill={ok ? K.blueSoft : K.alertSoft} />
            <Mark x={24} y={y + 31} ok={ok} />
            <T x={46} y={y + 19} size={12.5} bold fill={ok ? K.blueText : K.alert}>
              {n}
            </T>
            <T x={46} y={y + 36} size={12.5}>
              {t}
            </T>
          </g>
        );
      })}
      <T x={180} y={322} size={12.5} bold fill={K.blueText} anchor="middle">
        Entre comillas van sus palabras, no las tuyas.
      </T>
    </Fig>
  );
}

export function ComunicadoPartes() {
  return (
    <Fig h={394}>
      <Sheet x={44} y={4} w={272} h={240} />
      <rect x={58} y={16} width={46} height={26} rx={4} fill="#dbe3ea" />
      <T x={81} y={33} size={10.5} bold fill={GREY} anchor="middle">
        LOGO
      </T>
      <T x={302} y={26} size={11} fill={INK} anchor="end">
        {["Supervisión del Distrito 34", "Santa Marta, 10 de marzo"]}
      </T>
      <rect x={58} y={54} width={244} height={24} rx={4} fill="#dff0f8" />
      <T x={66} y={70} size={12} bold fill={INK}>
        Asunto: cambio de sede
      </T>
      <T x={58} y={98} size={12} fill={INK}>
        {[
          "Apreciados hermanos:",
          "Les informamos que la convención se",
          "realizará en la sede Norte.",
        ]}
      </T>
      <Bars x={58} y={142} ws={[238, 226, 240, 150]} />
      <path
        d="M62,212 q12,-22 20,-4 q6,12 14,-8 q6,10 22,2"
        stroke={NAVY}
        strokeWidth={2}
        fill="none"
      />
      <path d="M58,218 H160" stroke={GREY} />
      <T x={58} y={233} size={11} fill={INK}>
        Nombre y cargo
      </T>
      <Badge x={44} y={28} n={1} />
      <Badge x={44} y={66} n={2} />
      <Badge x={44} y={122} n={3} />
      <Badge x={44} y={210} n={4} />
      {(
        [
          ["Encabezado", "quién lo emite, lugar y fecha"],
          ["Asunto", "de qué se trata, en una línea"],
          ["Cuerpo", "la decisión primero; luego los detalles"],
          ["Firma", "de quien lo autoriza"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <Badge x={18} y={268 + i * 34} n={i + 1} />
          <T x={40} y={273 + i * 34} size={13.5} bold>
            {a}
          </T>
          <T x={128} y={273 + i * 34} size={12} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function QueTexto() {
  const rows = [
    [Megaphone, "Avisar una decisión", "Comunicado", "#b8452f"],
    [CalendarDays, "Contar el mes", "Boletín", "#066a9b"],
    [HandCoins, "Rendir cuentas", "Informe", "#0b3970"],
    [Quote, "Fijar una posición", "Editorial", "#8a5f00"],
    [FileText, "Enseñar un tema", "Artículo", "#0e7a75"],
    [History, "Guardar la historia", "Memoria", "#7a5aa6"],
  ] as const;
  return (
    <Fig h={318}>
      <T x={4} y={18} size={13} bold fill={K.muted}>
        ¿Qué necesitas?
      </T>
      <T x={356} y={18} size={13} bold fill={K.muted} anchor="end">
        Escribe un…
      </T>
      {rows.map(([Icon, need, text, c], i) => {
        const y = 28 + i * 48;
        return (
          <g key={need}>
            <Box x={4} y={y} w={206} h={41} rx={10} />
            <Icon x={14} y={y + 10} width={20} height={20} color={K.blue} />
            <T x={44} y={y + 25.5} size={13}>
              {need}
            </T>
            <Arrow
              points={[
                [214, y + 20],
                [236, y + 20],
              ]}
            />
            <rect x={242} y={y} width={114} height={41} rx={10} fill={c} />
            <T x={299} y={y + 25.5} size={13.5} bold fill="#fff" anchor="middle">
              {text}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function TonoFormal() {
  return (
    <Fig h={300}>
      <Box x={4} y={4} w={352} h={104} fill={K.alertSoft} />
      <Mark x={24} y={24} ok={false} />
      <T x={44} y={29} size={13.5} bold>
        Así se escribe en un chat
      </T>
      <T x={20} y={56} size={13}>
        {[
          "Hola hermanosss!! 🙌🔥 Ojo q el culto del jueves",
          "se pasa pa’l viernes, no falten xfa 😅",
        ]}
      </T>
      <T x={20} y={98} size={12} fill={K.muted}>
        letras repetidas, abreviaturas y emojis
      </T>
      <Arrow
        points={[
          [180, 112],
          [180, 130],
        ]}
      />
      <Box x={4} y={136} w={352} h={122} fill={K.blueSoft} />
      <Mark x={24} y={156} ok />
      <T x={44} y={161} size={13.5} bold>
        Así, en un comunicado
      </T>
      <T x={20} y={188} size={13}>
        {[
          "Apreciados hermanos:",
          "El culto del jueves 11 se realizará el viernes 12",
          "de marzo, a las 7:00 p. m., en el templo.",
        ]}
      </T>
      <T x={20} y={246} size={12} fill={K.muted}>
        saludo, fecha completa, hora y lugar
      </T>
      <T x={180} y={286} size={12.5} bold fill={K.blueText} anchor="middle">
        Formal no es frío: es claro y con respeto.
      </T>
    </Fig>
  );
}

export function BoletinPaginas() {
  const page = (x: number, n: string) => (
    <g key={n}>
      <Sheet x={x} y={4} w={82} h={118} />
      <T x={x + 41} y={142} size={12.5} bold anchor="middle">
        {n}
      </T>
    </g>
  );
  return (
    <Fig h={262}>
      {page(4, "Portada")}
      {page(94, "Noticias")}
      {page(184, "Edificación")}
      {page(274, "Agenda")}
      <rect x={10} y={10} width={70} height={15} rx={2} fill={NAVY} />
      <T x={45} y={21} size={9} bold fill="#fff" anchor="middle">
        BOLETÍN
      </T>
      <Photo x={10} y={29} w={70} h={46} id="bp-a">
        <g transform="scale(0.25)">
          <Plaza />
        </g>
      </Photo>
      <Bars x={10} y={81} ws={[68, 54]} h={7} gap={11} fill="#0b3970" />
      <Bars x={10} y={105} ws={[66, 50]} gap={8} h={4} />
      {[0, 1].map((i) => (
        <g key={i}>
          <rect
            x={100}
            y={12 + i * 54}
            width={30}
            height={30}
            rx={3}
            fill={i ? "#c9d6e2" : "#9fc6dd"}
          />
          <Bars x={134} y={13 + i * 54} ws={[36, 32, 36, 24]} gap={8} h={4} />
          <Bars x={100} y={48 + i * 54} ws={[68]} h={4} />
        </g>
      ))}
      <Bars x={190} y={12} ws={[58]} h={8} fill="#0e7a75" />
      <Bars x={190} y={27} ws={[68, 64, 68, 60, 68, 66, 52, 68, 62, 68, 40]} gap={8} h={4} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={280} y={12 + i * 27} width={20} height={20} rx={3} fill="#ffbd00" />
          <Bars x={305} y={15 + i * 27} ws={[44, 32]} gap={9} h={4} />
        </g>
      ))}
      <Box x={4} y={158} w={352} h={98} />
      {[
        "Mismas secciones, en el mismo orden",
        "Mensual o trimestral, pero cumplido",
        "En PDF, para enviarlo por WhatsApp",
      ].map((t, i) => (
        <g key={t}>
          <Mark x={24} y={180 + i * 27} ok r={9} />
          <T x={42} y={184.5 + i * 27} size={13}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function EditorTrabajo() {
  return (
    <Fig h={318}>
      <T x={4} y={16} size={13.5} bold>
        Lo que entregó Luis
      </T>
      <Sheet x={4} y={24} w={352} h={96} />
      <T x={18} y={54} size={13} fill={INK}>
        {[
          "Yo llegué muy temprano, bien temprano, a eso",
          "de las cinco, y ya habían hermanos cantando",
          "y eso me sorprendió mucho muchísimo.",
        ]}
      </T>
      <path d="M18,50 H33 M171,50 H262 M154,84 H259" stroke="#b8452f" strokeWidth={2} />
      <Arrow
        points={[
          [180, 126],
          [180, 144],
        ]}
      />
      <T x={4} y={164} size={13.5} bold>
        Después de editar
      </T>
      <Sheet x={4} y={172} w={352} h={62} />
      <T x={18} y={197} size={13} fill={INK}>
        {[
          "Llegué muy temprano, a eso de las cinco, y ya",
          "había hermanos cantando. Eso me sorprendió.",
        ]}
      </T>
      {(
        [
          ["Se quitó", "lo repetido"],
          ["Se corrigió", "«habían» por «había»"],
          ["Se respetó", "que Luis lo cuenta él mismo"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <Mark x={16} y={254 + i * 25} ok r={8} />
          <T x={32} y={258.5 + i * 25} size={13} bold>
            {a}
          </T>
          <T x={114} y={258.5 + i * 25} size={12.5} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function VerificacionFinal() {
  const rows: [string, string, string, boolean][] = [
    ["Nombre", "Jhon Pérez", "él escribe «John»", false],
    ["Cifra", "14 bautismos", "registro: 14", true],
    ["Fecha", "domingo 15 de marzo", "calendario: es lunes", false],
    ["Cita bíblica", "Juan 3:61", "la Biblia: es 3:16", false],
    ["Dirección", "calle 10 # 5-20", "igual a la de la web", true],
  ];
  return (
    <Fig h={332}>
      <T x={104} y={16} size={11.5} bold fill={K.muted}>
        ARRIBA, EL TEXTO; ABAJO, LA FUENTE
      </T>
      {rows.map(([k, a, b, ok], i) => {
        const y = 24 + i * 52;
        return (
          <g key={k}>
            <Box x={4} y={y} w={352} h={45} rx={10} fill={ok ? K.soft : K.alertSoft} />
            <T x={14} y={y + 27} size={12.5} bold fill={K.blueText}>
              {k}
            </T>
            <T x={104} y={y + 19} size={13} bold>
              {a}
            </T>
            <T x={104} y={y + 36} size={12.5} fill={K.muted}>
              {b}
            </T>
            <Mark x={336} y={y + 22} ok={ok} />
          </g>
        );
      })}
      <T x={180} y={306} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "Tres errores en un texto que «ya estaba listo».",
          "Con el dedo en cada dato, contra la fuente.",
        ]}
      </T>
    </Fig>
  );
}
