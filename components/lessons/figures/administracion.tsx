import {
  ArrowLeftRight,
  Banknote,
  Building2,
  Church,
  Compass,
  FileText,
  Flag,
  HandCoins,
  Landmark,
  Mail,
  Package,
  ReceiptText,
  Tag,
  UserMinus,
  Wrench,
  Zap,
} from "lucide-react";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const n1 = (n: number) => Math.round(n * 10) / 10;

export function MisionVision() {
  return (
    <Fig h={318}>
      <Box x={4} y={4} w={352} h={150} fill={K.blueSoft} />
      <path
        d="M20,140 C90,140 100,100 160,98 S250,82 318,46"
        stroke={K.muted}
        strokeWidth={14}
        fill="none"
        strokeLinecap="round"
        opacity={0.4}
      />
      <path
        d="M20,140 C90,140 100,100 160,98 S250,82 318,46"
        stroke="#fff"
        strokeWidth={2}
        strokeDasharray="8 7"
        fill="none"
      />
      <circle cx={34} cy={138} r={9} fill={K.blue} />
      <T x={34} y={118} size={12.5} bold anchor="middle">
        hoy
      </T>
      <Flag x={310} y={18} width={26} height={26} color={K.gold} />
      <T x={298} y={26} size={12.5} bold anchor="end">
        en tres años
      </T>
      <Compass x={150} y={42} width={40} height={40} color={K.teal} />
      <Box x={4} y={166} w={172} h={118} />
      <Compass x={16} y={176} width={20} height={20} color={K.teal} />
      <T x={44} y={191} size={14.5} bold>
        Misión
      </T>
      <T x={16} y={213} size={12.5} fill={K.muted}>
        para qué existimos
      </T>
      <T x={16} y={236} size={12.5}>
        {["«Servir comunicando", "con fidelidad el", "evangelio»"]}
      </T>
      <Box x={184} y={166} w={172} h={118} />
      <Flag x={196} y={176} width={20} height={20} color={K.gold} />
      <T x={224} y={191} size={14.5} bold>
        Visión
      </T>
      <T x={196} y={213} size={12.5} fill={K.muted}>
        cómo nos vemos allá
      </T>
      <T x={196} y={236} size={12.5}>
        {["«Doce servidores y", "transmisión estable", "cada domingo»"]}
      </T>
      <T x={180} y={308} size={12.5} bold fill={K.blueText} anchor="middle">
        La brújula no cambia; la bandera sí se mueve.
      </T>
    </Fig>
  );
}

export function PlanDentroPlan() {
  return (
    <Fig h={316}>
      <rect
        x={4}
        y={4}
        width={352}
        height={236}
        rx={16}
        fill={K.soft}
        stroke={K.line}
        strokeWidth={1.5}
      />
      <Church x={16} y={14} width={20} height={20} color={K.muted} />
      <T x={44} y={30} size={13.5} bold>
        La congregación y su pastor
      </T>
      <T x={44} y={47} size={12.5} fill={K.muted}>
        este año: alcanzar a las familias del barrio
      </T>
      <rect
        x={24}
        y={60}
        width={312}
        height={166}
        rx={14}
        fill={K.blueSoft}
        stroke={K.blue}
        strokeWidth={1.5}
      />
      <T x={40} y={83} size={13.5} bold>
        El ministerio de medios
      </T>
      <T x={40} y={100} size={12.5} fill={K.muted}>
        que esas familias nos conozcan
      </T>
      {[
        "Formar seis servidores",
        "Transmitir el 95 % de los domingos",
        "Publicar una historia por semana",
      ].map((t, i) => (
        <g key={t}>
          <rect
            x={40}
            y={112 + i * 36}
            width={280}
            height={30}
            rx={8}
            fill={K.card}
            stroke={K.line}
          />
          <Badge x={56} y={127 + i * 36} n={i + 1} />
          <T x={76} y={131.5 + i * 36} size={13}>
            {t}
          </T>
        </g>
      ))}
      <Building2 x={6} y={254} width={24} height={24} color={K.gold} />
      <T x={40} y={264} size={13} bold>
        El DECOM orienta con sus lineamientos
      </T>
      <T x={40} y={282} size={12.5} fill={K.muted}>
        del distrito y nacionales
      </T>
      <T x={180} y={308} size={12.5} bold fill={K.blueText} anchor="middle">
        Si un objetivo no cabe adentro, no es de este año.
      </T>
    </Fig>
  );
}

