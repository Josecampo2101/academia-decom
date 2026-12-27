import {
  BookOpen,
  Camera,
  Eye,
  GraduationCap,
  Handshake,
  KeyRound,
  Laptop,
  Mic,
  Palette,
  PenLine,
  Share2,
  ShieldAlert,
  User,
} from "lucide-react";
import type { ReactNode } from "react";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const GOLD = "#ffbd00";
const n1 = (n: number) => Math.round(n * 10) / 10;

/** Personita de frente, centrada en (x, y). */
export function Per({ x, y, c, r = 11 }: { x: number; y: number; c: string; r?: number }) {
  return (
    <>
      <circle cx={x} cy={n1(y - r * 0.8)} r={n1(r * 0.68)} fill={c} />
      <path
        d={`M${n1(x - r)},${n1(y + r * 1.2)} q0,${n1(-r * 1.4)} ${r},${n1(-r * 1.4)} t${r},${n1(r * 1.4)} Z`}
        fill={c}
      />
    </>
  );
}

const TEAM = ["#066a9b", "#c4622d", "#3f7d58", "#7a5aa6", "#b08a2e"];

export function LugarLider() {
  return (
    <Fig h={286}>
      <Box x={4} y={4} w={172} h={184} fill={K.alertSoft} />
      <path d="M90,20 L160,172 H20 Z" fill={K.card} stroke={K.alert} strokeWidth={2} />
      <Per x={90} y={64} c="#b8452f" r={13} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Per key={i} x={52 + i * 19} y={146} c="#8fa3b7" r={9} />
      ))}
      <Arrow
        points={[
          [90, 92],
          [90, 120],
        ]}
        color={K.alert}
      />
      <Box x={184} y={4} w={172} h={184} fill={K.blueSoft} />
      <path d="M200,20 H340 L270,172 Z" fill={K.card} stroke={K.teal} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Per key={i} x={232 + i * 19} y={48} c={TEAM[i]} r={9} />
      ))}
      <Arrow
        points={[
          [270, 106],
          [270, 74],
        ]}
        color={K.teal}
      />
      <Per x={270} y={128} c="#0e7a75" r={13} />
      <Mark x={90} y={210} ok={false} />
      <Mark x={270} y={210} ok />
      <T x={90} y={238} size={13.5} bold anchor="middle">
        Los demás le sirven
      </T>
      <T x={270} y={238} size={13.5} bold anchor="middle">
        Él sirve y los levanta
      </T>
      <T x={180} y={272} size={12.5} bold fill={K.blueText} anchor="middle">
        «El que dirige, como el que sirve.» Lucas 22:26
      </T>
    </Fig>
  );
}

export function HastaDonde() {
  const rows: [string, string, string[], string, ReactNode][] = [
    [
      "Decide",
      "y sigue",
      ["turnos, tareas, el orden del equipo"],
      "#0e7a75",
      <Mark key="a" x={30} y={34} ok r={14} />,
    ],
    [
      "Consulta",
      "y espera",
      ["campañas, compras, personas nuevas"],
      "#8a5f00",
      <Handshake key="b" x={18} y={22} width={24} height={24} color="#fff" />,
    ],
    [
      "Informa",
      "de una vez",
      ["quejas serias, accidentes, menores"],
      "#066a9b",
      <Share2 key="c" x={18} y={22} width={24} height={24} color="#fff" />,
    ],
    [
      "No le toca",
      "decidir",
      ["comunicados, doctrina, disciplina"],
      "#b8452f",
      <Mark key="d" x={30} y={34} ok={false} r={14} />,
    ],
  ];
  return (
    <Fig h={330}>
      {rows.map(([a, b, t, c, icon], i) => {
        const y = 4 + i * 74;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={66} />
            <rect x={4} y={y} width={52} height={66} rx={12} fill={c} />
            <g transform={`translate(0 ${y})`}>{icon}</g>
            <T x={70} y={y + 27} size={14.5} bold>
              {`${a} ${b}`}
            </T>
            <T x={70} y={y + 48} size={13} fill={K.muted}>
              {t}
            </T>
          </g>
        );
      })}
      <T x={180} y={318} size={12.5} bold fill={K.blueText} anchor="middle">
        Su autoridad es recibida: viene del pastor.
      </T>
    </Fig>
  );
}

