import {
  BookOpen,
  Copyright,
  Eye,
  FileCheck,
  Flag,
  Image as ImageIcon,
  KeyRound,
  LifeBuoy,
  LogOut,
  Megaphone,
  MessageCircle,
  Music,
  NotebookPen,
  ShieldCheck,
  Type,
  UserX,
  Users,
} from "lucide-react";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";
import { Per } from "./liderazgo";

const NAVY = "#0b3970";
const INK = "#102d4d";
const GREY = "#56697f";

export function RolesMinimos() {
  const cols = ["Publicar", "Responder", "Cambiar claves"];
  const rows: [string, string, boolean[], string][] = [
    ["Administrador", "solo dos personas", [true, true, true], "#b8452f"],
    ["Editor", "quien publica", [true, true, false], "#066a9b"],
    ["Moderador", "quien contesta", [false, true, false], "#0e7a75"],
  ];
  return (
    <Fig h={288}>
      {cols.map((t, i) => (
        <T key={t} x={174 + i * 72} y={i === 2 ? 14 : 22} size={12} bold anchor="middle">
          {i === 2 ? ["Cambiar", "claves"] : t}
        </T>
      ))}
      {rows.map(([a, b, v, c], i) => {
        const y = 38 + i * 62;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={54} />
            <rect x={4} y={y} width={6} height={54} rx={3} fill={c} />
            <T x={20} y={y + 24} size={14} bold>
              {a}
            </T>
            <T x={20} y={y + 42} size={12.5} fill={K.muted}>
              {b}
            </T>
            {v.map((ok, k) => (
              <Mark key={k} x={174 + k * 72} y={y + 27} ok={ok} r={12} />
            ))}
          </g>
        );
      })}
      <T x={180} y={250} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "Cada uno con las llaves que necesita, no con todas.",
          "Dos administradores: si uno falta, queda el otro.",
        ]}
      </T>
    </Fig>
  );
}