export function ImpactoEsfuerzo() {
  const X0 = 40;
  const W = 154;
  const cells: [number, number, string, string, string, string][] = [
    [0, 0, "PRIMERO", "Organizar", "el archivo", "#0e7a75"],
    [1, 0, "POR FASES", "Cámaras", "nuevas", "#066a9b"],
    [0, 1, "SI SOBRA TIEMPO", "Cambiar la foto", "de portada", "#56697f"],
    [1, 1, "DESPUÉS", "Hacer", "un pódcast", "#b8452f"],
  ];
  return (
    <Fig h={304}>
      {cells.map(([c, r, tag, a, b, col]) => {
        const x = X0 + c * (W + 6);
        const y = 4 + r * 116;
        return (
          <g key={tag}>
            <Box
              x={x}
              y={y}
              w={W}
              h={110}
              fill={r === 0 && c === 0 ? K.blueSoft : K.soft}
              stroke={r === 0 && c === 0 ? K.teal : undefined}
            />
            <rect x={x + 10} y={y + 12} width={W - 20} height={24} rx={7} fill={col} />
            <T x={x + W / 2} y={y + 28.5} size={11.5} bold fill="#fff" anchor="middle">
              {tag}
            </T>
            <T x={x + W / 2} y={y + 64} size={14} bold anchor="middle">
              {[a, b]}
            </T>
          </g>
        );
      })}
      <Arrow
        points={[
          [26, 228],
          [26, 8],
        ]}
        color={K.muted}
      />
      <g transform="translate(14 118) rotate(-90)">
        <T x={0} y={0} size={12.5} bold fill={K.muted} anchor="middle">
          impacto
        </T>
      </g>
      <Arrow
        points={[
          [42, 246],
          [350, 246],
        ]}
        color={K.muted}
      />
      <T x={196} y={264} size={12.5} bold fill={K.muted} anchor="middle">
        esfuerzo y costo
      </T>
      <T x={180} y={292} size={12.5} bold fill={K.blueText} anchor="middle">
        Lo de arriba a la izquierda se hace este mes.
      </T>
    </Fig>
  );
}

export function FilaPlan() {
  const rows: [string, string, string][] = [
    ["Objetivo", "Formar seis servidores", "¿qué queremos?"],
    ["Actividad", "Convocatoria y taller", "¿qué haremos?"],
    ["Responsable", "Ana, líder", "¿quién responde?"],
    ["Fecha", "febrero", "¿cuándo?"],
    ["Recursos", "salón y proyector", "¿con qué?"],
    ["Meta", "6 inscritos", "¿cómo sabremos?"],
  ];
  return (
    <Fig h={322}>
      <rect x={4} y={4} width={352} height={36} rx={10} fill={NAVY} />
      <T x={18} y={27} size={13.5} bold fill="#fff">
        Una fila del plan, abierta
      </T>
      {rows.map(([a, b, c], i) => (
        <g key={a}>
          <Box
            x={4}
            y={48 + i * 41}
            w={352}
            h={35}
            rx={9}
            fill={i === 5 ? K.goldSoft : K.soft}
            stroke={i === 5 ? K.gold : undefined}
          />
          <T x={14} y={70 + i * 41} size={12.5} bold fill={K.blueText}>
            {a}
          </T>
          <T x={104} y={70 + i * 41} size={13} bold>
            {b}
          </T>
          <T x={348} y={70 + i * 41} size={12} fill={K.muted} anchor="end">
            {c}
          </T>
        </g>
      ))}
      <T x={180} y={312} size={12.5} bold fill={K.blueText} anchor="middle">
        Si una casilla queda vacía, todavía es un deseo.
      </T>
    </Fig>
  );
}

