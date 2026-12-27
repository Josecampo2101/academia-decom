import {
  BookOpen,
  Coffee,
  Mic,
  Moon,
  Music,
  Phone,
  Smartphone,
  Sun,
  Sunrise,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { Bust } from "./camara";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const n1 = (n: number) => Math.round(n * 10) / 10;

/** Onda de voz en barras; `amp` da la altura de cada barra. */
function Wave({
  x,
  y,
  amps,
  step = 5,
  color,
}: {
  x: number;
  y: number;
  amps: number[];
  step?: number;
  color: string;
}) {
  return (
    <>
      {amps.map((a, i) => (
        <rect
          key={i}
          x={n1(x + i * step)}
          y={n1(y - a)}
          width={step - 1.8}
          height={n1(a * 2)}
          rx={1.4}
          fill={color}
        />
      ))}
    </>
  );
}

const voice = (n: number, top: number, seed = 1) =>
  Array.from({ length: n }, (_, i) =>
    n1(3 + top * Math.abs(Math.sin((i + seed) * 0.9) * Math.cos((i + seed) * 0.37))),
  );

export function RespirarAbdomen() {
  const body = (cx: number, ok: boolean) => (
    <g key={cx} transform={`translate(${cx} 0)`}>
      <circle cy={34} r={22} fill="#bd8159" />
      <path d="M-23,33 q0,-25 23,-25 t23,25 q-10,-12 -23,-12 t-23,12 Z" fill="#33231c" />
      <rect x={-8} y={52} width={16} height={18} fill="#a86f4c" />
      <path
        d={
          ok
            ? "M-46,190 C-58,160 -40,140 -44,112 C-48,82 -34,70 0,70 C34,70 48,82 44,112 C40,140 58,160 46,190 Z"
            : "M-34,190 C-36,160 -34,150 -46,112 C-54,72 -40,62 0,62 C40,62 54,72 46,112 C34,150 36,160 34,190 Z"
        }
        fill="#9fc6dd"
      />
      <path
        d={
          ok
            ? "M-8,84 q-26,4 -26,44 q0,8 26,4 Z M8,84 q26,4 26,44 q0,8 -26,4 Z"
            : "M-8,80 q-22,2 -24,28 q0,6 24,3 Z M8,80 q22,2 24,28 q0,6 -24,3 Z"
        }
        fill="#e79a8d"
      />
      <path
        d={ok ? "M-40,140 Q0,134 40,140" : "M-36,130 Q0,102 36,130"}
        stroke="#0b3970"
        strokeWidth={4}
        fill="none"
      />
      {ok ? (
        <>
          <Arrow
            points={[
              [-52, 164],
              [-74, 164],
            ]}
            color={K.teal}
          />
          <Arrow
            points={[
              [52, 164],
              [74, 164],
            ]}
            color={K.teal}
          />
        </>
      ) : (
        <>
          <Arrow
            points={[
              [-52, 88],
              [-60, 66],
            ]}
            color={K.alert}
          />
          <Arrow
            points={[
              [52, 88],
              [60, 66],
            ]}
            color={K.alert}
          />
        </>
      )}
    </g>
  );
  return (
    <Fig h={306}>
      <Box x={4} y={4} w={172} h={196} fill={K.alertSoft} />
      <Box x={184} y={4} w={172} h={196} fill={K.blueSoft} />
      {body(90, false)}
      {body(270, true)}
      <Mark x={90} y={220} ok={false} />
      <Mark x={270} y={220} ok />
      <T x={90} y={248} size={13.5} bold anchor="middle">
        Suben los hombros
      </T>
      <T x={90} y={266} size={12.5} fill={K.muted} anchor="middle">
        poco aire, voz temblorosa
      </T>
      <T x={270} y={248} size={13.5} bold anchor="middle">
        Se abre el abdomen
      </T>
      <T x={270} y={266} size={12.5} fill={K.muted} anchor="middle">
        más aire, voz firme
      </T>
      <T x={180} y={298} size={12.5} fill={K.blueText} bold anchor="middle">
        La línea azul es el diafragma: al bajar, entra el aire.
      </T>
    </Fig>
  );
}

export function MelodiaVoz() {
  return (
    <Fig h={312}>
      <Box x={4} y={4} w={352} h={118} fill={K.alertSoft} />
      <Mark x={22} y={24} ok={false} r={10} />
      <T x={40} y={29} size={13.5} bold>
        De corrido
      </T>
      <path d="M20,66 H340" stroke={K.alert} strokeWidth={4} strokeLinecap="round" />
      <T x={180} y={94} size={12.5} anchor="middle">
        estamosinvitadosalcultodeljuevesalassiete
      </T>
      <T x={180} y={112} size={12} fill={K.muted} anchor="middle">
        suena a lista
      </T>
      <Box x={4} y={132} w={352} h={146} fill={K.blueSoft} />
      <Mark x={22} y={152} ok r={10} />
      <T x={40} y={157} size={13.5} bold>
        Con intención
      </T>
      <path
        d="M20,214 C50,214 62,176 92,178 C112,180 122,204 140,206"
        stroke={K.teal}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M182,208 C200,208 212,190 230,192"
        stroke={K.teal}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M270,196 C290,184 306,190 340,212"
        stroke={K.teal}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
      <T x={161} y={206} size={12} bold fill={K.gold} anchor="middle">
        pausa
      </T>
      <T x={250} y={182} size={12} bold fill={K.gold} anchor="middle">
        pausa
      </T>
      <T x={80} y={240} size={12.5} bold anchor="middle">
        Estamos invitados
      </T>
      <T x={206} y={240} size={12.5} anchor="middle">
        este jueves
      </T>
      <T x={306} y={240} size={12.5} bold anchor="middle">
        a las siete
      </T>
      <T x={180} y={266} size={12} fill={K.muted} anchor="middle">
        suena a invitación
      </T>
      <T x={180} y={302} size={12.5} bold fill={K.blueText} anchor="middle">
        La línea muestra cómo sube y baja la voz.
      </T>
    </Fig>
  );
}

export function GuionMarcado() {
  return (
    <Fig h={318}>
      <Box x={4} y={4} w={352} h={156} fill={K.card} stroke={K.line} />
      <T x={18} y={26} size={11.5} bold fill={K.muted}>
        TU HOJA, YA MARCADA
      </T>
      {(
        [
          [50, 18, "Buenas noches."],
          [80, 18, "Hoy queremos"],
          [110, 18, "que este"],
          [140, 18, "de siete a nueve de la noche."],
        ] as const
      ).map(([y, x, t]) => (
        <T key={y} x={x} y={y} size={15}>
          {t}
        </T>
      ))}
      <T x={136} y={50} size={18} bold fill={K.alert}>
        V
      </T>
      <T x={127} y={80} size={15} bold>
        contarte
      </T>
      <path d="M127,85 h65" stroke={K.gold} strokeWidth={3.5} />
      <T x={201} y={81} size={18} bold fill={K.blueText}>
        /
      </T>
      <T x={84} y={110} size={15} bold>
        sábado
      </T>
      <path d="M84,115 h54" stroke={K.gold} strokeWidth={3.5} />
      <T x={145} y={110} size={15}>
        hay vigilia
      </T>
      <T x={229} y={111} size={18} bold fill={K.blueText}>
        /
      </T>
      {(
        [
          ["/", K.blueText, "Pausa", "respira la idea"],
          ["__", K.gold, "Énfasis", "lo que no se puede perder"],
          ["V", K.alert, "Tomar aire", "antes de una frase larga"],
        ] as const
      ).map(([s, c, a, b], i) => (
        <g key={a}>
          <Box x={4} y={172 + i * 42} w={352} h={35} rx={9} />
          <T x={30} y={195 + i * 42} size={18} bold fill={c} anchor="middle">
            {s}
          </T>
          <T x={58} y={194 + i * 42} size={13.5} bold>
            {a}
          </T>
          <T x={146} y={194 + i * 42} size={12.5} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={312} size={12.5} bold fill={K.blueText} anchor="middle">
        Léela dos veces en voz alta antes de grabar.
      </T>
    </Fig>
  );
}

export function TresGuiones() {
  const sheet = (x: number, title: string, use: string[], art: ReactNode) => (
    <g key={title}>
      <rect
        x={x}
        y={4}
        width={112}
        height={150}
        rx={8}
        fill="#fff"
        stroke="#b9c8d5"
        strokeWidth={1.5}
      />
      <g transform={`translate(${x} 4)`}>{art}</g>
      <T x={x + 56} y={178} size={14} bold anchor="middle">
        {title}
      </T>
      <T x={x + 56} y={197} size={12} fill={K.muted} anchor="middle">
        {use}
      </T>
    </g>
  );
  const ink = "#102d4d";
  return (
    <Fig h={244}>
      {sheet(
        4,
        "Literario",
        ["solo el texto,", "para leer"],
        [96, 88, 94, 70, 92, 96, 60, 90, 84].map((w, i) => (
          <rect
            key={i}
            x={10}
            y={16 + i * 14}
            width={w * 0.94}
            height={5}
            rx={2.5}
            fill="#8fa3b7"
          />
        )),
      )}
      {sheet(
        124,
        "Técnico",
        ["control y voz,", "para grabar"],
        <>
          <rect x={6} y={8} width={42} height={17} fill={NAVY} />
          <rect x={50} y={8} width={56} height={17} fill={NAVY} />
          <T x={27} y={20} size={9.5} bold fill="#fff" anchor="middle">
            Control
          </T>
          <T x={78} y={20} size={9.5} bold fill="#fff" anchor="middle">
            Locución
          </T>
          {["música", "baja", "efecto", "sube"].map((t, i) => (
            <g key={t}>
              <T x={9} y={44 + i * 29} size={10} fill="#8f3422">
                {t}
              </T>
              <rect x={52} y={36 + i * 29} width={50} height={4.5} rx={2} fill="#8fa3b7" />
              <rect x={52} y={45 + i * 29} width={38} height={4.5} rx={2} fill="#8fa3b7" />
              <path d={`M6,${56 + i * 29} H106`} stroke="#dbe3ea" />
            </g>
          ))}
        </>,
      )}
      {sheet(
        244,
        "Escaleta",
        ["segmentos y tiempo,", "para ir en vivo"],
        [
          ["Saludo", "1"],
          ["Reflexión", "4"],
          ["Canción", "4"],
          ["Entrevista", "4"],
          ["Avisos", "2"],
        ].map(([a, b], i) => (
          <g key={a}>
            <rect
              x={6}
              y={10 + i * 27}
              width={100}
              height={22}
              rx={4}
              fill={i % 2 ? "#e9eef2" : "#d5e6f0"}
            />
            <T x={12} y={25 + i * 27} size={10.5} fill={ink}>
              {a}
            </T>
            <T x={101} y={25 + i * 27} size={10.5} bold fill={ink} anchor="end">
              {`${b} min`}
            </T>
          </g>
        )),
      )}
      <T x={180} y={236} size={12.5} bold fill={K.blueText} anchor="middle">
        El mismo programa, escrito de tres maneras.
      </T>
    </Fig>
  );
}

export function EscribirOido() {
  const rows: [string, string[]][] = [
    ["1.487 asistentes", ["casi mil quinientas", "personas"]],
    ["19:00 h", ["siete de la noche"]],
    ["(ver dirección en la página)", ["en la calle diez, frente", "al parque"]],
    ["El 12 de marzo.", ["El 12 de marzo. Repito:", "12 de marzo"]],
  ];
  return (
    <Fig h={318}>
      <Box x={4} y={4} w={160} h={38} />
      <BookOpen x={16} y={12} width={22} height={22} color={K.muted} />
      <T x={46} y={28} size={13.5} bold>
        Para leer
      </T>
      <Box x={196} y={4} w={160} h={38} fill={K.blue} />
      <Mic x={208} y={12} width={22} height={22} color="#fff" />
      <T x={238} y={28} size={13.5} bold fill="#fff">
        Para escuchar
      </T>
      {rows.map(([a, b], i) => {
        const y = 52 + i * 62;
        return (
          <g key={a}>
            <Box x={4} y={y} w={160} h={54} />
            <T x={84} y={y + (a.length > 22 ? 23 : 31)} size={12.5} fill={K.muted} anchor="middle">
              {a.length > 22 ? ["(ver dirección", "en la página)"] : a}
            </T>
            <Arrow
              points={[
                [168, y + 27],
                [190, y + 27],
              ]}
            />
            <Box x={196} y={y} w={160} h={54} fill={K.blueSoft} />
            <T x={276} y={y + (b.length > 1 ? 23 : 31)} size={13} bold anchor="middle">
              {b}
            </T>
          </g>
        );
      })}
      <T x={180} y={312} size={12.5} bold fill={K.blueText} anchor="middle">
        El que oye no puede devolverse a mirar.
      </T>
    </Fig>
  );
}

export function PreguntaAbierta() {
  const talk = (y: number, ok: boolean, q: string[], a: string[], note: string) => {
    const h = 30 + a.length * 17;
    return (
      <g key={y}>
        <Mark x={16} y={y + 14} ok={ok} r={10} />
        <T x={34} y={y + 19} size={13.5} bold>
          {ok ? "Pregunta abierta" : "Pregunta cerrada"}
        </T>
        <Mic x={6} y={y + 40} width={20} height={20} color={K.blue} />
        <Box x={34} y={y + 32} w={200} h={36} fill={K.blueSoft} />
        <T x={48} y={y + 55} size={13}>
          {q}
        </T>
        <rect
          x={ok ? 60 : 236}
          y={y + 76}
          width={ok ? 296 : 120}
          height={h - 8}
          rx={12}
          fill={ok ? "#0e7a75" : "#8fa3b7"}
        />
        <T
          x={ok ? 74 : 296}
          y={y + 97}
          size={13}
          fill={ok ? "#fff" : "#102d4d"}
          anchor={ok ? "start" : "middle"}
        >
          {a}
        </T>
        <T x={356} y={y + 76 + h + 8} size={12.5} fill={K.muted} anchor="end">
          {note}
        </T>
      </g>
    );
  };
  return (
    <Fig h={342}>
      {talk(4, false, ["«¿Fue bonito el retiro?»"], ["«Sí.»"], "y se acabó la respuesta")}
      {talk(
        152,
        true,
        ["«¿Qué sintió al llegar?»"],
        [
          "«Yo iba sin ganas, la verdad. Pero",
          "cuando entré, una hermana me llamó",
          "por mi nombre y ahí se me quitó",
          "el miedo…»",
        ],
        "ahora hay una historia",
      )}
    </Fig>
  );
}

export function QuinceMinutos() {
  const parts: [string, number, string][] = [
    ["Cortina y saludo", 1, "#0b3970"],
    ["Versículo y reflexión", 4, "#066a9b"],
    ["Canción", 4, "#7a5aa6"],
    ["Testimonio o entrevista", 4, "#0e7a75"],
    ["Anuncios e invitación", 1, "#b8452f"],
    ["Oración y despedida", 1, "#8a5f00"],
  ];
  let acc = 0;
  const R = 76;
  const pt = (m: number, r: number) => {
    const a = (m / 15) * Math.PI * 2 - Math.PI / 2;
    return `${n1(180 + r * Math.cos(a))},${n1(92 + r * Math.sin(a))}`;
  };
  return (
    <Fig h={376}>
      {parts.map(([name, m, c]) => {
        const a = acc;
        acc += m;
        return (
          <path
            key={name}
            d={`M${pt(a, 40)} L${pt(a, R + 10)} A${R + 10},${R + 10} 0 0 1 ${pt(acc, R + 10)} L${pt(acc, 40)} A40,40 0 0 0 ${pt(a, 40)} Z`}
            fill={c}
            stroke="var(--surface)"
            strokeWidth={2.5}
          />
        );
      })}
      <T x={180} y={94} size={24} bold anchor="middle">
        15
      </T>
      <T x={180} y={112} size={12.5} fill={K.muted} anchor="middle">
        minutos
      </T>
      {parts.map(([name, m, c], i) => {
        const start = parts.slice(0, i).reduce((s, p) => s + p[1], 0);
        return (
          <g key={name}>
            <Box x={4} y={194 + i * 30.5} w={352} h={26} rx={7} />
            <rect x={4} y={194 + i * 30.5} width={48} height={26} rx={7} fill={c} />
            <T x={28} y={211.5 + i * 30.5} size={12.5} bold fill="#fff" anchor="middle">
              {`${start}:00`}
            </T>
            <T x={64} y={211.5 + i * 30.5} size={13}>
              {name}
            </T>
            <T x={346} y={211.5 + i * 30.5} size={12.5} bold fill={K.muted} anchor="end">
              {`${m} min`}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function CuartoGrabar() {
  return (
    <Fig h={286}>
      <Box x={4} y={4} w={172} h={176} fill={K.alertSoft} />
      <rect x={16} y={16} width={148} height={152} fill="none" stroke={K.muted} strokeWidth={5} />
      <circle cx={70} cy={104} r={10} fill="#bd8159" />
      <polyline
        points="78,98 160,44 118,20 20,84 60,164 160,108"
        fill="none"
        stroke={K.alert}
        strokeWidth={2.5}
        strokeDasharray="6 4"
      />
      <Arrow
        points={[
          [150, 114],
          [160, 108],
        ]}
        color={K.alert}
      />
      <Box x={184} y={4} w={172} h={176} fill={K.blueSoft} />
      <rect x={210} y={32} width={120} height={120} fill="none" stroke={K.muted} strokeWidth={5} />
      <path
        d="M216,38 q7,7 14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t14,0 t10,0 v14 h-108 Z"
        fill="#7a5aa6"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={308}
          y={62 + i * 16}
          width={16}
          height={13}
          rx={3}
          fill={["#0b4f86", "#c4622d", "#3f7d58", "#b08a2e", "#56697f"][i]}
        />
      ))}
      <rect x={218} y={130} width={36} height={16} rx={7} fill="#c4622d" />
      <rect x={258} y={130} width={36} height={16} rx={7} fill="#0e7a75" />
      <circle cx={252} cy={98} r={10} fill="#bd8159" />
      <Mic x={270} y={86} width={22} height={22} color={K.blue} />
      <Arrow
        points={[
          [250, 86],
          [246, 58],
        ]}
        color={K.teal}
      />
      <Mark x={90} y={200} ok={false} />
      <Mark x={270} y={200} ok />
      <T x={90} y={228} size={13.5} bold anchor="middle">
        Sala grande y vacía
      </T>
      <T x={90} y={246} size={12.5} fill={K.muted} anchor="middle">
        la voz rebota: eco
      </T>
      <T x={270} y={228} size={13.5} bold anchor="middle">
        Cuarto pequeño, con tela
      </T>
      <T x={270} y={246} size={12.5} fill={K.muted} anchor="middle">
        cortina, ropa y cojines
      </T>
      <T x={180} y={276} size={12.5} bold fill={K.blueText} anchor="middle">
        Los dos, vistos desde arriba. Aplaude: ¿retumba?
      </T>
    </Fig>
  );
}

export function DobleGrabacion() {
  const person = (x: number, name: string, c: string) => (
    <g>
      <Box x={x} y={4} w={124} h={128} />
      <Bust x={x + 62} y={38} s={1.1} shirt={c} />
      <T x={x + 62} y={124} size={13} bold anchor="middle">
        {name}
      </T>
    </g>
  );
  return (
    <Fig h={332}>
      {person(4, "Tú", "#0b4f86")}
      {person(232, "Invitado", "#0e7a75")}
      <Phone x={169} y={28} width={22} height={22} color={K.muted} />
      <path d="M134,64 H226" stroke={K.muted} strokeWidth={2.5} strokeDasharray="6 5" />
      <T x={180} y={86} size={12} fill={K.muted} anchor="middle">
        {["por llamada,", "solo para oírse"]}
      </T>
      <Arrow
        points={[
          [66, 136],
          [66, 156],
        ]}
      />
      <Arrow
        points={[
          [294, 136],
          [294, 156],
        ]}
        color={K.teal}
      />
      <Box x={4} y={160} w={124} h={74} fill={K.blueSoft} />
      <Box x={232} y={160} w={124} h={74} fill={K.blueSoft} />
      <Mic x={14} y={170} width={18} height={18} color={K.blue} />
      <Smartphone x={242} y={170} width={18} height={18} color={K.teal} />
      <T x={38} y={184} size={12.5} bold>
        tu micrófono
      </T>
      <T x={264} y={184} size={12.5} bold>
        su celular
      </T>
      <Wave x={16} y={212} amps={voice(20, 12, 2)} color="#066a9b" />
      <Wave x={244} y={212} amps={voice(20, 12, 7)} color="#0e7a75" />
      <Arrow
        points={[
          [132, 212],
          [150, 244],
        ]}
      />
      <Arrow
        points={[
          [228, 212],
          [210, 244],
        ]}
        color={K.teal}
      />
      <T x={236} y={252} size={12} fill={K.muted}>
        envía el archivo
      </T>
      <Box x={80} y={262} w={200} h={36} fill={K.blue} />
      <T x={180} y={285} size={13} bold fill="#fff" anchor="middle">
        Se juntan en el editor
      </T>
      <T x={180} y={320} size={12.5} bold fill={K.blueText} anchor="middle">
        Una palmada al empezar ayuda a emparejarlas.
      </T>
    </Fig>
  );
}

export function LimpiarVoz() {
  const seg = (
    x: number,
    w: number,
    label: string,
    kind: 0 | 1 | 2 | 3,
    y: number,
    seed: number,
  ) => (
    <g key={`${x}-${y}`}>
      {kind === 0 ? (
        <Wave x={x + 3} y={y} amps={voice(Math.floor((w - 6) / 5), 17, seed)} color="#066a9b" />
      ) : null}
      {kind === 1 ? (
        <>
          <rect x={x} y={y - 24} width={w} height={48} rx={6} fill={K.alertSoft} />
          <Wave x={x + 5} y={y} amps={voice(Math.floor((w - 10) / 5), 10, seed)} color="#b8452f" />
        </>
      ) : null}
      {kind === 2 ? (
        <rect x={x} y={y - 24} width={w} height={48} rx={6} fill={K.alertSoft} />
      ) : null}
      {kind === 3 ? <Wave x={x + 3} y={y} amps={[2, 3, 2.5, 2]} color="#e08a00" /> : null}
      <T
        x={x + w / 2}
        y={y + 40}
        size={12}
        bold={kind > 0}
        fill={kind === 1 || kind === 2 ? K.alert : kind === 3 ? K.gold : K.fg}
        anchor="middle"
      >
        {label}
      </T>
    </g>
  );
  return (
    <Fig h={302}>
      <T x={4} y={16} size={13.5} bold>
        Como se grabó
      </T>
      <Box x={4} y={26} w={352} h={82} />
      {seg(12, 72, "Dios nos", 0, 58, 1)}
      {seg(88, 36, "ehhh", 1, 58, 4)}
      {seg(128, 24, "aire", 3, 58, 2)}
      {seg(156, 66, "ayudó", 0, 58, 5)}
      {seg(226, 60, "6 segundos", 2, 58, 1)}
      {seg(290, 60, "mucho", 0, 58, 9)}
      <Arrow
        points={[
          [180, 114],
          [180, 134],
        ]}
      />
      <T x={4} y={154} size={13.5} bold>
        Editado
      </T>
      <Box x={4} y={164} w={352} h={82} fill={K.blueSoft} />
      {seg(44, 72, "Dios nos", 0, 196, 1)}
      {seg(122, 24, "aire", 3, 196, 2)}
      {seg(152, 66, "ayudó", 0, 196, 5)}
      {seg(224, 30, "pausa", 0, 196, 0)}
      {seg(258, 60, "mucho", 0, 196, 9)}
      <T x={180} y={272} size={12.5} bold fill={K.blueText} anchor="middle">
        {["La respiración y una pausa corta se quedan:", "sin ellas la voz suena a robot."]}
      </T>
    </Fig>
  );
}

export function QuienEscucha() {
  const rows = [
    [Sunrise, "4 a 6 a. m.", "Van para el trabajo", "devocional de 5 minutos", "#7a5aa6"],
    [Coffee, "8 a 11 a. m.", "Están en la casa", "enseñanza, música", "#8a5f00"],
    [Sun, "12 a 2 p. m.", "Hora de almuerzo", "noticias cortas", "#b8452f"],
    [Moon, "7 a 9 p. m.", "La familia reunida", "testimonios, entrevista", "#0b3970"],
  ] as const;
  return (
    <Fig h={308}>
      {rows.map(([Icon, h, who, what, c], i) => {
        const y = 4 + i * 66;
        return (
          <g key={h}>
            <Box x={4} y={y} w={352} h={58} />
            <rect x={4} y={y} width={112} height={58} rx={12} fill={c} />
            <Icon x={49} y={y + 7} width={22} height={22} color="#fff" />
            <T x={60} y={y + 47} size={13} bold fill="#fff" anchor="middle">
              {h}
            </T>
            <T x={130} y={y + 24} size={14} bold>
              {who}
            </T>
            <T x={130} y={y + 43} size={12.5} fill={K.muted}>
              {what}
            </T>
          </g>
        );
      })}
      <T x={180} y={282} size={12.5} fill={K.muted} anchor="middle">
        {["Es un ejemplo. Pregunta en tu congregación", "a qué hora escuchan ellos."]}
      </T>
    </Fig>
  );
}

export function ParrillaRadio() {
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  const cell = (d: number, r: number, t: string[], c: string) => (
    <g key={`${d}-${r}`}>
      <rect x={54 + d * 43.2} y={34 + r * 50} width={40} height={44} rx={6} fill={c} />
      <T x={74 + d * 43.2} y={54 + r * 50} size={10} bold fill="#fff" anchor="middle">
        {t}
      </T>
    </g>
  );
  return (
    <Fig h={328}>
      {days.map((d, i) => (
        <T key={i} x={74 + i * 43.2} y={22} size={13} bold fill={K.blueText} anchor="middle">
          {d}
        </T>
      ))}
      {["5 a. m.", "12 m.", "7 p. m."].map((h, r) => (
        <g key={h}>
          <T x={46} y={61 + r * 50} size={12} bold anchor="end">
            {h}
          </T>
          {days.map((_, d) => (
            <rect
              key={d}
              x={54 + d * 43.2}
              y={34 + r * 50}
              width={40}
              height={44}
              rx={6}
              fill={K.soft}
            />
          ))}
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((d) => cell(d, 0, ["Devo-", "cional"], "#7a5aa6"))}
      {cell(2, 1, ["Ense-", "ñanza"], "#8a5f00")}
      {cell(4, 1, ["Noti-", "cias"], "#b8452f")}
      {cell(1, 2, ["Testi-", "monio"], "#0e7a75")}
      {cell(5, 2, ["Entre-", "vista"], "#066a9b")}
      <T x={4} y={208} size={13.5} bold>
        Y por dentro, cada programa suena igual:
      </T>
      {(
        [
          [4, 60, "Cortina", "#0b3970"],
          [66, 84, "Segmento 1", "#8fa3b7"],
          [152, 22, "", "#e08a00"],
          [176, 84, "Segmento 2", "#8fa3b7"],
          [262, 22, "", "#e08a00"],
          [286, 70, "Cortina", "#0b3970"],
        ] as const
      ).map(([x, w, t, c], i) => (
        <g key={i}>
          <rect x={x} y={218} width={w} height={36} rx={5} fill={c} />
          {t ? (
            <T
              x={x + w / 2}
              y={241}
              size={11.5}
              bold
              fill={c === "#8fa3b7" ? "#102d4d" : "#fff"}
              anchor="middle"
            >
              {t}
            </T>
          ) : null}
        </g>
      ))}
      <path d="M163,256 V268 H273 V256" stroke={K.gold} strokeWidth={2.5} fill="none" />
      <T x={218} y={286} size={12.5} bold fill={K.gold} anchor="middle">
        separadores
      </T>
      <T x={180} y={316} size={12.5} fill={K.muted} anchor="middle">
        La identificación dice el programa y la congregación.
      </T>
    </Fig>
  );
}

export function RutaPiloto() {
  const steps = [
    ["Ficha", "nombre, público"],
    ["Guion técnico", "completo"],
    ["Grabar", "cada segmento"],
    ["Editar", "limpiar y ordenar"],
    ["Mezclar", "con la cortina"],
    ["Escuchar todo", "sin parar"],
    ["Corregir", "lo que anotaste"],
    ["Exportar", "WAV y MP3"],
    ["Probar", "con tres oyentes"],
  ];
  return (
    <Fig h={330}>
      {steps.map(([a, b], i) => {
        const r = Math.floor(i / 3);
        const c = r % 2 ? 2 - (i % 3) : i % 3;
        const x = 4 + c * 124;
        const y = 4 + r * 98;
        const last = i % 3 === 2;
        const dir = r % 2 ? -1 : 1;
        const key = i === 5;
        return (
          <g key={a}>
            <Box
              x={x}
              y={y}
              w={104}
              h={76}
              fill={key ? K.goldSoft : K.soft}
              stroke={key ? K.gold : undefined}
            />
            <Badge x={x + 52} y={y + 18} n={i + 1} />
            <T x={x + 52} y={y + 49} size={12.5} bold anchor="middle">
              {a}
            </T>
            <T x={x + 52} y={y + 66} size={10.5} fill={K.muted} anchor="middle">
              {b}
            </T>
            {i === 8 ? null : last ? (
              <Arrow
                points={[
                  [x + 52, y + 79],
                  [x + 52, y + 94],
                ]}
              />
            ) : (
              <Arrow
                points={
                  dir > 0
                    ? [
                        [x + 107, y + 38],
                        [x + 121, y + 38],
                      ]
                    : [
                        [x - 3, y + 38],
                        [x - 17, y + 38],
                      ]
                }
              />
            )}
          </g>
        );
      })}
      <T x={180} y={302} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "El paso 6 es el que más se salta la gente.",
          "Escúchalo de principio a fin, con audífonos.",
        ]}
      </T>
    </Fig>
  );
}

export function DondeSeDistrajo() {
  const marks: [string, number, string][] = [
    ["Ana", 6.2, "#0b4f86"],
    ["Luis", 6.8, "#c4622d"],
    ["Marta", 6.5, "#3f7d58"],
  ];
  const X = (m: number) => n1(14 + (m / 15) * 332);
  return (
    <Fig h={316}>
      {marks.map(([n, m, c], i) => (
        <g key={n}>
          <T x={4} y={24 + i * 34} size={13.5} bold>
            {n}
          </T>
          <path
            d={`M58,${20 + i * 34} H346`}
            stroke={K.line}
            strokeWidth={3}
            strokeDasharray="2 6"
          />
          <circle cx={X(m)} cy={20 + i * 34} r={11} fill={c} />
          <Users x={X(m) - 7} y={13 + i * 34} width={14} height={14} color="#fff" />
        </g>
      ))}
      <rect
        x={X(6)}
        y={4}
        width={n1(X(7) - X(6))}
        height={190}
        rx={6}
        fill="#e08a00"
        opacity={0.22}
      />
      <Box x={4} y={112} w={352} h={82} />
      <Wave
        x={14}
        y={138}
        step={5.5}
        amps={Array.from({ length: 60 }, (_, i) => n1(i > 22 && i < 28 ? 13 : 3 + (i % 3)))}
        color="#7a5aa6"
      />
      <Wave x={14} y={172} step={5.5} amps={voice(60, 13, 3)} color="#066a9b" />
      <T x={14} y={212} size={12} fill={K.muted}>
        minuto 0
      </T>
      <T x={X(6.5)} y={212} size={12.5} bold fill={K.gold} anchor="middle">
        6
      </T>
      <T x={346} y={212} size={12} fill={K.muted} anchor="end">
        15
      </T>
      <T x={180} y={240} size={13.5} bold anchor="middle">
        Los tres se perdieron en el minuto 6
      </T>
      <T x={180} y={260} size={12.5} fill={K.muted} anchor="middle">
        {[
          "Ahí la música (morado) sube y tapa la voz (azul).",
          "Se baja unos 3 dB y se vuelve a exportar.",
        ]}
      </T>
      <T x={180} y={304} size={12.5} bold fill={K.blueText} anchor="middle">
        Si uno se distrae, es él. Si son tres, es el programa.
      </T>
    </Fig>
  );
}