export function PerfilFalso() {
  const card = (x: number, ok: boolean) => (
    <g key={x}>
      <rect
        x={x}
        y={4}
        width={172}
        height={184}
        rx={12}
        fill="#fff"
        stroke={ok ? "#0e7a75" : "#b8452f"}
        strokeWidth={2}
      />
      <rect x={x + 1} y={5} width={170} height={42} rx={11} fill="#c9d6e2" />
      <circle cx={x + 34} cy={48} r={20} fill={NAVY} stroke="#fff" strokeWidth={3} />
      <T x={x + 34} y={52} size={9} bold fill="#fff" anchor="middle">
        LOGO
      </T>
      <T x={x + 62} y={64} size={12.5} bold fill={INK}>
        {ok ? "Iglesia Central" : "Iglesia Centrall"}
      </T>
      <T x={x + 14} y={88} size={11.5} fill={GREY}>
        {ok ? "creada en 2017" : "creada hace 3 días"}
      </T>
      <T x={x + 14} y={104} size={11.5} fill={GREY}>
        {ok ? "2.340 seguidores" : "12 seguidores"}
      </T>
      <rect x={x + 12} y={114} width={148} height={60} rx={10} fill={ok ? "#dff0f8" : "#f8ddd6"} />
      <T x={x + 22} y={132} size={11.5} fill={INK}>
        {ok
          ? ["Domingo, 9:00 a. m.,", "culto familiar.", "¡Te esperamos!"]
          : ["Hermano, es urgente.", "Consigna tu ofrenda a", "este número ya."]}
      </T>
    </g>
  );
  return (
    <Fig h={308}>
      {card(4, true)}
      {card(184, false)}
      <Mark x={90} y={208} ok />
      <Mark x={270} y={208} ok={false} />
      {(
        [
          [Flag, "Denuncia el perfil"],
          [Megaphone, "Avisa por los canales de la iglesia"],
          [Users, "Cuéntale al pastor"],
        ] as const
      ).map(([Icon, t], i) => (
        <g key={t}>
          <Icon x={8} y={226 + i * 27} width={19} height={19} color={K.blue} />
          <T x={38} y={240 + i * 27} size={13.5}>
            {t}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function CuentaRobada() {
  const rows = [
    [LifeBuoy, "Recuperar", "por la ayuda oficial de la plataforma"],
    [LogOut, "Cerrar", "cambiar claves y sacar todas las sesiones"],
    [UserX, "Limpiar", "quitar administradores que no conoces"],
    [Users, "Informar", "al pastor y al DECOM"],
    [Megaphone, "Avisar", "a la congregación, si publicaron algo falso"],
    [NotebookPen, "Anotar", "qué pasó y qué se aprendió"],
  ] as const;
  return (
    <Fig h={340}>
      {rows.map(([Icon, a, b], i) => {
        const y = 4 + i * 51;
        const c = i < 3 ? "#b8452f" : i < 5 ? "#066a9b" : "#0e7a75";
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={44} rx={10} />
            <rect x={4} y={y} width={48} height={44} rx={10} fill={c} />
            <Icon x={18} y={y + 12} width={20} height={20} color="#fff" />
            <T x={64} y={y + 19} size={13.5} bold>
              {`${i + 1}. ${a}`}
            </T>
            <T x={64} y={y + 36} size={12.5} fill={K.muted}>
              {b}
            </T>
          </g>
        );
      })}
      <T x={180} y={332} size={12.5} bold fill={K.blueText} anchor="middle">
        Los tres rojos, en la primera hora.
      </T>
    </Fig>
  );
}

export function TaparDatos() {
  return (
    <Fig h={334}>
      <Mark x={14} y={14} ok={false} r={10} />
      <T x={32} y={19} size={13.5} bold>
        Lo que alguien iba a publicar
      </T>
      <rect
        x={4}
        y={32}
        width={352}
        height={104}
        rx={12}
        fill="#fff"
        stroke="#b8452f"
        strokeWidth={2}
      />
      {(
        [
          [18, 56, "Oremos por", false],
          [102, 56, "Rosa Gómez", true],
          [200, 56, "que tiene", false],
          [268, 56, "cáncer", true],
          [18, 86, "Vive en", false],
          [78, 86, "la calle 8 # 4-12", true],
          [18, 116, "Escríbanle al", false],
          [110, 116, "300 000 0000", true],
        ] as [number, number, string, boolean][]
      ).map(([x, y, t, bad], i) => (
        <g key={i}>
          {bad ? (
            <rect
              x={x - 4}
              y={y - 16}
              width={t.length * 7.4 + 11}
              height={22}
              rx={5}
              fill="#f8c9bd"
            />
          ) : null}
          <T x={x} y={y} size={13} bold={bad} fill={bad ? "#8f3422" : INK}>
            {t}
          </T>
        </g>
      ))}
      <T x={180} y={156} size={12.5} bold fill={K.alert} anchor="middle">
        nombre, salud, dirección y teléfono
      </T>
      <Mark x={14} y={182} ok r={10} />
      <T x={32} y={187} size={13.5} bold>
        Lo que sí se puede publicar
      </T>
      <rect
        x={4}
        y={200}
        width={352}
        height={52}
        rx={12}
        fill="#fff"
        stroke="#0e7a75"
        strokeWidth={2}
      />
      <T x={18} y={222} size={13} fill={INK}>
        {["Esta semana oremos por los hermanos que están", "enfermos y por sus familias."]}
      </T>
      <Box x={4} y={264} w={352} h={66} fill={K.blueSoft} />
      <T x={180} y={285} size={12.5} anchor="middle">
        {[
          "La intención era buena. El daño también es real:",
          "ella lo contó en el culto, no en internet.",
          "Datos inventados para el ejemplo.",
        ]}
      </T>
    </Fig>
  );
}

export function FormatoAutorizacion() {
  const rows: [string, string][] = [
    ["Nombre", "Marta Díaz"],
    ["Para qué", "video de aniversario"],
    ["Dónde se verá", "YouTube y Facebook"],
    ["Hasta cuándo", "diciembre de 2028"],
    ["Puede retirarla", "sí, cuando quiera"],
  ];
  return (
    <Fig h={344}>
      <rect
        x={30}
        y={4}
        width={300}
        height={252}
        rx={8}
        fill="#fff"
        stroke="#b9c8d5"
        strokeWidth={1.5}
      />
      <rect x={30} y={4} width={300} height={34} rx={8} fill={NAVY} />
      <T x={46} y={26} size={13} bold fill="#fff">
        Autorización de uso de imagen
      </T>
      {rows.map(([a, b], i) => (
        <g key={a}>
          <Badge x={30} y={62 + i * 32} n={i + 1} />
          {i === 4 ? (
            <rect x={48} y={49 + i * 32} width={274} height={26} rx={6} fill="#cdeee6" />
          ) : null}
          <T x={54} y={66.5 + i * 32} size={12.5} bold fill={INK}>
            {a}
          </T>
          <T x={164} y={66.5 + i * 32} size={12.5} fill={INK}>
            {b}
          </T>
          <path d={`M54,${77 + i * 32} H318`} stroke="#dbe3ea" />
        </g>
      ))}
      <path
        d="M58,236 q12,-22 20,-4 q6,12 14,-8 q6,10 22,2"
        stroke={NAVY}
        strokeWidth={2}
        fill="none"
      />
      <path d="M54,242 H170" stroke={GREY} />
      <T x={184} y={240} size={11.5} fill={GREY}>
        firma y fecha
      </T>
      <Box x={4} y={266} w={352} h={74} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={288} size={13} bold anchor="middle">
        Si es menor de edad, firman sus padres
      </T>
      <T x={180} y={308} size={12.5} anchor="middle">
        {["Y si alguien pide quitar su foto: se quita,", "sin discutir, y se anota."]}
      </T>
    </Fig>
  );
}

export function LicenciasSemaforo() {
  const rows: [string, string[], string, string][] = [
    ["Todos los derechos", ["reservados"], "pide permiso o no la uses", "#b8452f"],
    ["Libre de regalías", [], "lee si permite redes y en vivo", "#8a5f00"],
    ["Creative Commons", [], "lee las letras y da el crédito", "#8a5f00"],
    ["Dominio público", [], "úsala, si de verdad lo es", "#0e7a75"],
  ];
  return (
    <Fig h={296}>
      {rows.map(([a, x, b, c], i) => {
        const y = 4 + i * 62;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={54} />
            <circle cx={34} cy={y + 27} r={18} fill={c} />
            <Copyright x={23} y={y + 16} width={22} height={22} color="#fff" />
            <T x={64} y={y + 23} size={14} bold>
              {[a, ...x].join(" ")}
            </T>
            <T x={64} y={y + 42} size={13} fill={K.muted}>
              {b}
            </T>
          </g>
        );
      })}
      <T x={180} y={274} size={12.5} bold fill={K.blueText} anchor="middle">
        {["«La encontré en Google» no es una licencia:", "abre la página y busca cuál tiene."]}
      </T>
    </Fig>
  );
}

export function LetrasCC() {
  const rows: [string, string, string][] = [
    ["BY", "di quién la hizo", "va en todas"],
    ["NC", "no la uses para ganar dinero", "sin fines comerciales"],
    ["ND", "no la cambies", "ni recortes ni otro color"],
    ["SA", "si la cambias, comparte igual", "con la misma licencia"],
  ];
  return (
    <Fig h={326}>
      {rows.map(([a, b, c], i) => (
        <g key={a}>
          <Box x={4} y={4 + i * 54} w={352} h={46} rx={10} />
          <circle
            cx={32}
            cy={27 + i * 54}
            r={19}
            fill={["#0b3970", "#b8452f", "#7a5aa6", "#0e7a75"][i]}
          />
          <T x={32} y={32 + i * 54} size={14} bold fill="#fff" anchor="middle">
            {a}
          </T>
          <T x={64} y={23 + i * 54} size={13.5} bold>
            {b}
          </T>
          <T x={64} y={41 + i * 54} size={12.5} fill={K.muted}>
            {c}
          </T>
        </g>
      ))}
      <Box x={4} y={226} w={352} h={96} fill={K.blueSoft} />
      <T x={180} y={248} size={13} bold anchor="middle">
        ¿Cómo se lee CC BY-NC-ND?
      </T>
      <T x={180} y={268} size={12.5} anchor="middle">
        {[
          "Puedes usarla si nombras al autor, no ganas dinero",
          "con ella y no la cambias. Por ejemplo, no podrías",
          "ponerle el título del retiro encima.",
        ]}
      </T>
    </Fig>
  );
}

export function RegistroRecursos() {
  const rows = [
    [Music, "Pista suave 04", "biblioteca de audio", "libre, sin crédito"],
    [ImageIcon, "Foto de portada", "la tomó Ana", "propia"],
    [ImageIcon, "Montaña", "banco de fotos", "CC BY: dar crédito"],
    [Type, "Letra del título", "Google Fonts", "abierta"],
  ] as const;
  return (
    <Fig h={286}>
      <T x={4} y={16} size={13.5} bold>
        Lo que usamos en el video de aniversario
      </T>
      {rows.map(([Icon, a, b, c], i) => {
        const y = 28 + i * 48;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={41} rx={10} />
            <Icon x={14} y={y + 10.5} width={20} height={20} color={K.blue} />
            <T x={44} y={y + 18} size={13} bold>
              {a}
            </T>
            <T x={44} y={y + 34} size={12} fill={K.muted}>
              {b}
            </T>
            <T x={346} y={y + 25.5} size={12.5} bold fill={K.tealText} anchor="end">
              {c}
            </T>
          </g>
        );
      })}
      <FileCheck x={6} y={232} width={26} height={26} color={K.gold} />
      <T x={44} y={242} size={13} bold>
        ¿Llegó un reclamo?
      </T>
      <T x={44} y={260} size={12.5} fill={K.muted}>
        {["Con esta tabla respondes con el soporte", "en cinco minutos."]}
      </T>
    </Fig>
  );
}

export function FotoNinos() {
  const back = (x: number, y: number, c: string, hair: string) => (
    <g key={`${x}-${y}`}>
      <path d={`M${x - 15},${y + 42} q1,-24 15,-24 t15,24 Z`} fill={c} />
      <circle cx={x} cy={y + 6} r={11.5} fill={hair} />
    </g>
  );
  return (
    <Fig h={318}>
      <rect x={4} y={4} width={172} height={124} rx={12} fill="#f0d6b0" />
      <path d="M58,128 q2,-42 32,-42 t32,42 Z" fill="#c4622d" />
      <circle cx={90} cy={56} r={26} fill="#bd8159" />
      <path d="M62,54 q0,-32 28,-32 t28,32 q-12,-14 -28,-14 t-28,14 Z" fill="#33231c" />
      <circle cx={81} cy={57} r={2.4} fill="#33231c" />
      <circle cx={99} cy={57} r={2.4} fill="#33231c" />
      <path d="M82,67 q8,7 16,0" stroke="#33231c" strokeWidth={2.2} fill="none" />
      <rect x={10} y={100} width={160} height={24} rx={5} fill={NAVY} />
      <T x={90} y={116} size={10.5} bold fill="#fff" anchor="middle">
        Nombre · colegio · barrio
      </T>
      <rect x={184} y={4} width={172} height={124} rx={12} fill="#cfe0ea" />
      <rect x={214} y={16} width={112} height={34} rx={3} fill="#33485f" />
      <T x={270} y={38} size={12} bold fill="#fff" anchor="middle">
        ¡Bienvenidos!
      </T>
      {[
        [210, 62, "#c4622d", "#33231c"],
        [240, 58, "#0e7a75", "#4a372c"],
        [270, 64, "#7a5aa6", "#22180f"],
        [300, 58, "#b08a2e", "#33231c"],
        [330, 63, "#0b4f86", "#4a372c"],
      ].map(([x, y, c, h]) => back(x as number, y as number, c as string, h as string))}
      <rect x={184} y={104} width={172} height={24} fill="#9a7552" />
      <Mark x={90} y={148} ok={false} />
      <Mark x={270} y={148} ok />
      <T x={90} y={176} size={13} bold anchor="middle">
        Se sabe quién es
      </T>
      <T x={90} y={193} size={12.5} fill={K.muted} anchor="middle">
        y dónde encontrarlo
      </T>
      <T x={270} y={176} size={13} bold anchor="middle">
        De espaldas y en grupo
      </T>
      <T x={270} y={193} size={12.5} fill={K.muted} anchor="middle">
        se ve la alegría, no quién es
      </T>
      {[
        "Con autorización escrita de los padres",
        "Sin etiquetar a los niños",
        "Nunca llorando ni en algo vergonzoso",
      ].map((t, i) => (
        <g key={t}>
          <ShieldCheck x={8} y={212 + i * 28} width={20} height={20} color={K.teal} />
          <T x={38} y={227 + i * 28} size={13.5}>
            {t}
          </T>
        </g>
      ))}
      <T x={180} y={312} size={12.5} bold fill={K.blueText} anchor="middle">
        Si dudas, no la publiques.
      </T>
    </Fig>
  );
}

export function HablarMenores() {
  return (
    <Fig h={308}>
      <Box x={4} y={4} w={352} h={88} fill={K.alertSoft} />
      <Mark x={26} y={26} ok={false} />
      <T x={46} y={31} size={14} bold>
        Chat privado
      </T>
      <Per x={96} y={62} c="#066a9b" r={14} />
      <path d="M124,62 H222" stroke={K.alert} strokeWidth={2.5} strokeDasharray="6 5" />
      <MessageCircle x={162} y={38} width={20} height={20} color={K.alert} />
      <Per x={250} y={64} c="#c4622d" r={11} />
      <T x={282} y={60} size={12} fill={K.muted}>
        {["nadie más", "lo ve"]}
      </T>
      <Box x={4} y={102} w={352} h={88} fill={K.blueSoft} />
      <Mark x={26} y={124} ok />
      <T x={46} y={129} size={14} bold>
        Grupo oficial, con adultos responsables
      </T>
      {["#066a9b", "#0e7a75", "#c4622d", "#c4622d", "#c4622d"].map((c, i) => (
        <Per key={i} x={70 + i * 34} y={i < 2 ? 160 : 162} c={c} r={i < 2 ? 14 : 11} />
      ))}
      <T x={250} y={158} size={12} fill={K.muted}>
        {["dos adultos", "o más"]}
      </T>
      <Box x={4} y={200} w={352} h={72} fill={K.blueSoft} />
      <Mark x={26} y={222} ok />
      <T x={46} y={227} size={14} bold>
        A través de sus padres
      </T>
      <Per x={96} y={250} c="#066a9b" r={12} />
      <Arrow
        points={[
          [118, 250],
          [156, 250],
        ]}
        color={K.teal}
      />
      <Per x={180} y={250} c="#7a5aa6" r={12} />
      <Arrow
        points={[
          [202, 250],
          [240, 250],
        ]}
        color={K.teal}
      />
      <Per x={262} y={252} c="#c4622d" r={10} />
      <T x={180} y={298} size={12.5} bold fill={K.blueText} anchor="middle">
        Si te escribe en privado, cuéntaselo al líder.
      </T>
    </Fig>
  );
}

export function RiesgoMenor() {
  return (
    <Fig h={322}>
      {(
        [
          [Eye, "Guarda la evidencia", "tal como está, sin reenviarla", "#066a9b"],
          [Users, "Informa al pastor", "de inmediato, no mañana", "#b8452f"],
          [BookOpen, "Sigan la ruta", "de la Iglesia y de la ley: ICBF o Policía", "#0e7a75"],
        ] as const
      ).map(([Icon, a, b, c], i) => (
        <g key={a}>
          <Box x={4} y={4 + i * 66} w={352} h={52} />
          <rect x={4} y={4 + i * 66} width={52} height={52} rx={12} fill={c} />
          <Icon x={18} y={18 + i * 66} width={24} height={24} color="#fff" />
          <T x={70} y={26 + i * 66} size={14.5} bold>
            {`${i + 1}. ${a}`}
          </T>
          <T x={70} y={45 + i * 66} size={12.5} fill={K.muted}>
            {b}
          </T>
          {i < 2 ? (
            <Arrow
              points={[
                [30, 57 + i * 66],
                [30, 69 + i * 66],
              ]}
              color={K.muted}
            />
          ) : null}
        </g>
      ))}
      <Box x={4} y={204} w={352} h={90} fill={K.alertSoft} />
      {[
        "Investigar por tu cuenta",
        "Reenviar las capturas al grupo",
        "Avisarle a la persona señalada",
      ].map((t, i) => (
        <g key={t}>
          <Mark x={24} y={222 + i * 27} ok={false} r={9} />
          <T x={42} y={226.5 + i * 27} size={13}>
            {t}
          </T>
        </g>
      ))}
      <T x={180} y={314} size={12.5} bold fill={K.blueText} anchor="middle">
        Hacerlo bien protege al niño y también el proceso.
      </T>
    </Fig>
  );
}

export function NivelesIncidente() {
  const rows: [string, string, string, string, number][] = [
    [
      "Alto",
      "un hecho grave, la ley, la prensa",
      "el pastor y las autoridades del distrito",
      "#b8452f",
      3,
    ],
    ["Medio", "perfil falso, ofensas en masa", "el líder con el pastor", "#8a5f00", 2],
    ["Bajo", "la hora mal en un afiche", "el líder lo corrige", "#0e7a75", 1],
  ];
  return (
    <Fig h={296}>
      {rows.map(([a, b, c, col, n], i) => {
        const y = 4 + i * 84;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={76} />
            <rect x={4} y={y} width={76} height={76} rx={12} fill={col} />
            <T x={42} y={y + 32} size={15.5} bold fill="#fff" anchor="middle">
              {a}
            </T>
            {[0, 1, 2].map((k) => (
              <rect
                key={k}
                x={20 + k * 16}
                y={y + 60 - (k + 1) * 6}
                width={12}
                height={(k + 1) * 6}
                rx={2}
                fill="#fff"
                opacity={k < n ? 1 : 0.3}
              />
            ))}
            <T x={94} y={y + 25} size={13}>
              {b}
            </T>
            <T x={94} y={y + 45} size={11.5} bold fill={K.muted}>
              DECIDE
            </T>
            <T x={94} y={y + 62} size={12.5} bold>
              {c}
            </T>
          </g>
        );
      })}
      <T x={180} y={274} size={12.5} bold fill={K.blueText} anchor="middle">
        {["¿No sabes en cuál va? Trátalo como el de arriba", "y avisa al pastor."]}
      </T>
    </Fig>
  );
}

export function QuienDaVoz() {
  const rows: [string, string, string, string][] = [
    ["A nivel nacional", "el presidente", "solo él habla a nombre de la IPUC", "#0b3970"],
    ["En el distrito", "el supervisor", "da voz al distrito", "#066a9b"],
    ["En la congregación", "su pastor", "responde por lo que dice ahí", "#0e7a75"],
  ];
  return (
    <Fig h={336}>
      {rows.map(([a, b, c, col], i) => {
        const y = 4 + i * 70;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={62} />
            <circle cx={36} cy={y + 31} r={21} fill={col} />
            <Megaphone x={25} y={y + 20} width={22} height={22} color="#fff" />
            <T x={70} y={y + 19} size={12} fill={K.muted}>
              {a}
            </T>
            <T x={70} y={y + 37} size={15} bold>
              {b}
            </T>
            <T x={70} y={y + 54} size={12.5} fill={K.muted}>
              {c}
            </T>
          </g>
        );
      })}
      <Box x={4} y={220} w={352} h={84} fill={K.alertSoft} />
      <Mark x={24} y={241} ok={false} r={10} />
      <T x={42} y={246} size={13.5} bold>
        El equipo de comunicaciones no opina
      </T>
      <T x={42} y={267} size={12.5}>
        {[
          "ni en la página, ni en su perfil, ni en un estado.",
          "Si preguntan: «ya le paso su mensaje al pastor».",
        ]}
      </T>
      <T x={180} y={326} size={12.5} bold fill={K.blueText} anchor="middle">
        En una crisis, una sola voz.
      </T>
    </Fig>
  );
}