export function AnoCargas() {
  const m = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  const fixed = [1, 0, 3, 1, 1, 1, 1, 3, 1, 1, 4, 3];
  const own = [1, 2, 0, 2, 2, 2, 2, 0, 2, 2, 0, 0];
  return (
    <Fig h={318}>
      <Box x={4} y={4} w={352} h={186} />
      {m.map((t, i) => {
        const x = 16 + i * 28;
        return (
          <g key={i}>
            {Array.from({ length: fixed[i] }, (_, k) => (
              <rect key={k} x={x} y={146 - k * 30} width={24} height={26} rx={5} fill="#8a5f00" />
            ))}
            {Array.from({ length: own[i] }, (_, k) => (
              <rect
                key={k}
                x={x}
                y={146 - (fixed[i] + k) * 30}
                width={24}
                height={26}
                rx={5}
                fill="#0e7a75"
              />
            ))}
            <T x={x + 12} y={183} size={12.5} bold anchor="middle">
              {t}
            </T>
          </g>
        );
      })}
      <rect x={14} y={39} width={334} height={2} fill={K.alert} opacity={0.7} />
      <T x={18} y={32} size={11.5} bold fill={K.alert}>
        lo máximo que el equipo aguanta
      </T>
      <rect x={4} y={202} width={18} height={18} rx={5} fill="#8a5f00" />
      <T x={32} y={216} size={13} bold>
        Fechas de la iglesia
      </T>
      <T x={172} y={216} size={12} fill={K.muted}>
        se ponen primero
      </T>
      <rect x={4} y={228} width={18} height={18} rx={5} fill="#0e7a75" />
      <T x={32} y={242} size={13} bold>
        Proyectos del equipo
      </T>
      <T x={172} y={242} size={12} fill={K.muted}>
        en los huecos que quedan
      </T>
      <Box x={4} y={258} w={352} h={54} fill={K.blueSoft} />
      <T x={180} y={280} size={12.5} anchor="middle">
        {[
          "En este ejemplo, noviembre tiene convención y",
          "aniversario: ese mes no se empieza nada nuevo.",
        ]}
      </T>
    </Fig>
  );
}

export function MetasTrimestre() {
  const plan = [2, 3, 5, 6];
  const real = [2, 2, 5, 6];
  const Y = (v: number) => n1(170 - v * 20);
  return (
    <Fig h={312}>
      <T x={4} y={16} size={13} bold>
        Meta del año: seis servidores nuevos
      </T>
      <Box x={4} y={26} w={352} h={176} />
      {plan.map((v, i) => {
        const x = 24 + i * 84;
        const low = real[i] < v;
        return (
          <g key={i}>
            <rect
              x={x}
              y={Y(v)}
              width={30}
              height={n1(176 - Y(v))}
              rx={4}
              fill="none"
              stroke={K.muted}
              strokeWidth={2}
              strokeDasharray="4 3"
            />
            <rect
              x={x + 34}
              y={Y(real[i])}
              width={30}
              height={n1(176 - Y(real[i]))}
              rx={4}
              fill={low ? "#b8452f" : "#0e7a75"}
            />
            <T x={x + 15} y={Y(v) - 6} size={12.5} bold fill={K.muted} anchor="middle">
              {String(v)}
            </T>
            <T x={x + 49} y={Y(real[i]) - 6} size={12.5} bold anchor="middle">
              {String(real[i])}
            </T>
            <T x={x + 32} y={194} size={12.5} bold anchor="middle">
              {`trim. ${i + 1}`}
            </T>
          </g>
        );
      })}
      <rect
        x={4}
        y={214}
        width={18}
        height={14}
        rx={4}
        fill="none"
        stroke={K.muted}
        strokeWidth={2}
        strokeDasharray="4 3"
      />
      <T x={30} y={226} size={12.5}>
        lo planeado
      </T>
      <rect x={130} y={214} width={18} height={14} rx={4} fill="#0e7a75" />
      <T x={156} y={226} size={12.5}>
        lo que pasó
      </T>
      <Box x={4} y={240} w={352} h={66} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={262} size={12.5} anchor="middle">
        {[
          "En junio faltaba uno. Como lo vieron a tiempo,",
          "hicieron otra convocatoria en julio.",
          "En diciembre ya no habría remedio.",
        ]}
      </T>
    </Fig>
  );
}