export function RepartirCarga() {
  const tasks = ["grabar", "editar", "diseñar", "publicar", "responder", "transmitir"];
  return (
    <Fig h={300}>
      <Mark x={14} y={14} ok={false} r={10} />
      <T x={32} y={19} size={13.5} bold>
        Todo lo hace él «porque le queda mejor»
      </T>
      <Box x={4} y={32} w={352} h={92} fill={K.alertSoft} />
      <Per x={44} y={80} c="#b8452f" r={20} />
      {tasks.map((t, i) => (
        <g key={t}>
          <rect
            x={84 + (i % 3) * 90}
            y={46 + Math.floor(i / 3) * 36}
            width={82}
            height={28}
            rx={7}
            fill="#b8452f"
          />
          <T
            x={125 + (i % 3) * 90}
            y={64.5 + Math.floor(i / 3) * 36}
            size={12.5}
            bold
            fill="#fff"
            anchor="middle"
          >
            {t}
          </T>
        </g>
      ))}
      <Mark x={14} y={150} ok r={10} />
      <T x={32} y={155} size={13.5} bold>
        Cada uno hace dos, y aprende
      </T>
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <Box x={4 + k * 121} y={168} w={110} h={104} fill={K.blueSoft} />
          <Per x={59 + k * 121} y={190} c={TEAM[k]} r={12} />
          {[0, 1].map((j) => (
            <g key={j}>
              <rect
                x={14 + k * 121}
                y={211 + j * 28}
                width={90}
                height={24}
                rx={6}
                fill={TEAM[k]}
              />
              <T x={59 + k * 121} y={227.5 + j * 28} size={12.5} bold fill="#fff" anchor="middle">
                {tasks[k * 2 + j]}
              </T>
            </g>
          ))}
        </g>
      ))}
      <T x={180} y={292} size={12.5} bold fill={K.blueText} anchor="middle">
        Al principio les quedará peor. Después, mejor.
      </T>
    </Fig>
  );
}

export function AQuienInvito() {
  const col = (
    x: number,
    c: string,
    name: string,
    vals: [string, number][],
    ok: boolean,
    end: string[],
  ) => (
    <g key={name}>
      <Box
        x={x}
        y={4}
        w={172}
        h={196}
        fill={ok ? K.blueSoft : K.soft}
        stroke={ok ? K.teal : undefined}
      />
      <Per x={x + 86} y={34} c={c} r={15} />
      <T x={x + 86} y={74} size={14} bold anchor="middle">
        {name}
      </T>
      {vals.map(([t, v], i) => (
        <g key={t}>
          <T x={x + 14} y={98 + i * 25} size={12}>
            {t}
          </T>
          {[0, 1, 2, 3].map((k) => (
            <circle
              key={k}
              cx={x + 112 + k * 15}
              cy={94 + i * 25}
              r={5.5}
              fill={k < v ? (ok ? "#0e7a75" : "#8a5f00") : "var(--border)"}
            />
          ))}
        </g>
      ))}
      <T x={x + 86} y={222} size={12.5} bold anchor="middle" fill={ok ? K.tealText : K.muted}>
        {end}
      </T>
    </g>
  );
  return (
    <Fig h={288}>
      {col(
        4,
        "#8a5f00",
        "Tiene gran cámara",
        [
          ["Habilidad", 4],
          ["Disposición", 1],
          ["Fidelidad", 1],
          ["Testimonio", 2],
        ],
        false,
        ["primero, conversar", "y acompañarlo"],
      )}
      {col(
        184,
        "#0e7a75",
        "No sabe grabar",
        [
          ["Habilidad", 1],
          ["Disposición", 4],
          ["Fidelidad", 4],
          ["Testimonio", 4],
        ],
        true,
        ["empieza ya", "como observador"],
      )}
      <T x={180} y={266} size={12.5} bold fill={K.blueText} anchor="middle">
        {["La cámara se aprende en meses.", "La fidelidad se forma en años."]}
      </T>
    </Fig>
  );
}

