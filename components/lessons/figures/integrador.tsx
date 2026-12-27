import {
  ChartColumn,
  Eye,
  FileText,
  FolderCheck,
  GraduationCap,
  KeyRound,
  MessageCircle,
  Palette,
  ShieldCheck,
  Stamp,
  Users,
  Wrench,
} from "lucide-react";
import { Arrow, Box, Fig, K, Mark, T } from "./kit";
import { Per } from "./liderazgo";

const NAVY = "#0b3970";
const INK = "#102d4d";
const n1 = (n: number) => Math.round(n * 10) / 10;

export function CuatroFuentes() {
  const items = [
    [MessageCircle, "Conversar", "con el pastor", "«queremos llegar al barrio»"],
    [Eye, "Mirar", "los medios de hoy", "el audio del culto falla"],
    [ChartColumn, "Revisar", "los datos", "se van a los 10 minutos"],
    [Users, "Preguntar", "a cinco hermanos", "«no se entiende la prédica»"],
  ] as const;
  return (
    <Fig h={318}>
      {items.map(([Icon, a, b, c], i) => (
        <g key={a}>
          <Box x={4} y={4 + i * 52} w={352} h={45} rx={10} />
          <circle
            cx={30}
            cy={26.5 + i * 52}
            r={17}
            fill={["#066a9b", "#7a5aa6", "#0e7a75", "#b8452f"][i]}
          />
          <Icon x={20} y={16.5 + i * 52} width={20} height={20} color="#fff" />
          <T x={58} y={23 + i * 52} size={13.5} bold>
            {a}
          </T>
          <T x={58} y={40 + i * 52} size={12} fill={K.muted}>
            {b}
          </T>
          <T x={346} y={31 + i * 52} size={12.5} anchor="end">
            {c}
          </T>
        </g>
      ))}
      <Arrow
        points={[
          [180, 213],
          [180, 230],
        ]}
      />
      <Box x={4} y={234} w={352} h={44} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={261} size={13.5} bold anchor="middle">
        Tres de cuatro señalan el audio
      </T>
      <T x={180} y={304} size={12.5} bold fill={K.blueText} anchor="middle">
        El proyecto sale de ahí, no de tus ganas.
      </T>
    </Fig>
  );
}

export function EmbudoProblema() {
  const rows: [string[], string, string, number][] = [
    [["«Mejorar la comunicación»"], "¿cuál?, ¿de quién?", "#56697f", 352],
    [["«Mejorar la transmisión»"], "¿qué tiene de malo?", "#066a9b", 316],
    [
      ["«La transmisión pierde el 60 % de", "la audiencia por fallas de audio»"],
      "esto sí se puede resolver",
      "#0e7a75",
      280,
    ],
  ];
  return (
    <Fig h={300}>
      {rows.map(([t, q, c, w], i) => {
        const x = (360 - w) / 2;
        const y = 4 + i * 82;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={i === 2 ? 64 : 50} rx={12} fill={c} />
            <T
              x={180}
              y={y + (i === 2 ? 28 : 31)}
              size={i === 2 ? 13 : 14}
              bold
              fill="#fff"
              anchor="middle"
            >
              {t}
            </T>
            <T
              x={180}
              y={y + (i === 2 ? 84 : 70)}
              size={12.5}
              bold={i === 2}
              fill={i === 2 ? K.tealText : K.muted}
              anchor="middle"
            >
              {i === 2 ? q : `↓ ${q}`}
            </T>
          </g>
        );
      })}
      <T x={180} y={288} size={12.5} bold fill={K.blueText} anchor="middle">
        Dice qué falla, cuánto y por qué.
      </T>
    </Fig>
  );
}

export function AlcanceDentro() {
  return (
    <Fig h={318}>
      <Box x={4} y={4} w={352} h={44} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={31} size={13.5} bold anchor="middle">
        Objetivo: que la prédica se entienda en vivo
      </T>
      <rect
        x={4}
        y={58}
        width={210}
        height={178}
        rx={14}
        fill={K.blueSoft}
        stroke={K.teal}
        strokeWidth={2.5}
      />
      <T x={18} y={82} size={13.5} bold fill={K.tealText}>
        Adentro
      </T>
      {[
        "mezcla aparte para el vivo",
        "dos operadores formados",
        "manual de una página",
        "medir la retención",
      ].map((t, i) => (
        <g key={t}>
          <Mark x={28} y={102 + i * 32} ok r={9} />
          <T x={44} y={106.5 + i * 32} size={12.5}>
            {t}
          </T>
        </g>
      ))}
      <T x={228} y={82} size={13.5} bold fill={K.alert}>
        Afuera
      </T>
      {["cámaras nuevas", "cambiar OBS", "abrir TikTok"].map((t, i) => (
        <g key={t}>
          <Mark x={238} y={102 + i * 32} ok={false} r={9} />
          <T x={254} y={106.5 + i * 32} size={12.5}>
            {t}
          </T>
        </g>
      ))}
      <T x={228} y={206} size={12} fill={K.muted}>
        {["buenas ideas,", "para otro proyecto"]}
      </T>
      <T x={180} y={262} size={13} bold anchor="middle">
        Todo lo de adentro cabe en 10 semanas
      </T>
      <T x={180} y={282} size={12.5} fill={K.muted} anchor="middle">
        {["Si a mitad de camino alguien pide algo más,", "muéstrale este dibujo."]}
      </T>
    </Fig>
  );
}