export function TresGastos() {
  const rows = [
    [
      Landmark,
      "Inversión",
      "se compra una vez y dura años",
      "cámara, computador, consola",
      "#0b3970",
    ],
    [Zap, "Funcionamiento", "se paga cada mes o cada año", "internet, nube, licencias", "#066a9b"],
    [Wrench, "Mantenimiento", "para que no se dañe", "cables, baterías, arreglos", "#0e7a75"],
  ] as const;
  return (
    <Fig h={300}>
      {rows.map(([Icon, a, b, c, col], i) => {
        const y = 4 + i * 84;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={76} />
            <rect x={4} y={y} width={60} height={76} rx={12} fill={col} />
            <Icon x={20} y={y + 24} width={28} height={28} color="#fff" />
            <T x={78} y={y + 24} size={14.5} bold>
              {a}
            </T>
            <T x={78} y={y + 43} size={13}>
              {b}
            </T>
            <T x={78} y={y + 62} size={12.5} fill={K.muted}>
              {c}
            </T>
          </g>
        );
      })}
      <T x={180} y={272} size={12.5} bold fill={K.blueText} anchor="middle">
        {["El error común: comprar la cámara y olvidar", "los otros dos."]}
      </T>
    </Fig>
  );
}

export function TresCotizaciones() {
  const cols: [string, string, boolean[], boolean][] = [
    ["A", "$ 900.000", [true, false, false], false],
    ["B", "$ 1.200.000", [true, true, true], true],
    ["C", "$ 3.500.000", [true, true, true], false],
  ];
  return (
    <Fig h={318}>
      <T x={4} y={16} size={13} bold>
        Necesitamos: micrófono para el predicador
      </T>
      {cols.map(([n, p, v, pick], i) => {
        const x = 124 + i * 78;
        return (
          <g key={n}>
            <Box
              x={x}
              y={28}
              w={74}
              h={196}
              fill={pick ? K.blueSoft : K.soft}
              stroke={pick ? K.teal : undefined}
            />
            <T x={x + 37} y={50} size={15} bold anchor="middle">
              {n}
            </T>
            <T x={x + 37} y={76} size={11} bold fill={K.blueText} anchor="middle">
              {p}
            </T>
            {v.map((ok, k) => (
              <Mark key={k} x={x + 37} y={104 + k * 42} ok={ok} r={11} />
            ))}
          </g>
        );
      })}
      <T x={4} y={76} size={12.5} bold>
        Precio
      </T>
      {["Sirve para lo que hoy hace falta", "Tiene garantía", "Hay repuestos aquí"].map((t, k) => {
        const l =
          k === 0
            ? ["Sirve para lo", "que hace falta"]
            : k === 1
              ? ["Tiene", "garantía"]
              : ["Hay repuestos", "en la ciudad"];
        return (
          <T key={t} x={4} y={100 + k * 42} size={12.5} bold>
            {l}
          </T>
        );
      })}
      <Box x={4} y={234} w={352} h={52} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={256} size={12.5} anchor="middle">
        {[
          "B no es la más barata, pero cumple con todo.",
          "C cuesta casi el triple y no hace falta tanto.",
        ]}
      </T>
      <T x={180} y={308} size={12} fill={K.muted} anchor="middle">
        Precios inventados para el ejemplo.
      </T>
    </Fig>
  );
}