export function DosRespuestas() {
  return (
    <Fig h={342}>
      <T x={180} y={16} size={13} bold anchor="middle">
        En el culto se vio por error un chat privado
      </T>
      <Box x={4} y={28} w={352} h={100} fill={K.alertSoft} />
      <Mark x={24} y={48} ok={false} />
      <T x={44} y={53} size={13.5} bold>
        Una hora después
      </T>
      <rect x={18} y={64} width={324} height={50} rx={10} fill="#fff" />
      <T x={30} y={84} size={12.5} fill={INK}>
        {[
          "«Eso no pasó. Seguramente fue un montaje de",
          "gente que quiere hacerle daño a la iglesia.»",
        ]}
      </T>
      <Box x={4} y={138} w={352} h={172} fill={K.blueSoft} />
      <Mark x={24} y={158} ok />
      <T x={44} y={163} size={13.5} bold>
        Con lo verificado y aprobado
      </T>
      <rect x={18} y={174} width={324} height={66} rx={10} fill="#fff" />
      <T x={30} y={194} size={12.5} fill={INK}>
        {[
          "«Hoy se mostró por error una conversación",
          "privada. Ya retiramos ese segmento y pedimos",
          "disculpas a las personas afectadas.»",
        ]}
      </T>
      {["dice la verdad", "reconoce el error", "dice qué se hizo", "no culpa a nadie"].map(
        (t, i) => (
          <g key={t}>
            <Mark x={30 + (i % 2) * 166} y={260 + Math.floor(i / 2) * 27} ok r={8} />
            <T x={46 + (i % 2) * 166} y={264.5 + Math.floor(i / 2) * 27} size={12.5}>
              {t}
            </T>
          </g>
        ),
      )}
      <T x={180} y={332} size={12.5} bold fill={K.blueText} anchor="middle">
        La primera se cae con una captura de pantalla.
      </T>
    </Fig>
  );
}