export function DiezSemanas() {
  const rows: [string, number, number, string][] = [
    ["Diagnóstico", 1, 2, "#56697f"],
    ["Diseño", 3, 4, "#066a9b"],
    ["Producción", 5, 8, "#0e7a75"],
    ["Presentación", 9, 9, "#7a5aa6"],
    ["Entrega", 10, 10, "#8a5f00"],
  ];
  const U = 25.4;
  const X = (w: number) => n1(102 + (w - 1) * U);
  return (
    <Fig h={296}>
      {Array.from({ length: 10 }, (_, i) => (
        <T key={i} x={X(i + 1) + U / 2} y={18} size={12.5} bold fill={K.muted} anchor="middle">
          {String(i + 1)}
        </T>
      ))}
      {rows.map(([n, a, b, c], i) => {
        const y = 28 + i * 34;
        return (
          <g key={n}>
            <rect x={102} y={y} width={254} height={28} rx={6} fill={K.soft} />
            <T x={4} y={y + 19} size={13} bold>
              {n}
            </T>
            <rect x={X(a) + 1} y={y} width={n1((b - a + 1) * U - 2)} height={28} rx={6} fill={c} />
          </g>
        );
      })}
      {[6, 8].map((w) => (
        <g key={w}>
          <path
            d={`M${X(w) + U / 2},24 V204`}
            stroke={K.gold}
            strokeWidth={2.5}
            strokeDasharray="5 4"
          />
          <circle cx={X(w) + U / 2} cy={212} r={8} fill={K.gold} />
        </g>
      ))}
      <T x={X(6) - 4} y={217} size={12.5} bold fill={K.gold} anchor="end">
        revisiones con tu coordinación
      </T>
      <Box x={4} y={232} w={352} h={58} fill={K.blueSoft} />
      <T x={180} y={255} size={12.5} anchor="middle">
        {["Es un ejemplo. Lo fijo son las revisiones", "de las semanas 6 y 8."]}
      </T>
    </Fig>
  );
}

export function HiloObjetivos() {
  const rows: [string[], string[], string[]][] = [
    [
      ["Que se entienda", "la prédica"],
      ["mezcla aparte", "para el vivo"],
      ["retención:", "18 % a 25 %"],
    ],
    [
      ["Formar dos", "operadores"],
      ["tres talleres", "de OBS"],
      ["2 operan", "solos"],
    ],
    [["Animar a la", "congregación"], [], []],
  ];
  const X = [4, 128, 252];
  return (
    <Fig h={312}>
      {["Objetivo", "Actividad", "Indicador"].map((t, i) => (
        <T key={t} x={X[i] + 52} y={18} size={13} bold fill={K.muted} anchor="middle">
          {t}
        </T>
      ))}
      {rows.map((r, i) => {
        const y = 30 + i * 74;
        const bad = !r[1].length;
        return (
          <g key={i}>
            {r.map((t, k) => (
              <g key={k}>
                <Box
                  x={X[k]}
                  y={y}
                  w={104}
                  h={60}
                  fill={t.length ? (k === 2 ? K.blueSoft : K.soft) : K.alertSoft}
                  stroke={t.length ? undefined : K.alert}
                />
                {t.length ? (
                  <T x={X[k] + 52} y={y + 27} size={12} bold={k === 0} anchor="middle">
                    {t}
                  </T>
                ) : (
                  <T x={X[k] + 52} y={y + 38} size={22} bold fill={K.alert} anchor="middle">
                    ?
                  </T>
                )}
                {k < 2 ? (
                  <Arrow
                    points={[
                      [X[k] + 107, y + 30],
                      [X[k] + 121, y + 30],
                    ]}
                    color={bad ? K.alert : K.teal}
                  />
                ) : null}
              </g>
            ))}
          </g>
        );
      })}
      <T x={180} y={274} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "El tercero suena bien, pero nadie sabe qué hacer",
          "ni cómo saber si se logró. Se cambia o se quita.",
        ]}
      </T>
    </Fig>
  );
}