export function RutaCompra() {
  const rows = [
    [FileText, "El equipo pide", "necesidad, cotizaciones y prioridad", "#066a9b"],
    [Church, "El pastor aprueba", "con la parte administrativa", "#8a5f00"],
    [Banknote, "La iglesia compra", "el equipo no maneja el dinero", "#0b3970"],
    [ReceiptText, "Factura a tesorería", "original, el mismo día", "#7a5aa6"],
    [Tag, "Entra al inventario", "con código: es de la iglesia", "#0e7a75"],
  ] as const;
  return (
    <Fig h={362}>
      {rows.map(([Icon, a, b, c], i) => {
        const y = 4 + i * 60;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={46} />
            <circle cx={30} cy={y + 23} r={18} fill={c} />
            <Icon x={20} y={y + 13} width={20} height={20} color="#fff" />
            <T x={60} y={y + 20} size={14} bold>
              {a}
            </T>
            <T x={60} y={y + 37} size={12.5} fill={K.muted}>
              {b}
            </T>
            {i < 4 ? (
              <Arrow
                points={[
                  [30, y + 47],
                  [30, y + 58],
                ]}
                color={K.muted}
              />
            ) : null}
          </g>
        );
      })}
      <HandCoins x={6} y={308} width={24} height={24} color={K.gold} />
      <T x={40} y={318} size={12.5} bold>
        ¿Alguien quiere donar un equipo?
      </T>
      <T x={40} y={336} size={12.5} fill={K.muted}>
        También entra al inventario, como bien de la iglesia.
      </T>
    </Fig>
  );
}

export function HojaPrestamo() {
  const rows: [string, string, string, string][] = [
    ["VID-03", "Ana", "6 mar.", "8 mar."],
    ["AUD-01", "Luis", "12 mar.", "13 mar."],
    ["VID-01", "Pedro", "20 mar.", ""],
  ];
  const X = [16, 92, 168, 262];
  return (
    <Fig h={290}>
      <Package x={6} y={2} width={24} height={24} color={K.blue} />
      <T x={40} y={20} size={14} bold>
        Quién tiene qué, hoy
      </T>
      <Box x={4} y={36} w={352} h={158} fill={K.card} stroke={K.line} />
      <path d="M4,48 a12,12 0 0 1 12,-12 H344 a12,12 0 0 1 12,12 V64 H4 Z" fill={NAVY} />
      {["Código", "Quién", "Salió", "Volvió"].map((t, i) => (
        <T key={t} x={X[i]} y={55} size={12.5} bold fill="#fff">
          {t}
        </T>
      ))}
      {rows.map((r, i) => {
        const y = 66 + i * 42;
        const out = !r[3];
        return (
          <g key={r[0]}>
            {out ? <rect x={5} y={y} width={350} height={40} rx={8} fill={K.alertSoft} /> : null}
            <rect x={X[0] - 4} y={y + 9} width={62} height={22} rx={5} fill="#ffbd00" />
            <T x={X[0] + 27} y={y + 24.5} size={12} bold fill={NAVY} anchor="middle">
              {r[0]}
            </T>
            <T x={X[1]} y={y + 25} size={13} bold>
              {r[1]}
            </T>
            <T x={X[2]} y={y + 25} size={13}>
              {r[2]}
            </T>
            {out ? (
              <T x={X[3]} y={y + 25} size={13} bold fill={K.alert}>
                falta
              </T>
            ) : (
              <>
                <T x={X[3]} y={y + 25} size={13}>
                  {r[3]}
                </T>
                <Mark x={338} y={y + 20} ok r={9} />
              </>
            )}
          </g>
        );
      })}
      <Box x={4} y={206} w={352} h={52} fill={K.blueSoft} />
      <T x={180} y={228} size={12.5} anchor="middle">
        {["Una fila sin fecha de regreso te dice", "a quién llamar, sin preguntar en el grupo."]}
      </T>
      <T x={180} y={280} size={12.5} bold fill={K.blueText} anchor="middle">
        Se anota al salir y al volver, no después.
      </T>
    </Fig>
  );
}