export function MatrizRiesgo() {
  const col = (v: number) => (v >= 6 ? "#b8452f" : v >= 3 ? "#8a5f00" : "#0e7a75");
  return (
    <Fig h={336}>
      {[3, 2, 1].map((imp, r) => (
        <g key={imp}>
          <T x={34} y={48 + r * 68} size={16} bold anchor="middle">
            {String(imp)}
          </T>
          {[1, 2, 3].map((p, c) => {
            const v = p * imp;
            const txt =
              imp === 3 && p === 1
                ? ["se pierde", "el archivo"]
                : imp === 3 && p === 2
                  ? ["roban", "la cuenta"]
                  : imp === 2 && p === 3
                    ? ["se cae", "la red"]
                    : imp === 1 && p === 3
                      ? ["error en", "un afiche"]
                      : null;
            return (
              <g key={p}>
                <rect
                  x={52 + c * 102}
                  y={10 + r * 68}
                  width={98}
                  height={64}
                  rx={9}
                  fill={col(v)}
                  opacity={v >= 6 ? 1 : 0.9}
                />
                <T x={64 + c * 102} y={34 + r * 68} size={18} bold fill="#fff">
                  {String(v)}
                </T>
                {txt ? (
                  <T x={142 + c * 102} y={48 + r * 68} size={11.5} fill="#fff" anchor="end">
                    {txt}
                  </T>
                ) : null}
              </g>
            );
          })}
        </g>
      ))}
      <g transform="translate(14 112) rotate(-90)">
        <T x={0} y={0} size={12.5} bold fill={K.muted} anchor="middle">
          cuánto daño haría
        </T>
      </g>
      {[1, 2, 3].map((p) => (
        <T key={p} x={101 + (p - 1) * 102} y={232} size={16} bold anchor="middle">
          {String(p)}
        </T>
      ))}
      <T x={203} y={250} size={12.5} bold fill={K.muted} anchor="middle">
        qué tan probable es
      </T>
      <Box x={4} y={264} w={352} h={66} fill={K.blueSoft} />
      <T x={180} y={286} size={13} bold anchor="middle">
        Se multiplican: 2 × 3 = 6
      </T>
      <T x={180} y={305} size={12.5} anchor="middle">
        {["Los rojos, 6 y 9, se atienden primero.", "Los demás se vigilan."]}
      </T>
    </Fig>
  );
}