export function CuatroSellos() {
  const rows: [string, string, typeof Stamp, string][] = [
    ["Datos", "iguales a la ficha oficial", FileText, "#066a9b"],
    ["Identidad", "logo, colores y letra", Palette, "#7a5aa6"],
    ["Permisos", "imágenes y música", ShieldCheck, "#0e7a75"],
    ["Aprobación", "de quien corresponde", Stamp, "#8a5f00"],
  ];
  return (
    <Fig h={308}>
      <T x={180} y={16} size={13} bold anchor="middle">
        Una pieza lista pasa por cuatro sellos
      </T>
      {rows.map(([a, b, Icon, c], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 28 + Math.floor(i / 2) * 104;
        const pend = i === 3;
        return (
          <g key={a}>
            <Box
              x={x}
              y={y}
              w={172}
              h={96}
              stroke={pend ? K.gold : undefined}
              fill={pend ? K.goldSoft : K.soft}
            />
            <circle
              cx={x + 34}
              cy={y + 34}
              r={21}
              fill="none"
              stroke={c}
              strokeWidth={3}
              strokeDasharray={pend ? "5 4" : undefined}
            />
            <Icon x={x + 23} y={y + 23} width={22} height={22} color={c} />
            <T x={x + 66} y={y + 32} size={14} bold>
              {a}
            </T>
            <T x={x + 66} y={y + 50} size={12} bold fill={pend ? K.gold : K.tealText}>
              {pend ? "falta" : "listo"}
            </T>
            <T x={x + 86} y={y + 82} size={12.5} fill={K.muted} anchor="middle">
              {b}
            </T>
          </g>
        );
      })}
      <Mark x={24} y={256} ok={false} />
      <T x={44} y={261} size={13.5} bold>
        Es viernes por la noche y falta uno
      </T>
      <T x={44} y={281} size={12.5} fill={K.muted}>
        {["No se publica todavía. Por eso se pide", "la aprobación con días de anticipación."]}
      </T>
    </Fig>
  );
}