export function CorreoInstitucional() {
  const col = (x: number, ok: boolean) => (
    <g key={x}>
      <Box x={x} y={4} w={172} h={252} fill={ok ? K.blueSoft : K.alertSoft} />
      <Mail x={x + 14} y={16} width={22} height={22} color={ok ? K.teal : K.alert} />
      <T x={x + 44} y={24} size={12} bold>
        {ok ? ["comunicaciones@", "la-iglesia"] : ["pedrito95@", "su-correo"]}
      </T>
      <Arrow
        points={[
          [x + 86, 50],
          [x + 86, 66],
        ]}
        color={K.muted}
      />
      <Box x={x + 14} y={70} w={144} h={40} fill={K.card} stroke={K.line} />
      <T x={x + 86} y={95} size={12.5} bold anchor="middle">
        página de la iglesia
      </T>
      <UserMinus x={x + 14} y={122} width={20} height={20} color={K.muted} />
      <T x={x + 42} y={137} size={12.5}>
        Pedro se muda
      </T>
      <Arrow
        points={[
          [x + 86, 148],
          [x + 86, 164],
        ]}
        color={ok ? K.teal : K.alert}
      />
      <T x={x + 86} y={188} size={13} bold anchor="middle">
        {ok ? ["Se retira su acceso", "y todo sigue"] : ["La página se va", "con él"]}
      </T>
      <Mark x={x + 86} y={232} ok={ok} />
    </g>
  );
  return (
    <Fig h={318}>
      {col(4, false)}
      {col(184, true)}
      <T x={180} y={278} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Más seguro todavía: dos administradores", "y verificación en dos pasos."]}
      </T>
    </Fig>
  );
}

export function TableroGestion() {
  const items: [string, number, string][] = [
    ["Plan cumplido", 0.7, "7 de 10"],
    ["Cultos transmitidos", 1, "4 de 4"],
    ["Servidores activos", 0.8, "8 de 10"],
    ["Avance en la Escuela", 0.5, "3 de 6"],
    ["Presupuesto usado", 0.6, "60 %"],
    ["Equipos que sirven", 0.9, "18 de 20"],
  ];
  const arc = (cx: number, cy: number, r: number, v: number) => {
    const a = Math.PI * (1 - v);
    return `M${cx - r},${cy} A${r},${r} 0 0 1 ${n1(cx + r * Math.cos(a))},${n1(cy - r * Math.sin(a))}`;
  };
  return (
    <Fig h={296}>
      {items.map(([t, v, s], i) => {
        const x = 4 + (i % 3) * 121;
        const y = 4 + Math.floor(i / 3) * 122;
        const cx = x + 55;
        const cy = y + 58;
        const c = v >= 0.8 ? "#0e7a75" : v >= 0.6 ? "#e08a00" : "#b8452f";
        const w = t.split(" ");
        return (
          <g key={t}>
            <Box x={x} y={y} w={110} h={114} />
            <path d={arc(cx, cy, 36, 1)} stroke="var(--border)" strokeWidth={11} fill="none" />
            <path d={arc(cx, cy, 36, v)} stroke={c} strokeWidth={11} fill="none" />
            <T x={cx} y={cy} size={13} bold anchor="middle">
              {s}
            </T>
            <T x={cx} y={y + 84} size={12} anchor="middle">
              {[
                w.slice(0, w.length > 2 ? w.length - 1 : 1).join(" "),
                w.slice(w.length > 2 ? w.length - 1 : 1).join(" "),
              ]}
            </T>
          </g>
        );
      })}
      <T x={180} y={268} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Míralo así: lo rojo es de lo que se habla", "en la próxima reunión. Cifras de ejemplo."]}
      </T>
    </Fig>
  );
}