export function AntesDurante() {
  return (
    <Fig h={318}>
      <Box x={90} y={4} w={180} h={42} fill="#b8452f" />
      <T x={180} y={30} size={14} bold fill="#fff" anchor="middle">
        Roban la cuenta
      </T>
      <Arrow
        points={[
          [130, 48],
          [90, 68],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [230, 48],
          [270, 68],
        ]}
      />
      <Box x={4} y={72} w={172} h={148} fill={K.blueSoft} stroke={K.teal} />
      <ShieldCheck x={16} y={82} width={22} height={22} color={K.teal} />
      <T x={46} y={98} size={13.5} bold>
        Para que no pase
      </T>
      <T x={16} y={128} size={13}>
        {["• verificación en dos", "  pasos", "• dos administradores", "• claves en un gestor"]}
      </T>
      <Box x={184} y={72} w={172} h={148} fill={K.goldSoft} stroke={K.gold} />
      <LifeBuoy x={196} y={82} width={22} height={22} color={K.gold} />
      <T x={226} y={98} size={13.5} bold>
        Si pasa
      </T>
      <T x={196} y={128} size={13}>
        {["• recuperar y cerrar", "  sesiones", "• informar al pastor", "• avisar y anotar"]}
      </T>
      <Box x={4} y={230} w={352} h={44} />
      <Per x={32} y={252} c="#066a9b" r={12} />
      <T x={56} y={257} size={13.5} bold>
        Responsable:
      </T>
      <T x={152} y={257} size={13.5}>
        Ana, la líder del equipo
      </T>
      <T x={180} y={302} size={12.5} bold fill={K.blueText} anchor="middle">
        Sin un nombre abajo, los dos cuadros son papel.
      </T>
    </Fig>
  );
}