export function HojaBitacora() {
  const rows: [string, string[]][] = [
    ["Qué hicimos", ["Grabamos dos testimonios"]],
    ["Qué costó", ["El ruido de la calle"]],
    ["Qué decidimos", ["Grabar los demás el sábado temprano"]],
    ["Qué falta", ["Autorización de una de las familias"]],
  ];
  return (
    <Fig h={312}>
      <rect
        x={24}
        y={4}
        width={312}
        height={222}
        rx={8}
        fill="#fff"
        stroke="#b9c8d5"
        strokeWidth={1.5}
      />
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} cx={24} cy={24 + i * 30} r={5} fill="#8fa3b7" />
      ))}
      <T x={48} y={30} size={14} bold fill={NAVY}>
        Semana 6 · 12 de abril
      </T>
      {rows.map(([a, b], i) => (
        <g key={a}>
          {i === 3 ? (
            <rect x={40} y={40 + i * 45} width={288} height={42} rx={6} fill="#ffe9b8" />
          ) : null}
          <T x={48} y={56 + i * 45} size={12} bold fill="#066a9b">
            {a}
          </T>
          <T x={48} y={74 + i * 45} size={13} fill={INK}>
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={252} size={13} bold anchor="middle">
        Cinco minutos cada semana
      </T>
      <T x={180} y={272} size={12.5} fill={K.muted} anchor="middle">
        {["Lo amarillo se resolvió antes de publicar", "porque quedó escrito a tiempo."]}
      </T>
    </Fig>
  );
}

export function QuincePresentar() {
  const parts: [string, number, string][] = [
    ["La necesidad", 2, "#56697f"],
    ["La propuesta", 2, "#066a9b"],
    ["El proceso", 2, "#7a5aa6"],
    ["Los productos", 5, "#0e7a75"],
    ["Los resultados", 2, "#8a5f00"],
    ["Lo que aprendiste", 2, "#b8452f"],
  ];
  const U = 352 / 15;
  let acc = 0;
  return (
    <Fig h={316}>
      <T x={4} y={16} size={13} bold>
        15 minutos para presentar
      </T>
      {parts.map(([n, m, c]) => {
        const s = acc;
        acc += m;
        return (
          <g key={n}>
            <rect x={n1(4 + s * U)} y={26} width={n1(m * U - 2)} height={42} rx={5} fill={c} />
            <T x={n1(4 + (s + m / 2) * U)} y={52} size={13} bold fill="#fff" anchor="middle">
              {`${m}’`}
            </T>
          </g>
        );
      })}
      {parts.map(([n, m, c], i) => {
        const hot = i === 3;
        return (
          <g key={n}>
            <Box
              x={4}
              y={80 + i * 31}
              w={352}
              h={26}
              rx={7}
              fill={hot ? K.blueSoft : K.soft}
              stroke={hot ? K.teal : undefined}
            />
            <rect x={4} y={80 + i * 31} width={10} height={26} rx={4} fill={c} />
            <T x={26} y={97.5 + i * 31} size={13} bold={hot}>
              {n}
            </T>
            <T x={346} y={97.5 + i * 31} size={12.5} fill={K.muted} anchor="end">
              {hot ? "muéstralos funcionando" : `${m} min`}
            </T>
          </g>
        );
      })}
      <T x={180} y={288} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Después, 10 minutos de preguntas.", "El reparto es un ejemplo: ensáyalo con reloj."]}
      </T>
    </Fig>
  );
}

export function ResponderJurado() {
  return (
    <Fig h={318}>
      <Per x={34} y={36} c="#066a9b" r={16} />
      <Box x={64} y={10} w={292} h={50} />
      <T x={78} y={31} size={13} bold>
        {["«¿Por qué WhatsApp y no afiches?»"]}
      </T>
      <T x={78} y={49} size={12.5} fill={K.muted}>
        pregunta el jurado
      </T>
      <Box x={4} y={74} w={352} h={70} fill={K.alertSoft} />
      <Mark x={24} y={94} ok={false} r={10} />
      <T x={42} y={99} size={13} bold>
        Desde el gusto
      </T>
      <T x={42} y={123} size={13}>
        «Porque me parece mejor y es más rápido.»
      </T>
      <Box x={4} y={154} w={352} h={122} fill={K.blueSoft} />
      <Mark x={24} y={174} ok r={10} />
      <T x={42} y={179} size={13} bold>
        Desde el diagnóstico
      </T>
      <T x={42} y={203} size={13}>
        {[
          "«Preguntamos a 40 personas: 31 se enteran por",
          "WhatsApp y 4 por la cartelera. Por eso hicimos",
          "un mensaje corto y solo dos afiches.»",
        ]}
      </T>
      <T x={42} y={264} size={12} bold fill={K.tealText}>
        dato + decisión + resultado
      </T>
      <T x={180} y={302} size={12.5} bold fill={K.blueText} anchor="middle">
        Si no lo sabes, dilo: «eso no lo medimos».
      </T>
    </Fig>
  );
}

export function CuatroMiradas() {
  const items = [
    [Wrench, "Técnica", ["¿Se oye, se ve y", "funciona bien?"], "#066a9b"],
    [MessageCircle, "Comunicativa", ["¿Se entiende y le", "sirve a su público?"], "#7a5aa6"],
    [Users, "Organizativa", ["¿Hubo equipo, plan", "y cronograma?"], "#8a5f00"],
    [ShieldCheck, "Ética", ["¿Es fiel a la doctrina", "y cuida a la gente?"], "#0e7a75"],
  ] as const;
  return (
    <Fig h={284}>
      {items.map(([Icon, a, b, c], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 118;
        return (
          <g key={a}>
            <Box x={x} y={y} w={172} h={110} />
            <rect x={x} y={y} width={172} height={40} rx={12} fill={c} />
            <Icon x={x + 12} y={y + 9} width={22} height={22} color="#fff" />
            <T x={x + 44} y={y + 25.5} size={14} bold fill="#fff">
              {a}
            </T>
            <T x={x + 86} y={y + 68} size={13} anchor="middle">
              {[...b]}
            </T>
          </g>
        );
      })}
      <T x={180} y={256} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Un video hermoso con la foto de un niño sin", "permiso no pasa la cuarta."]}
      </T>
    </Fig>
  );
}

export function MirarAtras() {
  const rows: [string, string[], string, boolean][] = [
    ["Salió bien", ["Los dos operadores ya trabajan solos"], "practicaron cada domingo", true],
    ["No salió", ["El manual llegó dos semanas tarde"], "lo dejamos para el final", false],
  ];
  return (
    <Fig h={306}>
      {rows.map(([a, b, c, ok], i) => {
        const y = 4 + i * 92;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={84} fill={ok ? K.blueSoft : K.alertSoft} />
            <Mark x={24} y={y + 21} ok={ok} />
            <T x={44} y={y + 26} size={14} bold>
              {a}
            </T>
            <T x={18} y={y + 49} size={13}>
              {b}
            </T>
            <T x={18} y={y + 70} size={12.5} bold fill={ok ? K.tealText : K.alert}>
              {`¿Por qué? ${c}`}
            </T>
          </g>
        );
      })}
      <Arrow
        points={[
          [180, 184],
          [180, 202],
        ]}
        color={K.gold}
      />
      <Box x={4} y={206} w={352} h={62} fill={K.goldSoft} stroke={K.gold} />
      <GraduationCap x={16} y={224} width={26} height={26} color={K.gold} />
      <T x={54} y={230} size={13.5} bold>
        La próxima vez
      </T>
      <T x={54} y={250} size={13}>
        el manual se escribe mientras se aprende
      </T>
      <T x={180} y={294} size={12.5} bold fill={K.blueText} anchor="middle">
        El «por qué» es lo que te hace mejor servidor.
      </T>
    </Fig>
  );
}