export function MensualAnual() {
  const sheet = (
    x: number,
    title: string,
    sub: string,
    items: string[],
    c: string,
    stack: boolean,
  ) => (
    <g key={title}>
      {stack ? (
        <>
          <rect x={x + 10} y={4} width={160} height={214} rx={8} fill="#dbe3ea" stroke="#b9c8d5" />
          <rect x={x + 5} y={9} width={160} height={214} rx={8} fill="#eef2f5" stroke="#b9c8d5" />
        </>
      ) : null}
      <rect
        x={x}
        y={14}
        width={160}
        height={214}
        rx={8}
        fill="#fff"
        stroke="#b9c8d5"
        strokeWidth={1.5}
      />
      <rect x={x} y={14} width={160} height={44} rx={8} fill={c} />
      <T x={x + 80} y={33} size={13.5} bold fill="#fff" anchor="middle">
        {title}
      </T>
      <T x={x + 80} y={50} size={12} fill="#fff" anchor="middle">
        {sub}
      </T>
      {items.map((t, i) => (
        <g key={t}>
          <circle cx={x + 16} cy={77 + i * 25} r={4} fill={c} />
          <T x={x + 28} y={81.5 + i * 25} size={12.5} fill="#102d4d">
            {t}
          </T>
        </g>
      ))}
    </g>
  );
  return (
    <Fig h={292}>
      {sheet(
        4,
        "Mensual",
        "una sola página",
        ["qué se hizo", "indicadores", "logros", "dificultades", "necesidades", "lo que sigue"],
        "#066a9b",
        false,
      )}
      {sheet(
        184,
        "Anual",
        "la mirada completa",
        [
          "objetivos cumplidos",
          "resumen de cifras",
          "testimonios",
          "lo que aprendimos",
          "plan del otro año",
        ],
        "#0e7a75",
        true,
      )}
      <T x={180} y={254} size={12.5} bold fill={K.blueText} anchor="middle">
        {["Si haces bien los doce mensuales,", "el anual casi se escribe solo."]}
      </T>
    </Fig>
  );
}

export function IdaVueltaDistrito() {
  return (
    <Fig h={318}>
      <Box x={4} y={4} w={150} h={64} fill={K.blueSoft} stroke={K.blue} />
      <Church x={14} y={24} width={24} height={24} color={K.blue} />
      <T x={48} y={40} size={13.5} bold>
        Congregación
      </T>
      <Box x={206} y={4} w={150} h={64} fill={K.goldSoft} stroke={K.gold} />
      <Building2 x={216} y={24} width={24} height={24} color={K.gold} />
      <T x={250} y={33} size={13.5} bold>
        {["DECOM", "distrital"]}
      </T>
      <ArrowLeftRight x={167} y={23} width={26} height={26} color={K.teal} />
      <T x={4} y={98} size={13.5} bold fill={K.blueText}>
        Lo que envías
      </T>
      {["el reporte, en la fecha", "fotos de lo que pasó", "apoyo en eventos"].map((t, i) => (
        <g key={t}>
          <Box x={4} y={108 + i * 40} w={172} h={34} rx={9} />
          <T x={16} y={129.5 + i * 40} size={12.5}>
            {t}
          </T>
        </g>
      ))}
      <T x={184} y={98} size={13.5} bold fill={K.gold}>
        Lo que recibes
      </T>
      {["asesoría", "materiales oficiales", "capacitaciones"].map((t, i) => (
        <g key={t}>
          <Box x={184} y={108 + i * 40} w={172} h={34} rx={9} />
          <T x={196} y={129.5 + i * 40} size={12.5}>
            {t}
          </T>
        </g>
      ))}
      <Mark x={18} y={252} ok r={10} />
      <T x={38} y={257} size={13.5}>
        Por los canales oficiales
      </T>
      <Mark x={18} y={281} ok={false} r={10} />
      <T x={38} y={286} size={13.5}>
        Por el chat personal de alguien
      </T>
      <T x={180} y={312} size={12.5} bold fill={K.blueText} anchor="middle">
        Funciona cuando va en los dos sentidos.
      </T>
    </Fig>
  );
}