export function SimulacroCuenta() {
  const rows = [
    ["8:00", "«Nos robaron la cuenta» (es un simulacro)", true],
    ["8:05", "Ana entra a la ayuda de la plataforma", true],
    ["8:10", "Pide los códigos de recuperación…", true],
    ["8:25", "Nadie sabe dónde están", false],
  ] as const;
  return (
    <Fig h={316}>
      <path d="M62,20 V190" stroke={K.line} strokeWidth={4} />
      {rows.map(([h, t, ok], i) => (
        <g key={h}>
          <T x={48} y={27 + i * 48} size={13} bold fill={K.blueText} anchor="end">
            {h}
          </T>
          <Mark x={62} y={22 + i * 48} ok={ok} r={11} />
          <Box
            x={84}
            y={4 + i * 48}
            w={272}
            h={38}
            rx={9}
            fill={ok ? K.soft : K.alertSoft}
            stroke={ok ? undefined : K.alert}
          />
          <T x={96} y={27.5 + i * 48} size={12.5} bold={!ok}>
            {t}
          </T>
        </g>
      ))}
      <KeyRound x={8} y={206} width={26} height={26} color={K.gold} />
      <T x={44} y={216} size={13.5} bold>
        El simulacro sirvió
      </T>
      <T x={44} y={235} size={12.5} fill={K.muted}>
        ese mismo día los guardaron y corrigieron la hoja
      </T>
      <Box x={4} y={250} w={352} h={60} fill={K.blueSoft} />
      <T x={180} y={273} size={12.5} anchor="middle">
        {[
          "Un simulacro al año y un repaso cada seis meses.",
          "Mejor descubrirlo hoy que el día de verdad.",
        ]}
      </T>
    </Fig>
  );
}