export function EscalonesEquipo() {
  const st = [
    [Eye, "Observador", "2 a 4 semanas", "mira y pregunta", "#56697f"],
    [Handshake, "Aprendiz", "1 a 3 meses", "ayuda, acompañado", "#066a9b"],
    [User, "Servidor", "permanente", "tiene su turno", "#0e7a75"],
    [GraduationCap, "Formador", "cuando esté listo", "enseña a otro", "#8a5f00"],
  ] as const;
  return (
    <Fig h={322}>
      {st.map(([Icon, a, , , col], i) => {
        const x = 4 + i * 89;
        const top = 150 - i * 36;
        return (
          <g key={a}>
            <rect x={x} y={top} width={85} height={226 - top} rx={8} fill={col} />
            <circle cx={x + 42} cy={top - 22} r={17} fill={K.card} stroke={col} strokeWidth={2.5} />
            <Icon x={x + 32} y={top - 32} width={20} height={20} color={col} />
            <T x={x + 42} y={top + 24} size={12.5} bold fill="#fff" anchor="middle">
              {a}
            </T>
          </g>
        );
      })}
      {st.map(([, a, b, c], i) => (
        <g key={a}>
          <T x={4} y={250 + i * 20} size={12.5} bold>
            {a}
          </T>
          <T x={96} y={250 + i * 20} size={12.5} fill={K.blueText} bold>
            {b}
          </T>
          <T x={228} y={250 + i * 20} size={12.5} fill={K.muted}>
            {c}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function PrimerDia() {
  const col = (x: number, ok: boolean, items: string[]) => (
    <g key={x}>
      <Box x={x} y={4} w={172} h={214} fill={ok ? K.blueSoft : K.alertSoft} />
      <Mark x={x + 24} y={26} ok={ok} />
      <T x={x + 44} y={31} size={14} bold>
        {ok ? "Sí recibe" : "Todavía no"}
      </T>
      {items.map((t, i) => (
        <g key={t}>
          <rect
            x={x + 12}
            y={48 + i * 41}
            width={148}
            height={34}
            rx={8}
            fill={K.card}
            stroke={K.line}
          />
          <T x={x + 86} y={69.5 + i * 41} size={12.5} anchor="middle">
            {t}
          </T>
        </g>
      ))}
    </g>
  );
  return (
    <Fig h={272}>
      {col(4, true, [
        "una bienvenida",
        "normas de uso",
        "reglas de privacidad",
        "a quién preguntarle",
      ])}
      {col(184, false, [
        "contraseñas",
        "ser administrador",
        "llaves del cuarto",
        "publicar sin revisar",
      ])}
      <KeyRound x={332} y={12} width={18} height={18} color={K.alert} />
      <T x={180} y={246} size={12.5} bold fill={K.blueText} anchor="middle">
        {["No es desconfianza: es la regla para todos", "los observadores y aprendices."]}
      </T>
    </Fig>
  );
}

export function OrganigramaEquipo() {
  const roles = [
    [Laptop, "Transmisión", "OBS, audio, equipos", "#b8452f"],
    [Camera, "Foto y video", "cubre, edita, archiva", "#c4622d"],
    [Palette, "Diseño", "piezas con identidad", "#7a5aa6"],
    [Share2, "Redes", "publica y responde", "#066a9b"],
    [PenLine, "Redacción", "textos y boletines", "#0e7a75"],
  ] as const;
  return (
    <Fig h={362}>
      <Box x={90} y={4} w={180} h={36} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={27} size={13.5} bold anchor="middle">
        Pastor
      </T>
      <Arrow
        points={[
          [180, 42],
          [180, 58],
        ]}
        color={K.muted}
      />
      <Box x={70} y={62} w={220} h={48} fill={K.blue} />
      <T x={180} y={82} size={13.5} bold fill="#fff" anchor="middle">
        Líder de comunicaciones
      </T>
      <T x={180} y={99} size={12} fill="#fff" anchor="middle">
        coordina, planea y forma
      </T>
      <path d="M180,110 V122 H24 V318" stroke={K.muted} strokeWidth={2.5} fill="none" />
      {roles.map(([Icon, a, b, c], i) => {
        const y = 134 + i * 44;
        return (
          <g key={a}>
            <path d={`M24,${y + 18} H44`} stroke={K.muted} strokeWidth={2.5} />
            <Box x={46} y={y} w={310} h={37} rx={9} />
            <rect x={46} y={y} width={40} height={37} rx={9} fill={c} />
            <Icon x={56} y={y + 8.5} width={20} height={20} color="#fff" />
            <T x={98} y={y + 23.5} size={13.5} bold>
              {a}
            </T>
            <T x={346} y={y + 23.5} size={12.5} fill={K.muted} anchor="end">
              {b}
            </T>
          </g>
        );
      })}
    </Fig>
  );
}

export function TresPersonas() {
  const p: [string, string[], string][] = [
    ["Ana", ["Líder", "Redacción"], "#066a9b"],
    ["Luis", ["Transmisión", "Equipos"], "#c4622d"],
    ["Marta", ["Foto", "Diseño", "Redes"], "#3f7d58"],
  ];
  return (
    <Fig h={262}>
      {p.map(([n, r, c], i) => {
        const x = 4 + i * 121;
        return (
          <g key={n}>
            <Box x={x} y={4} w={110} h={186} />
            <Per x={x + 55} y={32} c={c} r={15} />
            <T x={x + 55} y={72} size={14.5} bold anchor="middle">
              {n}
            </T>
            {r.map((t, k) => (
              <g key={t}>
                <rect x={x + 9} y={84 + k * 34} width={92} height={28} rx={7} fill={c} />
                <T x={x + 55} y={102.5 + k * 34} size={12.5} bold fill="#fff" anchor="middle">
                  {t}
                </T>
              </g>
            ))}
          </g>
        );
      })}
      <T x={180} y={216} size={13} bold anchor="middle">
        Tres personas y siete tareas: funciona
      </T>
      <T x={180} y={236} size={12.5} fill={K.muted} anchor="middle">
        {[
          "porque está escrito quién responde por cada una.",
          "Sin escribirlo, todos creen que lo hace otro.",
        ]}
      </T>
    </Fig>
  );
}

export function TurnosMes() {
  const days = ["7", "14", "21", "28"];
  const rows: [string, string[], string][] = [
    ["OBS", ["Luis", "Sara", "Luis", "Sara"], "Pedro"],
    ["Cámara", ["Ana", "Juan", "Marta", "Ana"], "Juan"],
    ["Letras", ["Marta", "Ana", "Juan", "Pedro"], "Sara"],
  ];
  const col: Record<string, string> = {
    Luis: "#c4622d",
    Sara: "#7a5aa6",
    Ana: "#066a9b",
    Juan: "#56697f",
    Marta: "#3f7d58",
    Pedro: "#8a5f00",
  };
  return (
    <Fig h={272}>
      <T x={150} y={16} size={12.5} bold fill={K.muted} anchor="middle">
        domingos de marzo
      </T>
      <T x={328} y={16} size={12.5} bold fill={K.gold} anchor="middle">
        suplente
      </T>
      {days.map((d, i) => (
        <T key={d} x={88 + i * 57} y={36} size={13.5} bold fill={K.blueText} anchor="middle">
          {d}
        </T>
      ))}
      {rows.map(([r, names, sup], k) => {
        const y = 44 + k * 44;
        return (
          <g key={r}>
            <T x={4} y={y + 24} size={13} bold>
              {r}
            </T>
            {names.map((n, i) => (
              <g key={i}>
                <rect x={62 + i * 57} y={y} width={52} height={38} rx={7} fill={col[n]} />
                <T x={88 + i * 57} y={y + 24} size={12.5} bold fill="#fff" anchor="middle">
                  {n}
                </T>
              </g>
            ))}
            <rect
              x={300}
              y={y}
              width={56}
              height={38}
              rx={7}
              fill={K.goldSoft}
              stroke={K.gold}
              strokeWidth={1.5}
            />
            <T x={328} y={y + 24} size={12.5} bold anchor="middle">
              {sup}
            </T>
          </g>
        );
      })}
      {[
        "Se publica una semana antes de que empiece el mes",
        "Nadie sirve los cuatro domingos",
        "Si no puedes ir, avisas y entra el suplente",
      ].map((t, i) => (
        <g key={t}>
          <Mark x={16} y={196 + i * 27} ok r={9} />
          <T x={34} y={200.5 + i * 27} size={13}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function CuatroPasosDelegar() {
  const steps: [string, string, 0 | 1 | 2 | 3][] = [
    ["Yo lo hago", "tú miras", 0],
    ["Lo hacemos juntos", "los dos en la consola", 1],
    ["Tú lo haces", "yo miro", 2],
    ["Tú enseñas", "llega otro a mirar", 3],
  ];
  return (
    <Fig h={318}>
      {steps.map(([a, b, k], i) => {
        const x = 4 + (i % 2) * 180;
        const y = 4 + Math.floor(i / 2) * 142;
        const M = "#0e7a75";
        const A = "#c4622d";
        const N = "#7a5aa6";
        const at =
          k === 0 ? [M, null, A] : k === 1 ? [M, A, null] : k === 2 ? [A, null, M] : [A, null, N];
        return (
          <g key={a}>
            <Box x={x} y={y} w={172} h={134} />
            <rect x={x + 22} y={y + 66} width={82} height={16} rx={4} fill="#33485f" />
            {[0, 1, 2, 3, 4].map((j) => (
              <circle key={j} cx={x + 34 + j * 14} cy={y + 74} r={3} fill={GOLD} />
            ))}
            <Per x={x + (k === 1 ? 46 : 62)} y={y + 40} c={at[0] as string} r={14} />
            {at[1] ? <Per x={x + 82} y={y + 40} c={at[1]} r={14} /> : null}
            {at[2] ? <Per x={x + 138} y={y + 48} c={at[2]} r={14} /> : null}
            <Badge x={x + 16} y={y + 18} n={i + 1} />
            <T x={x + 86} y={y + 103} size={13.5} bold anchor="middle">
              {a}
            </T>
            <T x={x + 86} y={y + 121} size={12.5} fill={K.muted} anchor="middle">
              {b}
            </T>
          </g>
        );
      })}
      {(
        [
          ["mentor", "#0e7a75", 40],
          ["aprendiz", "#c4622d", 140],
          ["el siguiente", "#7a5aa6", 250],
        ] as const
      ).map(([t, c, x]) => (
        <g key={t}>
          <circle cx={x} cy={302} r={7} fill={c} />
          <T x={x + 14} y={306.5} size={12.5}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function CorregirBien() {
  return (
    <Fig h={332}>
      <Box x={4} y={4} w={352} h={98} fill={K.alertSoft} />
      <Mark x={24} y={24} ok={false} />
      <T x={44} y={29} size={13.5} bold>
        En el grupo, delante de todos
      </T>
      <rect x={20} y={44} width={320} height={44} rx={12} fill="#fff" stroke="#b9c8d5" />
      <T x={34} y={63} size={12.5} fill="#102d4d">
        {["«¿Quién dejó sin grabar el culto? Pedro,", "siempre lo mismo contigo.»"]}
      </T>
      <Box x={4} y={112} w={352} h={188} fill={K.blueSoft} />
      <Mark x={24} y={132} ok />
      <T x={44} y={137} size={13.5} bold>
        A solas y pronto
      </T>
      {(
        [
          ["Lo bueno", "«Pedro, las escenas te salieron a tiempo.»"],
          ["La falta", "«Pero no quedó la grabación local.»"],
          ["Cómo mejorar", "«Pongámosla de primera en la lista.»"],
          ["El acuerdo", "«¿El domingo la revisas tú? Yo te apoyo.»"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <Badge x={28} y={164 + i * 35} n={i + 1} />
          <T x={48} y={161 + i * 35} size={12.5} bold fill={K.blueText}>
            {a}
          </T>
          <T x={48} y={177 + i * 35} size={12.5}>
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={322} size={12.5} bold fill={K.blueText} anchor="middle">
        Se corrige el trabajo, no a la persona.
      </T>
    </Fig>
  );
}

export function MentoriaMenores() {
  return (
    <Fig h={312}>
      <Box x={4} y={4} w={352} h={156} fill={K.blueSoft} />
      <T x={18} y={26} size={12} bold fill={K.muted}>
        EL SALÓN DEL EQUIPO, VISTO DESDE ARRIBA
      </T>
      <path
        d="M20,38 H340 V148 H230 M170,148 H20 V38"
        stroke={K.muted}
        strokeWidth={5}
        fill="none"
      />
      <path d="M170,148 L176,116" stroke="#8a5a3a" strokeWidth={4} />
      <T x={200} y={152} size={11.5} bold fill={K.tealText} anchor="middle">
        abierta
      </T>
      <rect x={52} y={78} width={70} height={36} rx={5} fill="#9a7552" />
      <circle cx={72} cy={66} r={9} fill="#0e7a75" />
      <circle cx={102} cy={66} r={9} fill="#c4622d" />
      <T x={87} y={134} size={12} anchor="middle">
        mentor y joven
      </T>
      <circle cx={266} cy={72} r={9} fill="#066a9b" />
      <circle cx={302} cy={104} r={9} fill="#066a9b" />
      <path
        d="M254,74 L118,74 M291,102 L118,84"
        stroke={K.teal}
        strokeWidth={2}
        strokeDasharray="5 4"
      />
      <T x={284} y={134} size={12} anchor="middle">
        otros adultos
      </T>
      {(
        [
          [true, "En espacios del equipo, a la vista"],
          [true, "Sus padres saben cuándo y dónde"],
          [false, "A solas o en un lugar cerrado"],
          [false, "Por chat privado"],
        ] as const
      ).map(([ok, t], i) => (
        <g key={t}>
          <Mark x={18} y={182 + i * 29} ok={ok} r={10} />
          <T x={38} y={187 + i * 29} size={13.5}>
            {t}
          </T>
        </g>
      ))}
      <T x={180} y={304} size={12.5} bold fill={K.blueText} anchor="middle">
        Cuida al joven y también al mentor.
      </T>
    </Fig>
  );
}

export function TresPasosConflicto() {
  const rows: [string, string, number, string][] = [
    ["Los dos, a solas", "«Me dolió esto. ¿Hablamos?»", 2, "#0e7a75"],
    ["Con el líder", "ayuda a escucharse", 3, "#066a9b"],
    ["Con el pastor", "si sigue o si es grave", 4, "#8a5f00"],
  ];
  return (
    <Fig h={312}>
      {rows.map(([a, b, n, c], i) => {
        const y = 4 + i * 78;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={62} />
            <Badge x={26} y={y + 31} n={i + 1} />
            <T x={50} y={y + 26} size={14.5} bold>
              {a}
            </T>
            <T x={50} y={y + 46} size={13} fill={K.muted}>
              {b}
            </T>
            {Array.from({ length: n }, (_, k) => (
              <Per
                key={k}
                x={340 - (n - 1 - k) * 27 - 10}
                y={y + 31}
                c={k < 2 ? ["#c4622d", "#7a5aa6"][k] : c}
                r={11}
              />
            ))}
            {i < 2 ? (
              <>
                <Arrow
                  points={[
                    [26, y + 63],
                    [26, y + 77],
                  ]}
                  color={K.muted}
                />
                <T x={42} y={y + 74.5} size={11.5} fill={K.muted}>
                  solo si no se resolvió
                </T>
              </>
            ) : null}
          </g>
        );
      })}
      <Box x={4} y={240} w={352} h={34} fill={K.alertSoft} />
      <Mark x={24} y={257} ok={false} r={10} />
      <T x={42} y={261.5} size={13} bold>
        En el grupo o en las redes: nunca
      </T>
      <T x={180} y={298} size={12.5} bold fill={K.blueText} anchor="middle">
        Mateo 18:15-17
      </T>
    </Fig>
  );
}

export function SenalesDesgaste() {
  const month = (x: number, title: string, on: number[], c: string) => (
    <g key={title}>
      <T x={x + 86} y={16} size={13.5} bold anchor="middle">
        {title}
      </T>
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={x + 4 + (i % 3) * 56}
          y={28 + Math.floor(i / 3) * 27}
          width={52}
          height={23}
          rx={5}
          fill={on.includes(i) ? c : K.soft}
        />
      ))}
    </g>
  );
  return (
    <Fig h={312}>
      {month(
        4,
        "Pedro sirve en todos",
        Array.from({ length: 12 }, (_, i) => i),
        "#b8452f",
      )}
      {month(184, "Pedro sirve y descansa", [0, 2, 4, 7, 9], "#0e7a75")}
      <T x={180} y={154} size={12} fill={K.muted} anchor="middle">
        cada cuadro es un culto del mes
      </T>
      <Box x={4} y={168} w={172} h={114} fill={K.alertSoft} />
      <T x={18} y={189} size={12.5} bold>
        Mira si aparece:
      </T>
      {["cansancio constante", "mal genio", "ausencias", "ya no disfruta servir"].map((t, i) => (
        <T key={t} x={18} y={209 + i * 19} size={12.5}>
          {`• ${t}`}
        </T>
      ))}
      <Box x={184} y={168} w={172} h={114} fill={K.blueSoft} />
      <T x={198} y={189} size={12.5} bold>
        Lo que ayuda:
      </T>
      {["rotar los turnos", "descanso en el plan", "comer juntos", "preguntar cómo está"].map(
        (t, i) => (
          <T key={t} x={198} y={209 + i * 19} size={12.5}>
            {`• ${t}`}
          </T>
        ),
      )}
      <T x={180} y={304} size={12.5} bold fill={K.blueText} anchor="middle">
        También se sirve a Dios sentado en la banca.
      </T>
    </Fig>
  );
}

export function SemaforoLider() {
  const rows: [string, string, string[], string][] = [
    ["Lo resuelve el líder", "el mismo día", ["un turno cruzado, un gusto de diseño"], "#0e7a75"],
    [
      "Lo conversa con el pastor",
      "esta semana",
      ["un roce que sigue, alguien muy cansado"],
      "#8a5f00",
    ],
    [
      "Informa al pastor",
      "ya mismo",
      ["algo con un menor, una falta moral,", "mal uso de cuentas o de información"],
      "#b8452f",
    ],
  ];
  return (
    <Fig h={318}>
      <rect x={4} y={4} width={62} height={240} rx={16} fill="#22303f" />
      {rows.map(([a, b, t, c], i) => {
        const y = 4 + i * 80;
        return (
          <g key={a}>
            <circle cx={35} cy={y + 40} r={23} fill={["#3ddc97", "#ffbd00", "#ff6b52"][i]} />
            <Box x={76} y={y + 2} w={280} h={74} />
            <T x={90} y={y + 23} size={13.5} bold>
              {a}
            </T>
            <T x={90} y={y + 41} size={12.5} bold fill={i === 2 ? K.alert : K.blueText}>
              {b}
            </T>
            <T x={90} y={y + (t.length > 1 ? 56 : 60)} size={12} fill={K.muted}>
              {t}
            </T>
            <rect x={76} y={y + 12} width={4} height={54} rx={2} fill={c} />
          </g>
        );
      })}
      <ShieldAlert x={14} y={258} width={30} height={30} color={K.alert} />
      <T x={56} y={270} size={13} bold>
        En rojo, el líder no investiga ni sanciona
      </T>
      <T x={56} y={289} size={12.5} fill={K.muted}>
        acompaña, guarda reserva e informa
      </T>
    </Fig>
  );
}

export function MatrizHabilidades() {
  const cols = ["OBS", "Foto", "Diseño", "Redes", "Textos"];
  const rows: [string, number[]][] = [
    ["Ana", [1, 3, 2, 3, 4]],
    ["Luis", [4, 2, 1, 1, 1]],
    ["Marta", [1, 4, 3, 2, 2]],
    ["Pedro", [1, 1, 3, 3, 1]],
  ];
  const c = ["", "#dfe6ec", "#9cc7de", "#2f86b5", "#0b3970"];
  return (
    <Fig h={304}>
      {cols.map((t, i) => (
        <T key={t} x={87 + i * 59} y={18} size={12.5} bold anchor="middle">
          {t}
        </T>
      ))}
      {rows.map(([n, v], r) => (
        <g key={n}>
          <T x={4} y={52 + r * 42} size={13} bold>
            {n}
          </T>
          {v.map((k, i) => (
            <g key={i}>
              <rect x={60 + i * 59} y={28 + r * 42} width={55} height={38} rx={6} fill={c[k]} />
              <T
                x={87 + i * 59}
                y={53 + r * 42}
                size={15}
                bold
                fill={k > 2 ? "#fff" : "#102d4d"}
                anchor="middle"
              >
                {String(k)}
              </T>
            </g>
          ))}
        </g>
      ))}
      <rect
        x={56}
        y={4}
        width={63}
        height={194}
        rx={9}
        fill="none"
        stroke={K.alert}
        strokeWidth={3}
      />
      <T x={4} y={222} size={13.5} bold fill={K.alert}>
        Solo Luis sabe OBS: ahí está el vacío
      </T>
      <T x={4} y={241} size={12.5} fill={K.muted}>
        El plan empieza por un taller y dos aprendices.
      </T>
      {["empieza", "con ayuda", "solo", "enseña"].map((t, i) => (
        <g key={t}>
          <rect x={[4, 88, 192, 270][i]} y={262} width={22} height={22} rx={5} fill={c[i + 1]} />
          <T
            x={[15, 99, 203, 281][i]}
            y={277.5}
            size={12}
            bold
            fill={i > 1 ? "#fff" : "#102d4d"}
            anchor="middle"
          >
            {String(i + 1)}
          </T>
          <T x={[31, 115, 219, 297][i]} y={277.5} size={12}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function AnoFormacion() {
  const m = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  const t = [
    "OBS",
    "Audio",
    "Foto",
    "OBS 2",
    "Diseño",
    "Redes",
    "Video",
    "Textos",
    "Audio 2",
    "Privacidad",
    "Repaso",
    "Compartir",
  ];
  return (
    <Fig h={322}>
      {m.map((x, i) => {
        const cx = 4 + (i % 4) * 89;
        const y = 4 + Math.floor(i / 4) * 74;
        const q = i % 3 === 2;
        const half = i === 5 || i === 11;
        return (
          <g key={x}>
            <Box
              x={cx}
              y={y}
              w={84}
              h={66}
              fill={half ? K.goldSoft : K.soft}
              stroke={half ? K.gold : undefined}
            />
            <T x={cx + 10} y={y + 18} size={12} bold fill={K.blueText}>
              {x}
            </T>
            <T x={cx + 42} y={y + 42} size={12.5} bold anchor="middle">
              {t[i]}
            </T>
            {q ? <BookOpen x={cx + 60} y={y + 6} width={16} height={16} color={K.teal} /> : null}
          </g>
        );
      })}
      <Mic x={4} y={236} width={18} height={18} color={K.blue} />
      <T x={32} y={250} size={13}>
        Un taller interno cada mes
      </T>
      <BookOpen x={4} y={262} width={18} height={18} color={K.teal} />
      <T x={32} y={276} size={13}>
        Cada tres meses, avance en la Escuela
      </T>
      <rect
        x={4}
        y={289}
        width={18}
        height={16}
        rx={4}
        fill={K.goldSoft}
        stroke={K.gold}
        strokeWidth={1.5}
      />
      <T x={32} y={302} size={13}>
        Cada seis meses, evaluar y ajustar
      </T>
    </Fig>
  );
}

export function RelevoRoles() {
  const rows: [string, string, string | null][] = [
    ["Transmisión", "Luis", "Sara"],
    ["Fotografía", "Marta", "Juan"],
    ["Diseño", "Pedro", null],
    ["Redes", "Ana", "Pedro"],
    ["Líder", "Ana", "Marta"],
  ];
  return (
    <Fig h={312}>
      <T x={186} y={16} size={12.5} bold fill={K.muted} anchor="middle">
        hoy lo hace
      </T>
      <T x={304} y={16} size={12.5} bold fill={K.muted} anchor="middle">
        se prepara
      </T>
      {rows.map(([r, a, b], i) => {
        const y = 26 + i * 47;
        return (
          <g key={r}>
            <Box
              x={4}
              y={y}
              w={352}
              h={40}
              rx={10}
              fill={b ? K.soft : K.alertSoft}
              stroke={b ? undefined : K.alert}
            />
            <T x={14} y={y + 25} size={13.5} bold>
              {r}
            </T>
            <Per x={154} y={y + 20} c="#066a9b" r={9} />
            <T x={170} y={y + 25} size={13}>
              {a}
            </T>
            <Arrow
              points={[
                [220, y + 20],
                [246, y + 20],
              ]}
              color={b ? K.teal : K.alert}
            />
            {b ? <Per x={266} y={y + 20} c="#0e7a75" r={9} /> : null}
            <T x={b ? 282 : 258} y={y + 25} size={13} bold={!b} fill={b ? K.fg : K.alert}>
              {b ?? "¿quién?"}
            </T>
          </g>
        );
      })}
      <T x={180} y={284} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Si Pedro se va mañana, no hay quien diseñe.", "También el líder prepara a quien sigue."]}
      </T>
    </Fig>
  );
}
