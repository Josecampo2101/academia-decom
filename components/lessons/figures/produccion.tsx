import {
  Camera,
  ClipboardList,
  Clapperboard,
  DoorOpen,
  House,
  Mic,
  Music,
  Palette,
  Scissors,
  Send,
  Smile,
  Sun,
} from "lucide-react";
import { Bust } from "./camara";
import { Photo } from "./fotografia";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const SKY = "#c9d6e2";

export function FasesProduccion() {
  const rows = [
    [ClipboardList, "Preproducción", "planear", "sale: guion, permisos y horario", "#0b3970"],
    [Camera, "Producción", "grabar", "sale: tomas y registro", "#066a9b"],
    [Scissors, "Posproducción", "editar y finalizar", "sale: el video terminado", "#0e7a75"],
    [Send, "Distribución", "publicar y evaluar", "sale: gente que lo vio y lecciones", "#8a5f00"],
  ] as const;
  return (
    <Fig h={332}>
      {rows.map(([Icon, name, verb, out, c], i) => {
        const y = 4 + i * 84;
        return (
          <g key={name}>
            <Box x={4} y={y} w={352} h={66} />
            <rect x={4} y={y} width={62} height={66} rx={12} fill={c} />
            <Icon x={22} y={y + 20} width={26} height={26} color="#fff" />
            <T x={80} y={y + 24} size={15} bold>
              {name}
            </T>
            <T x={344} y={y + 24} size={12.5} fill={K.muted} anchor="end">
              {verb}
            </T>
            <T x={80} y={y + 48} size={13}>
              {out}
            </T>
            {i < 3 ? (
              <Arrow
                points={[
                  [35, y + 67],
                  [35, y + 81],
                ]}
                color={K.muted}
              />
            ) : null}
          </g>
        );
      })}
    </Fig>
  );
}