export function QueQueda() {
  const col = (x: number, ok: boolean) => (
    <g key={x}>
      <Box x={x} y={26} w={172} h={176} fill={ok ? K.blueSoft : K.alertSoft} />
      {ok ? (
        <>
          <Per x={x + 58} y={72} c="#c4622d" r={17} />
          <Per x={x + 114} y={72} c="#7a5aa6" r={17} />
          {["un manual", "dos operadores", "Marta responde"].map((t, i) => (
            <g key={t}>
              <Mark x={x + 30} y={124 + i * 26} ok r={8} />
              <T x={x + 46} y={128.5 + i * 26} size={13}>
                {t}
              </T>
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x={x + 36} y={62} width={100} height={46} rx={6} fill="#22303f" />
          <T x={x + 86} y={90} size={12.5} bold fill="#fff" anchor="middle">
            sin señal
          </T>
          <T x={x + 86} y={138} size={13} anchor="middle">
            {["«Eso lo manejaba él.", "Nadie más sabe", "prender esto.»"]}
          </T>
        </>
      )}
    </g>
  );
  return (
    <Fig h={292}>
      <T x={180} y={16} size={13} bold anchor="middle">
        Terminó el proyecto y tú ya no estás
      </T>
      {col(4, false)}
      {col(184, true)}
      <Mark x={90} y={222} ok={false} />
      <Mark x={270} y={222} ok />
      <T x={180} y={258} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Escribe quién sigue, con qué y hasta cuándo.", "Y entrégaselo al pastor en persona."]}
      </T>
    </Fig>
  );
}

export function CajaEntrega() {
  return (
    <Fig h={300}>
      <path d="M4,50 V20 a14,14 0 0 1 14,-14 H124 l22,26 V50 Z" fill={K.blue} />
      <rect
        x={4}
        y={30}
        width={352}
        height={180}
        rx={14}
        fill={K.card}
        stroke={K.blue}
        strokeWidth={2}
      />
      <rect
        x={4}
        y={30}
        width={352}
        height={180}
        rx={14}
        fill={K.blueSoft}
        stroke={K.blue}
        strokeWidth={2}
      />
      <T x={20} y={22} size={12} bold fill="#fff">
        Proyecto-audio
      </T>
      {(
        [
          ["Expediente", "corregido"],
          ["Archivos", "que se editan"],
          ["Manual", "para quien sigue"],
          ["Permisos", "de imagen y música"],
        ] as const
      ).map(([a, b], i) => {
        const x = 18 + (i % 2) * 166;
        const y = 48 + Math.floor(i / 2) * 78;
        return (
          <g key={a}>
            <rect x={x} y={y} width={158} height={68} rx={10} fill={K.card} stroke={K.line} />
            <FolderCheck x={x + 12} y={y + 22} width={24} height={24} color={K.teal} />
            <T x={x + 46} y={y + 31} size={13.5} bold>
              {a}
            </T>
            <T x={x + 46} y={y + 49} size={11.5} fill={K.muted}>
              {b}
            </T>
          </g>
        );
      })}
      <Box x={4} y={220} w={352} h={48} fill={K.alertSoft} />
      <KeyRound x={16} y={232} width={24} height={24} color={K.alert} />
      <T x={52} y={240} size={13.5} bold>
        Las claves no van en la carpeta
      </T>
      <T x={52} y={258} size={12.5} fill={K.muted}>
        las entrega el líder, en el gestor de contraseñas
      </T>
      <T x={180} y={292} size={12.5} bold fill={K.blueText} anchor="middle">
        Que otro pueda seguir sin tener que llamarte.
      </T>
    </Fig>
  );
}