export function ConceptoCreativo() {
  return (
    <Fig h={318}>
      <Photo x={4} y={4} w={352} h={122} id="cc-a">
        <rect width={352} height={122} fill="#22303f" />
        <path d="M150,16 H202 V122 H150 Z" fill="#ffe2a3" />
        <path d="M202,16 L240,2 V122 H202 Z" fill="#7a4f33" />
        <path
          d="M150,122 L96,122 L150,96 Z M202,122 H262 L202,100 Z"
          fill="#ffe2a3"
          opacity={0.35}
        />
        <g transform="translate(176 66) scale(0.72)">
          <Bust x={0} y={0} />
        </g>
      </Photo>
      <Box x={4} y={136} w={352} h={42} fill={K.blue} />
      <T x={180} y={162} size={13.5} bold fill="#fff" anchor="middle">
        «Una familia que abre la puerta»
      </T>
      <Arrow
        points={[
          [90, 180],
          [90, 196],
        ]}
      />
      <Arrow
        points={[
          [270, 180],
          [270, 196],
        ]}
      />
      {(
        [
          [Smile, "Tono", "cercano, sin afán"],
          [Palette, "Colores", "cálidos, luz amarilla"],
          [Music, "Música", "suave, con guitarra"],
          [DoorOpen, "Planos", "puertas y abrazos"],
        ] as const
      ).map(([Icon, a, b], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 200 + Math.floor(i / 2) * 60;
        return (
          <g key={a}>
            <Box x={x} y={y} w={172} h={52} />
            <Icon x={x + 12} y={y + 15} width={22} height={22} color={K.blue} />
            <T x={x + 44} y={y + 22} size={13.5} bold>
              {a}
            </T>
            <T x={x + 44} y={y + 40} size={12.5} fill={K.muted}>
              {b}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function OrdenRodaje() {
  const T1 = "#066a9b";
  const C1 = "#b8452f";
  const story: [number, string][] = [
    [1, C1],
    [2, T1],
    [3, C1],
    [4, T1],
    [5, C1],
    [6, T1],
  ];
  const chip = (n: number, c: string, x: number, y: number) => (
    <g key={`${n}-${y}`}>
      <rect x={x} y={y} width={50} height={44} rx={8} fill={c} />
      <T x={x + 25} y={y + 29} size={18} bold fill="#fff" anchor="middle">
        {String(n)}
      </T>
    </g>
  );
  return (
    <Fig h={318}>
      <T x={4} y={18} size={14} bold>
        Como lo ve la gente
      </T>
      {story.map(([n, c], i) => chip(n, c, 4 + i * 60.4, 28))}
      <T x={4} y={92} size={12.5} fill={K.muted}>
        casa, templo, casa, templo, casa, templo
      </T>
      <Arrow
        points={[
          [180, 102],
          [180, 122],
        ]}
      />
      <T x={4} y={142} size={14} bold>
        Como se graba
      </T>
      <Box x={4} y={152} w={172} h={112} />
      <Box x={184} y={152} w={172} h={112} />
      <House x={14} y={162} width={20} height={20} color={K.alert} />
      <T x={42} y={177} size={13} bold>
        En la casa
      </T>
      {[1, 3, 5].map((n, i) => chip(n, C1, 13 + i * 53, 190))}
      <Sun x={194} y={162} width={20} height={20} color={K.gold} />
      <T x={222} y={177} size={13} bold>
        En el templo
      </T>
      {[2, 4, 6].map((n, i) => chip(n, T1, 193 + i * 53, 190))}
      <T x={90} y={253} size={12.5} fill={K.muted} anchor="middle">
        sábado, 8:00 a. m.
      </T>
      <T x={270} y={253} size={12.5} fill={K.muted} anchor="middle">
        sábado, 2:00 p. m.
      </T>
      <T x={180} y={290} size={13} bold fill={K.blueText} anchor="middle">
        {["Un solo viaje en lugar de cinco.", "El orden se arma al editar."]}
      </T>
    </Fig>
  );
}

export function DiaGrabacion() {
  const rows: [string, string, string, number][] = [
    ["1:00", "Llegar y montar", "cámara, luz, micrófono", 0],
    ["1:40", "Probar luz y audio", "grabar un minuto y escucharlo", 0],
    ["2:00", "Repasar el plan", "todo el equipo, cinco minutos", 0],
    ["2:10", "Tomas imprescindibles", "sin estas no hay video", 1],
    ["3:30", "Tomas de apoyo", "manos, Biblia, fachada", 0],
    ["4:15", "Copiar y recoger", "revisar que todo se grabó", 0],
  ];
  return (
    <Fig h={352}>
      <path d="M72,24 V304" stroke={K.line} strokeWidth={4} />
      {rows.map(([h, a, b, key], i) => {
        const y = 4 + i * 53;
        return (
          <g key={h}>
            <T x={52} y={y + 27} size={14} bold fill={K.blueText} anchor="end">
              {h}
            </T>
            <circle cx={72} cy={y + 22} r={key ? 10 : 7} fill={key ? K.gold : K.blue} />
            <Box
              x={92}
              y={y}
              w={264}
              h={46}
              fill={key ? K.goldSoft : K.soft}
              stroke={key ? K.gold : undefined}
            />
            <T x={106} y={y + 20} size={13.5} bold>
              {a}
            </T>
            <T x={106} y={y + 37} size={12.5} fill={K.muted}>
              {b}
            </T>
          </g>
        );
      })}
      <T x={180} y={342} size={12.5} fill={K.muted} anchor="middle">
        Horario de ejemplo para una tarde de grabación.
      </T>
    </Fig>
  );
}

export function DirigirPersona() {
  const col = (y: number, ok: boolean, lines: string[][]) => (
    <g key={y}>
      <Box x={4} y={y} w={352} h={152} fill={ok ? K.blueSoft : K.alertSoft} />
      <Mark x={24} y={y + 20} ok={ok} />
      <T x={44} y={y + 25} size={14} bold>
        {ok ? "Le da confianza" : "Lo pone más nervioso"}
      </T>
      {lines.map((l, i) => (
        <g key={i}>
          <rect
            x={16}
            y={y + 40 + i * 53}
            width={236}
            height={46}
            rx={12}
            fill="#fff"
            stroke="#b9c8d5"
          />
          <path d={`M250,${y + 56 + i * 53} l14,7 l-14,7 Z`} fill="#fff" />
          <T x={28} y={y + 59 + i * 53} size={12.5} fill="#102d4d">
            {l}
          </T>
        </g>
      ))}
      <Bust x={308} y={y + 62} s={1.25} shirt={ok ? "#0e7a75" : "#7a5aa6"} />
      <path
        d={ok ? `M301,${y + 71} q7,7 14,0` : `M301,${y + 74} q7,-6 14,0`}
        stroke="#33231c"
        strokeWidth={2}
        fill="none"
      />
      {ok ? null : <path d={`M333,${y + 40} q6,9 0,12 q-6,-3 0,-12`} fill="#4aa3cf" />}
    </g>
  );
  return (
    <Fig h={324}>
      {col(4, false, [
        ["«Actúe natural.", "¡No mire la cámara! ¡Acción!»"],
        ["«Otra vez, le quedó mal.", "Hágale más rápido.»"],
      ])}
      {col(166, true, [
        ["«Cuéntemelo a mí, como si", "estuviéramos en la sala.»"],
        ["«Si se equivoca no pasa nada:", "paramos y seguimos.»"],
      ])}
    </Fig>
  );
}

export function RegistroTomas() {
  const rows: [string, string, boolean][] = [
    ["1", "pasó una moto", false],
    ["2", "se trabó al final", false],
    ["3", "limpia y tranquila", true],
  ];
  return (
    <Fig h={330}>
      <T x={4} y={16} size={13.5} bold>
        Una toma bien grabada
      </T>
      <rect x={4} y={26} width={56} height={48} rx={8} fill="#8fa3b7" />
      <rect x={64} y={26} width={232} height={48} rx={8} fill="#066a9b" />
      <rect x={300} y={26} width={56} height={48} rx={8} fill="#8fa3b7" />
      <T x={32} y={55} size={13} bold fill="#102d4d" anchor="middle">
        5 s
      </T>
      <T x={180} y={55} size={14} bold fill="#fff" anchor="middle">
        lo que se dice
      </T>
      <T x={328} y={55} size={13} bold fill="#102d4d" anchor="middle">
        5 s
      </T>
      <T x={180} y={94} size={12.5} fill={K.muted} anchor="middle">
        Los segundos de los lados sirven para cortar cómodo.
      </T>
      <Box x={4} y={110} w={352} h={166} fill={K.card} stroke={K.line} />
      <path d="M4,122 a12,12 0 0 1 12,-12 H344 a12,12 0 0 1 12,12 V142 H4 Z" fill={NAVY} />
      <Clapperboard x={14} y={116} width={20} height={20} color="#fff" />
      <T x={42} y={131} size={13} bold fill="#fff">
        Registro · Testimonio, plano medio
      </T>
      {rows.map(([n, note, ok], i) => (
        <g key={n}>
          {ok ? (
            <rect x={5} y={144 + i * 44} width={350} height={43} rx={8} fill={K.blueSoft} />
          ) : null}
          <T x={18} y={171 + i * 44} size={13.5} bold>
            {`Toma ${n}`}
          </T>
          <T x={88} y={171 + i * 44} size={13} fill={ok ? K.fg : K.muted}>
            {note}
          </T>
          <Mark x={336} y={166 + i * 44} ok={ok} />
        </g>
      ))}
      <T x={180} y={298} size={12.5} fill={K.muted} anchor="middle">
        {["Con esta hoja, el editor abre la toma 3", "y no pierde tiempo viendo las demás."]}
      </T>
    </Fig>
  );
}

export function BrutoFino() {
  const pal = ["#0b3970", "#066a9b", "#0e7a75", "#7a5aa6", "#b8452f", "#8a5f00"];
  const bar = (y: number, ws: number[], cs: number[], h = 40) => {
    let x = 4;
    return ws.map((w, i) => {
      const el = (
        <rect
          key={i}
          x={x}
          y={y}
          width={w - 2}
          height={h}
          rx={4}
          fill={cs[i] < 0 ? "#8fa3b7" : pal[cs[i]]}
        />
      );
      x += w;
      return el;
    });
  };
  return (
    <Fig h={322}>
      <T x={4} y={18} size={14} bold>
        Todo lo grabado
      </T>
      <T x={356} y={18} size={13} fill={K.muted} anchor="end">
        40 min
      </T>
      {bar(
        28,
        [30, 22, 34, 26, 30, 24, 36, 28, 26, 32, 34, 30],
        [-1, 3, -1, 0, -1, 2, -1, -1, 1, -1, 4, -1],
      )}
      <Arrow
        points={[
          [60, 74],
          [60, 92],
        ]}
      />
      <T x={78} y={89} size={12.5} fill={K.muted}>
        escoger las buenas y ponerlas en orden
      </T>
      <T x={4} y={118} size={14} bold>
        Corte bruto
      </T>
      <T x={356} y={118} size={13} fill={K.muted} anchor="end">
        6 min
      </T>
      {bar(128, [48, 44, 42, 46, 44], [0, 1, 2, 3, 4])}
      <Arrow
        points={[
          [60, 174],
          [60, 192],
        ]}
      />
      <T x={78} y={189} size={12.5} fill={K.muted}>
        quitar lo que sobra y ajustar el ritmo
      </T>
      <T x={4} y={218} size={14} bold>
        Corte fino
      </T>
      <T x={356} y={218} size={13} fill={K.muted} anchor="end">
        3 min
      </T>
      {bar(228, [28, 22, 26, 18, 28], [0, 1, 2, 3, 4])}
      <T x={180} y={294} size={12.5} fill={K.muted} anchor="middle">
        {["Los colores son las tomas buenas; el gris, lo que no se usa.", "Tiempos de ejemplo."]}
      </T>
    </Fig>
  );
}

export function TaparCorte() {
  const talk = (shift: number) => (
    <>
      <rect width={108} height={72} fill={SKY} />
      <Bust x={54 + shift} y={34} s={0.85} shirt="#7a5aa6" />
    </>
  );
  const hands = (
    <>
      <rect width={108} height={72} fill="#9a7552" />
      <rect x={22} y={20} width={64} height={42} rx={3} fill="#22303f" />
      <path d="M26,23 h27 v35 h-27 Z M55,23 h27 v35 h-27 Z" fill="#f4efe4" />
      <path
        d="M4,72 q14,-28 38,-26 q8,2 2,9 l-16,17 Z M104,72 q-14,-28 -38,-26 q-8,2 -2,9 l16,17 Z"
        fill="#bd8159"
      />
    </>
  );
  const strip = (y: number, id: string, cover: boolean) => (
    <g key={id}>
      <Photo x={4} y={y} w={108} h={72} id={`${id}1`}>
        {talk(-12)}
      </Photo>
      <Photo x={126} y={y} w={108} h={72} id={`${id}2`}>
        {cover ? hands : talk(14)}
      </Photo>
      <Photo x={248} y={y} w={108} h={72} id={`${id}3`}>
        {talk(14)}
      </Photo>
    </g>
  );
  return (
    <Fig h={318}>
      <Mark x={14} y={14} ok={false} r={10} />
      <T x={32} y={19} size={13.5} bold>
        La persona salta de un lado a otro
      </T>
      {strip(30, "tc-a", false)}
      <path d="M119,28 V106" stroke={K.alert} strokeWidth={3} strokeDasharray="5 4" />
      <T x={119} y={122} size={12.5} bold fill={K.alert} anchor="middle">
        aquí se quitó una frase
      </T>
      <Mark x={14} y={148} ok r={10} />
      <T x={32} y={153} size={13.5} bold>
        Unas manos sobre la Biblia tapan el salto
      </T>
      {strip(164, "tc-b", true)}
      <Mic x={4} y={248} width={20} height={20} color={K.teal} />
      <rect x={30} y={248} width={326} height={20} rx={6} fill="#0e7a75" />
      <T x={193} y={262} size={12} bold fill="#fff" anchor="middle">
        la voz sigue sin parar
      </T>
      <T x={180} y={290} size={12.5} fill={K.muted} anchor="middle">
        {["Tapa el corte, pero no cambies el sentido", "de lo que la persona dijo."]}
      </T>
    </Fig>
  );
}

export function TiposVideo() {
  const rows: [string, string, string][] = [
    ["Institucional", "«Somos una iglesia que sirve…»", "#0b3970"],
    ["Promocional", "«¿Ya separaste el 14 de marzo?»", "#b8452f"],
    ["Informativo", "«80 jóvenes fueron al campamento»", "#066a9b"],
    ["Evangelístico", "«¿Te has sentido solo?»", "#0e7a75"],
    ["Testimonial", "«Antes de ese campamento, yo…»", "#7a5aa6"],
    ["Educativo", "«Tres pasos para armar la carpa»", "#8a5f00"],
  ];
  return (
    <Fig h={330}>
      <Box x={60} y={4} w={240} h={34} fill={K.blueSoft} />
      <T x={180} y={26} size={13} bold anchor="middle">
        El mismo campamento, seis videos
      </T>
      {rows.map(([n, t, c], i) => {
        const y = 48 + i * 46;
        return (
          <g key={n}>
            <Box x={4} y={y} w={352} h={39} rx={9} />
            <path
              d={`M4,${y + 9} a9,9 0 0 1 9,-9 H112 V${y + 39} H13 a9,9 0 0 1 -9,-9 Z`}
              fill={c}
            />
            <T x={58} y={y + 24.5} size={12.5} bold fill="#fff" anchor="middle">
              {n}
            </T>
            <T x={122} y={y + 24.5} size={12.5}>
              {t}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function ContarSinExagerar() {
  const rows: [string[], string[]][] = [
    [
      ["12 personas nos", "visitaron ese día"],
      ["«¡Una multitud", "llenó el templo!»"],
    ],
    [
      ["La cámara muestra", "lo que pasó ahí"],
      ["Poner llanto de", "otra reunión"],
    ],
    [
      ["«Dios nos sostuvo»,", "dice la familia"],
      ["«Gracias a nuestro", "equipo…»"],
    ],
  ];
  return (
    <Fig h={286}>
      <Mark x={18} y={16} ok />
      <T x={36} y={21} size={14} bold>
        Lo que pasó
      </T>
      <Mark x={198} y={16} ok={false} />
      <T x={216} y={21} size={14} bold>
        Lo que no
      </T>
      {rows.map(([a, b], i) => (
        <g key={i}>
          <Box x={4} y={38 + i * 68} w={172} h={60} fill={K.blueSoft} />
          <T x={90} y={63 + i * 68} size={13} anchor="middle">
            {a}
          </T>
          <Box x={184} y={38 + i * 68} w={172} h={60} fill={K.alertSoft} />
          <T x={270} y={63 + i * 68} size={13} anchor="middle">
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={262} size={12.5} bold fill={K.blueText} anchor="middle">
        {["El protagonista es lo que Dios hace,", "no la producción."]}
      </T>
    </Fig>
  );
}

export function CuatroErrores() {
  return (
    <Fig h={376}>
      <Photo x={4} y={4} w={352} h={184} id="ce-a">
        <rect width={352} height={184} fill="#5d6b7a" />
        <rect x={230} y={0} width={122} height={184} fill="#f7fbff" />
        <g transform="translate(150 74)">
          <Bust x={0} y={0} s={1.9} shirt="#152230" hair="#0d141b" />
          <circle r={32} fill="#1a2430" opacity={0.72} />
        </g>
        <rect x={14} y={136} width={196} height={34} fill={NAVY} />
        <T x={24} y={158} size={15} bold fill="#fff">
          Vijilia de jovenes
        </T>
        <rect x={236} y={136} width={104} height={34} rx={6} fill="#ffbd00" />
        <T x={288} y={158} size={13} bold fill={NAVY} anchor="middle">
          ¡Te espero!
        </T>
        <Music x={312} y={14} width={24} height={24} color="#33485f" />
      </Photo>
      <Badge x={106} y={48} n={1} />
      <Badge x={214} y={136} n={2} />
      <Badge x={336} y={136} n={3} />
      <Badge x={304} y={34} n={4} />
      {(
        [
          ["Técnica", "la cara quedó oscura"],
          ["Técnica", "dos errores: Vigilia, jóvenes"],
          ["Comunicativa", "no dice qué día ni dónde"],
          ["Ética", "la canción no tiene permiso"],
        ] as const
      ).map(([a, b], i) => (
        <g key={i}>
          <Badge x={18} y={212 + i * 38} n={i + 1} />
          <T x={40} y={217 + i * 38} size={13.5} bold>
            {a}
          </T>
          <T x={142} y={217 + i * 38} size={13} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={366} size={12.5} bold fill={K.blueText} anchor="middle">
        Falta la narrativa: esa se revisa viéndolo completo.
      </T>
    </Fig>
  );
}

function ThumbBad() {
  return (
    <>
      <rect width={160} height={90} fill="#6f7f8f" />
      <Bust x={132} y={52} s={0.6} />
      <T x={8} y={18} size={8.5} fill="#dfe6ee">
        {[
          "Predicación del culto dominical de la",
          "mañana del día 15 de marzo a cargo",
          "del pastor invitado, tema: la oración",
          "en familia, parte 1, serie de marzo",
        ]}
      </T>
    </>
  );
}

function ThumbGood() {
  return (
    <>
      <rect width={160} height={90} fill={NAVY} />
      <circle cx={132} cy={46} r={42} fill="#009fda" />
      <Bust x={132} y={42} s={1.15} shirt="#ffbd00" />
      <T x={10} y={40} size={20} bold fill="#fff">
        {["Orar en", "familia"]}
      </T>
    </>
  );
}

export function Miniatura() {
  const col = (x: number, ok: boolean) => (
    <g key={x}>
      <Photo x={x} y={4} w={172} h={97} id={`mi-${x}`}>
        <g transform="scale(1.075)">{ok ? <ThumbGood /> : <ThumbBad />}</g>
      </Photo>
      <T x={x + 86} y={126} size={12.5} fill={K.muted} anchor="middle">
        así se ve en la lista
      </T>
      <Photo x={x + 46} y={136} w={80} h={45} id={`mj-${x}`}>
        <g transform="scale(0.5)">{ok ? <ThumbGood /> : <ThumbBad />}</g>
      </Photo>
      <Mark x={x + 86} y={204} ok={ok} />
      <T x={x + 86} y={234} size={13.5} bold anchor="middle">
        {ok ? "Se entiende" : "No se lee nada"}
      </T>
      <T x={x + 86} y={252} size={12.5} fill={K.muted} anchor="middle">
        {ok ? "tres palabras y un rostro" : "texto pequeño y largo"}
      </T>
    </g>
  );
  return (
    <Fig h={286}>
      {col(4, false)}
      {col(184, true)}
      <T x={180} y={278} size={12.5} bold fill={K.blueText} anchor="middle">
        Tamaño: 1280 × 720 píxeles
      </T>
    </Fig>
  );
}

export function PruebaPublico() {
  return (
    <Fig h={318}>
      <Photo x={4} y={4} w={150} h={96} id="pp-a">
        <rect width={150} height={96} fill={SKY} />
        <Bust x={75} y={40} s={1} />
        <rect x={0} y={62} width={150} height={24} fill="#b8452f" />
        <T x={75} y={79} size={13.5} bold fill="#fff" anchor="middle">
          Save the date
        </T>
      </Photo>
      <Arrow
        points={[
          [160, 52],
          [186, 52],
        ]}
      />
      {[
        ["«¿Eso qué quiere decir?»", 8],
        ["«Yo lo pasé de largo.»", 56],
      ].map(([t, y]) => (
        <g key={t as string}>
          <Box x={192} y={y as number} w={164} h={40} />
          <T x={274} y={(y as number) + 25} size={12.5} anchor="middle">
            {t as string}
          </T>
        </g>
      ))}
      <Arrow
        points={[
          [274, 102],
          [274, 118],
          [180, 118],
          [180, 134],
        ]}
        color={K.teal}
      />
      <Photo x={105} y={140} w={150} h={96} id="pp-b">
        <rect width={150} height={96} fill={SKY} />
        <Bust x={75} y={40} s={1} />
        <rect x={0} y={62} width={150} height={24} fill="#0e7a75" />
        <T x={75} y={79} size={13.5} bold fill="#fff" anchor="middle">
          Aparta la fecha
        </T>
      </Photo>
      <Mark x={255} y={140} ok />
      <T x={180} y={262} size={13} bold anchor="middle">
        Pregunta sin explicar antes:
      </T>
      <T x={180} y={281} size={12.5} fill={K.muted} anchor="middle">
        {[
          "«¿Qué entendiste?», «¿qué harías después de verlo?»",
          "Si toca explicarlo, hay que cambiarlo.",
        ]}
      </T>
    </Fig>
  );
}
