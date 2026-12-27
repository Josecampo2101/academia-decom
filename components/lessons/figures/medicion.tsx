import { Clock, Eye, Heart, Lock, TriangleAlert, Users } from "lucide-react";
import { Arrow, Badge, Box, Fig, K, Mark, T } from "./kit";

const NAVY = "#0b3970";
const n1 = (n: number) => Math.round(n * 10) / 10;

export function DatoIndicador() {
  return (
    <Fig h={294}>
      <Box x={4} y={4} w={352} h={76} />
      <T x={20} y={27} size={12.5} bold fill={K.muted}>
        UNA MÉTRICA
      </T>
      <T x={20} y={58} size={20} bold>
        340 reproducciones
      </T>
      <T x={346} y={58} size={12.5} fill={K.muted} anchor="end">
        ¿es bueno o malo?
      </T>
      <Arrow
        points={[
          [180, 84],
          [180, 104],
        ]}
      />
      <Box x={4} y={108} w={352} h={150} fill={K.blueSoft} stroke={K.blue} />
      <T x={20} y={131} size={12.5} bold fill={K.blueText}>
        UN INDICADOR
      </T>
      <T x={20} y={156} size={15} bold>
        Parte del culto que ven completa
      </T>
      {(
        [
          ["18 %", "hoy"],
          ["25 %", "la meta"],
          ["6 meses", "el plazo"],
        ] as const
      ).map(([a, b], i) => (
        <g key={a}>
          <rect
            x={20 + i * 110}
            y={172}
            width={100}
            height={66}
            rx={10}
            fill={i === 1 ? "#0e7a75" : i === 0 ? "#066a9b" : NAVY}
          />
          <T x={70 + i * 110} y={204} size={20} bold fill="#fff" anchor="middle">
            {a}
          </T>
          <T x={70 + i * 110} y={226} size={12.5} fill="#fff" anchor="middle">
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={284} size={12.5} bold fill={K.blueText} anchor="middle">
        El dato informa. El indicador te dice si avanzas.
      </T>
    </Fig>
  );
}

export function VanidadReal() {
  return (
    <Fig h={292}>
      <circle cx={104} cy={104} r={100} fill="#dbe6ee" />
      <T x={104} y={92} size={34} bold fill="#102d4d" anchor="middle">
        5.000
      </T>
      <T x={104} y={114} size={13} fill="#102d4d" anchor="middle">
        nos siguen
      </T>
      <circle cx={238} cy={174} r={9} fill="#e08a00" />
      <Arrow
        points={[
          [298, 128],
          [252, 164],
        ]}
        color={K.gold}
      />
      <T x={346} y={84} size={26} bold fill={K.gold} anchor="end">
        40
      </T>
      <T x={346} y={104} size={12.5} anchor="end">
        {["ven el culto", "completo"]}
      </T>
      <Box x={4} y={218} w={172} h={70} />
      <T x={90} y={241} size={13} bold anchor="middle">
        Se ve bien
      </T>
      <T x={90} y={260} size={12.5} fill={K.muted} anchor="middle">
        {["pero no dice si el", "mensaje llega"]}
      </T>
      <Box x={184} y={218} w={172} h={70} fill={K.goldSoft} stroke={K.gold} />
      <T x={270} y={241} size={13} bold anchor="middle">
        Este es el que importa
      </T>
      <T x={270} y={260} size={12.5} fill={K.muted} anchor="middle">
        {["¿qué hacemos para que", "sean 60?"]}
      </T>
    </Fig>
  );
}

export function LineaBase() {
  const v = [17, 19, 18];
  const Y = (k: number) => n1(196 - k * 6.4);
  return (
    <Fig h={306}>
      <Box x={4} y={4} w={352} h={216} />
      {["ene", "feb", "mar"].map((m, i) => (
        <g key={m}>
          <rect
            x={24 + i * 44}
            y={Y(v[i])}
            width={34}
            height={n1(196 - Y(v[i]))}
            rx={4}
            fill="#066a9b"
          />
          <T x={41 + i * 44} y={Y(v[i]) + 22} size={12} bold fill="#fff" anchor="middle">
            {`${v[i]} %`}
          </T>
          <T x={41 + i * 44} y={212} size={12} anchor="middle">
            {m}
          </T>
        </g>
      ))}
      <path d={`M16,${Y(18)} H346`} stroke={K.muted} strokeWidth={2} strokeDasharray="5 4" />
      <T x={346} y={Y(18) + 17} size={12.5} bold fill={K.muted} anchor="end">
        línea base: 18 %
      </T>
      <path
        d={`M166,${Y(18)} L306,${Y(25)}`}
        stroke={K.teal}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={306} cy={Y(25)} r={8} fill={K.teal} />
      <T x={306} y={Y(25) - 14} size={13.5} bold fill={K.tealText} anchor="middle">
        meta: 25 %
      </T>
      <T x={306} y={212} size={12} anchor="middle">
        sep
      </T>
      <T x={180} y={246} size={13} bold anchor="middle">
        (17 + 19 + 18) ÷ 3 = 18
      </T>
      <T x={180} y={268} size={12.5} fill={K.muted} anchor="middle">
        {["Se compara contigo mismo, no con", "la iglesia más grande de la ciudad."]}
      </T>
    </Fig>
  );
}

export function TasaTotal() {
  const card = (x: number, name: string, n: string, a: string, t: string, win: boolean) => (
    <g key={name}>
      <Box
        x={x}
        y={4}
        w={172}
        h={186}
        fill={win ? K.blueSoft : K.soft}
        stroke={win ? K.teal : undefined}
      />
      <T x={x + 86} y={28} size={14} bold anchor="middle">
        {name}
      </T>
      <Heart x={x + 20} y={42} width={20} height={20} color={K.alert} />
      <T x={x + 50} y={58} size={14}>
        {`${n} interacciones`}
      </T>
      <Eye x={x + 20} y={70} width={20} height={20} color={K.blue} />
      <T x={x + 50} y={86} size={14}>
        {`${a} la vieron`}
      </T>
      <path d={`M${x + 20},102 H${x + 152}`} stroke={K.line} strokeWidth={2} />
      <T x={x + 86} y={142} size={30} bold fill={win ? K.tealText : K.muted} anchor="middle">
        {t}
      </T>
      <T x={x + 86} y={166} size={12.5} fill={K.muted} anchor="middle">
        {`${n} ÷ ${a} × 100`}
      </T>
    </g>
  );
  return (
    <Fig h={268}>
      {card(4, "El afiche", "90", "3.000", "3 %", false)}
      {card(184, "El testimonio", "40", "500", "8 %", true)}
      <Mark x={270} y={210} ok />
      <T x={180} y={242} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "El afiche tuvo más del doble de interacciones.",
          "Pero el testimonio movió mucho más a quien lo vio.",
        ]}
      </T>
    </Fig>
  );
}

export function CurvaCulto() {
  return (
    <Fig h={320}>
      <Box x={4} y={4} w={352} h={206} />
      <rect x={138} y={14} width={62} height={166} fill="#e08a00" opacity={0.2} />
      <T x={169} y={30} size={12} bold fill={K.gold} anchor="middle">
        anuncios
      </T>
      <path
        d="M20,176 L44,118 L70,70 L104,54 L138,52 L168,84 L200,108 L240,112 L290,110 L326,116 L346,134 V180 H20 Z"
        fill={K.blueSoft}
      />
      <path
        d="M20,176 L44,118 L70,70 L104,54 L138,52 L168,84 L200,108 L240,112 L290,110 L326,116 L346,134"
        stroke={K.blue}
        strokeWidth={4}
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx={138} cy={52} r={6} fill={K.blue} />
      <circle cx={200} cy={108} r={6} fill={K.alert} />
      <T x={128} y={46} size={14} bold anchor="end">
        100
      </T>
      <T x={212} y={100} size={14} bold fill={K.alert}>
        60
      </T>
      <path d="M16,180 H348" stroke={K.muted} strokeWidth={2} />
      {["inicio", "alabanza", "", "prédica", "cierre"].map((t, i) => (
        <T key={i} x={[34, 100, 169, 256, 334][i]} y={199} size={12} fill={K.muted} anchor="middle">
          {t}
        </T>
      ))}
      <T x={180} y={236} size={13.5} bold anchor="middle">
        De 100 que estaban, 40 se fueron ahí
      </T>
      <T x={180} y={256} size={12.5} fill={K.muted} anchor="middle">
        y ya no volvieron para la prédica
      </T>
      <Box x={4} y={270} w={352} h={44} fill={K.blueSoft} />
      <T x={180} y={297} size={13} bold anchor="middle">
        Propuesta: anuncios cortos, y al final
      </T>
    </Fig>
  );
}

export function BaseOrdenada() {
  const head = ["Fecha", "Red", "Pilar", "Alcance", "Interac."];
  const rows = [
    ["2 mar.", "Facebook", "Testimonio", "500", "40"],
    ["5 mar.", "Instagram", "Invitación", "820", "31"],
    ["7 mar.", "YouTube", "Edificación", "1.200", "66"],
  ];
  const X = [14, 72, 146, 236, 298];
  return (
    <Fig h={284}>
      <Box x={4} y={24} w={352} h={150} fill={K.card} stroke={K.line} />
      <path d="M4,36 a12,12 0 0 1 12,-12 H344 a12,12 0 0 1 12,12 V54 H4 Z" fill={NAVY} />
      {head.map((t, i) => (
        <T key={t} x={X[i]} y={44} size={12} bold fill="#fff">
          {t}
        </T>
      ))}
      <rect x={6} y={94} width={348} height={40} rx={6} fill={K.goldSoft} />
      {rows.map((r, i) => (
        <g key={i}>
          {r.map((v, k) => (
            <T key={k} x={X[k]} y={79 + i * 40} size={12}>
              {v}
            </T>
          ))}
        </g>
      ))}
      <rect
        x={230}
        y={20}
        width={60}
        height={158}
        rx={8}
        fill="none"
        stroke={K.teal}
        strokeWidth={3}
      />
      <T x={260} y={14} size={12.5} bold fill={K.tealText} anchor="middle">
        una columna: un dato
      </T>
      <rect
        x={4}
        y={190}
        width={18}
        height={16}
        rx={4}
        fill={K.goldSoft}
        stroke={K.gold}
        strokeWidth={1.5}
      />
      <T x={32} y={203} size={13}>
        una fila: una publicación
      </T>
      <Box x={4} y={218} w={352} h={60} fill={K.blueSoft} />
      <T x={180} y={241} size={12.5} anchor="middle">
        {[
          "Descarga siempre el mismo rango: el mes completo.",
          "Si mezclas 15 días con 30, no puedes comparar.",
        ]}
      </T>
    </Fig>
  );
}

export function SinNombres() {
  return (
    <Fig h={296}>
      <Mark x={90} y={16} ok={false} />
      <Mark x={270} y={16} ok />
      <rect
        x={4}
        y={36}
        width={172}
        height={150}
        rx={10}
        fill="#fff"
        stroke="#b8452f"
        strokeWidth={2}
      />
      <T x={16} y={58} size={12} bold fill="#102d4d">
        Visitantes del domingo
      </T>
      {["Laura M. · 300 000 0001", "Jorge P. · 300 000 0002", "Rosa G. · 300 000 0003"].map(
        (t, i) => (
          <T key={t} x={16} y={86 + i * 28} size={11.5} fill="#102d4d">
            {t}
          </T>
        ),
      )}
      <T x={16} y={172} size={11.5} bold fill="#8f3422">
        nombres y teléfonos
      </T>
      <rect
        x={184}
        y={36}
        width={172}
        height={150}
        rx={10}
        fill="#fff"
        stroke="#0e7a75"
        strokeWidth={2}
      />
      <T x={196} y={58} size={12} bold fill="#102d4d">
        ¿Cómo se enteró?
      </T>
      {(
        [
          ["Lo invitaron", 7],
          ["Redes", 3],
          ["Afiche", 2],
        ] as const
      ).map(([t, n], i) => (
        <g key={t}>
          <T x={196} y={88 + i * 30} size={12} fill="#102d4d">
            {t}
          </T>
          {Array.from({ length: Math.min(n, 5) }, (_, k) =>
            k < 4 ? (
              <path
                key={k}
                d={`M${276 + k * 6},${76 + i * 30} v15`}
                stroke="#0e7a75"
                strokeWidth={2.4}
              />
            ) : (
              <path key={k} d={`M272,${88 + i * 30} l26,-10`} stroke="#0e7a75" strokeWidth={2.4} />
            ),
          )}
          {n > 5
            ? Array.from({ length: n - 5 }, (_, k) => (
                <path
                  key={k}
                  d={`M${308 + k * 6},${76 + i * 30} v15`}
                  stroke="#0e7a75"
                  strokeWidth={2.4}
                />
              ))
            : null}
          <T x={346} y={88 + i * 30} size={13} bold fill="#0b5753" anchor="end">
            {String(n)}
          </T>
        </g>
      ))}
      <T x={196} y={176} size={11.5} bold fill="#0b5753">
        solo cuántos
      </T>
      <Lock x={8} y={204} width={22} height={22} color={K.gold} />
      <T x={40} y={215} size={13}>
        {["Los datos de quien pide una visita los guarda", "quien lo va a llamar, no esta tabla."]}
      </T>
      <T x={180} y={272} size={12.5} bold fill={K.blueText} anchor="middle">
        Para decidir basta el número.
      </T>
    </Fig>
  );
}

export function RevisarTabla() {
  const rows: [string, string, boolean][] = [
    ["enero", "1.050", false],
    ["febrero", "", true],
    ["marzo", "12.000", true],
    ["abril", "1.180", false],
    ["mayo", "640", true],
  ];
  const notes: [string, string][] = [
    ["Vacía", "¿no se publicó o nadie lo anotó?"],
    ["Rara", "eran 1.200: sobra un cero"],
    ["Con nota", "«la red cambió cómo cuenta el alcance»"],
  ];
  let k = 0;
  return (
    <Fig h={316}>
      <Box x={60} y={4} w={240} h={188} fill={K.card} stroke={K.line} />
      <path d="M60,16 a12,12 0 0 1 12,-12 H288 a12,12 0 0 1 12,12 V34 H60 Z" fill={NAVY} />
      <T x={80} y={24} size={13} bold fill="#fff">
        Mes
      </T>
      <T x={250} y={24} size={13} bold fill="#fff" anchor="end">
        Alcance
      </T>
      {rows.map(([m, v, bad], i) => {
        const y = 36 + i * 31;
        if (bad) k += 1;
        return (
          <g key={m}>
            {bad ? <rect x={62} y={y} width={236} height={29} rx={6} fill={K.alertSoft} /> : null}
            <T x={80} y={y + 20} size={13}>
              {m}
            </T>
            <T x={250} y={y + 20} size={13} bold={bad} anchor="end">
              {v || "—"}
            </T>
            {bad ? <Badge x={280} y={y + 14.5} n={k} /> : null}
          </g>
        );
      })}
      {notes.map(([a, b], i) => (
        <g key={a}>
          <Badge x={18} y={214 + i * 30} n={i + 1} />
          <T x={40} y={218.5 + i * 30} size={13.5} bold>
            {a}
          </T>
          <T x={106} y={218.5 + i * 30} size={12.5} fill={K.muted}>
            {b}
          </T>
        </g>
      ))}
      <T x={180} y={309} size={12.5} bold fill={K.blueText} anchor="middle">
        Revísala antes de sacar conclusiones.
      </T>
    </Fig>
  );
}

export function MedianaViral() {
  const v = [200, 220, 250, 260, 2000];
  const H = (k: number) => n1(k * 0.074);
  return (
    <Fig h={306}>
      <T x={4} y={16} size={13} bold>
        Vistas de cinco videos
      </T>
      <Box x={4} y={26} w={352} h={186} />
      {v.map((k, i) => (
        <g key={k}>
          <rect
            x={24 + i * 66}
            y={190 - H(k)}
            width={46}
            height={H(k)}
            rx={4}
            fill={i === 4 ? "#b8452f" : i === 2 ? "#0e7a75" : "#066a9b"}
          />
          <T
            x={47 + i * 66}
            y={i === 4 ? 36 + 4 : 184 - H(k)}
            size={12.5}
            bold
            fill={i === 4 ? K.fg : K.fg}
            anchor="middle"
          >
            {i === 4 ? "" : String(k)}
          </T>
          <T x={47 + i * 66} y={206} size={12} fill={K.muted} anchor="middle">
            {i === 4 ? "el viral" : `video ${i + 1}`}
          </T>
        </g>
      ))}
      <T x={274} y={60} size={13} bold anchor="end">
        2.000
      </T>
      <path
        d={`M14,${190 - H(586)} H282`}
        stroke={K.alert}
        strokeWidth={2.5}
        strokeDasharray="6 4"
      />
      <T x={18} y={186 - H(586) - 3} size={12.5} bold fill={K.alert}>
        promedio: 586
      </T>
      <Mark x={18} y={234} ok={false} r={10} />
      <T x={36} y={239} size={13}>
        «Nos ven unos 586»: ningún video tuvo eso.
      </T>
      <Mark x={18} y={262} ok r={10} />
      <T x={36} y={267} size={13}>
        «Lo normal son 250»: la mediana, el del medio.
      </T>
      <T x={180} y={298} size={12.5} bold fill={K.blueText} anchor="middle">
        Ordénalos de menor a mayor y toma el del centro.
      </T>
    </Fig>
  );
}

export function MismoMes() {
  const a = [40, 44, 78, 50, 46, 44];
  const b = [52, 56, 92, 64, 58, 57];
  const pt = (v: number[], i: number) => `${30 + i * 60},${n1(178 - v[i] * 1.55)}`;
  return (
    <Fig h={312}>
      <Box x={4} y={4} w={352} h={206} />
      <rect x={122} y={12} width={56} height={176} fill="#e08a00" opacity={0.18} />
      <polyline
        points={a.map((_, i) => pt(a, i)).join(" ")}
        fill="none"
        stroke={K.muted}
        strokeWidth={3}
        strokeDasharray="6 5"
      />
      <polyline
        points={b.map((_, i) => pt(b, i)).join(" ")}
        fill="none"
        stroke={K.blue}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {["ene", "feb", "mar", "abr", "may", "jun"].map((m, i) => (
        <T key={m} x={30 + i * 60} y={203} size={12} fill={K.muted} anchor="middle">
          {m}
        </T>
      ))}
      <T x={346} y={78} size={12.5} bold fill={K.blueText} anchor="end">
        este año
      </T>
      <T x={346} y={128} size={12.5} bold fill={K.muted} anchor="end">
        el año pasado
      </T>
      <T x={186} y={30} size={12} bold fill={K.gold}>
        Semana Santa
      </T>
      <Mark x={18} y={232} ok={false} r={10} />
      <T x={36} y={237} size={13}>
        «En abril nos fue mal, bajamos»
      </T>
      <Mark x={18} y={260} ok r={10} />
      <T x={36} y={265} size={13}>
        «Abril va mejor que abril del año pasado»
      </T>
      <T x={180} y={298} size={12.5} bold fill={K.blueText} anchor="middle">
        Compara mes con el mismo mes.
      </T>
    </Fig>
  );
}

export function PicoTendencia() {
  const chart = (x: number, v: number[], hot: number, c: string) => (
    <g key={x}>
      <Box x={x} y={4} w={172} h={136} />
      {v.map((k, i) => (
        <rect
          key={i}
          x={x + 14 + i * 25}
          y={126 - k}
          width={19}
          height={k}
          rx={3}
          fill={i === hot ? "#e08a00" : c}
        />
      ))}
    </g>
  );
  return (
    <Fig h={316}>
      {chart(4, [34, 36, 34, 104, 36, 35], 3, "#8fa3b7")}
      {chart(184, [34, 44, 54, 66, 80, 98], -1, "#0e7a75")}
      <T x={90} y={162} size={14} bold anchor="middle">
        Un pico
      </T>
      <T x={90} y={180} size={12.5} fill={K.muted} anchor="middle">
        {["subió una vez", "y volvió a lo mismo"]}
      </T>
      <T x={270} y={162} size={14} bold anchor="middle">
        Una tendencia
      </T>
      <T x={270} y={180} size={12.5} fill={K.muted} anchor="middle">
        {["sube mes a mes,", "sin un día especial"]}
      </T>
      <Box x={4} y={212} w={352} h={76} fill={K.goldSoft} stroke={K.gold} />
      <TriangleAlert x={16} y={236} width={26} height={26} color={K.gold} />
      <T x={54} y={235} size={12.5}>
        {[
          "Tampoco creas que una cosa causó la otra solo",
          "porque pasaron juntas: cambiaste el logo y subió",
          "la audiencia… en plena Semana Santa.",
        ]}
      </T>
      <T x={180} y={308} size={12.5} bold fill={K.blueText} anchor="middle">
        Pregunta siempre: ¿qué más pasó ese mes?
      </T>
    </Fig>
  );
}

export function HojaTablero() {
  const rows: [string, string, string, string, 0 | 1 | 2][] = [
    ["Cultos transmitidos", "4 de 4", "4", "igual", 0],
    ["Retención", "16 %", "25 %", "−2", 2],
    ["Interacción", "4,6 %", "5 %", "+0,8", 1],
    ["Visitantes por redes", "3", "3", "+1", 0],
    ["Servidores activos", "8", "10", "+1", 1],
  ];
  const X = [14, 156, 212, 266];
  return (
    <Fig h={316}>
      <Box x={4} y={4} w={352} h={222} fill={K.card} stroke={K.line} />
      <path d="M4,16 a12,12 0 0 1 12,-12 H344 a12,12 0 0 1 12,12 V34 H4 Z" fill={NAVY} />
      {["Indicador", "Hoy", "Meta", "Cambio"].map((t, i) => (
        <T key={t} x={X[i]} y={24} size={12} bold fill="#fff">
          {t}
        </T>
      ))}
      {rows.map(([a, b, c, d, s], i) => {
        const y = 36 + i * 37.5;
        return (
          <g key={a}>
            {i % 2 ? <rect x={5} y={y} width={350} height={37} fill={K.soft} /> : null}
            <T x={X[0]} y={y + 23.5} size={12.5}>
              {a}
            </T>
            <T x={X[1]} y={y + 23.5} size={13} bold>
              {b}
            </T>
            <T x={X[2]} y={y + 23.5} size={12.5} fill={K.muted}>
              {c}
            </T>
            <T x={X[3]} y={y + 23.5} size={12.5}>
              {d}
            </T>
            <circle cx={338} cy={y + 19} r={9} fill={["#0e9f6e", "#ffbd00", "#e0523a"][s]} />
          </g>
        );
      })}
      {(
        [
          ["#0e9f6e", "cumple", 40],
          ["#ffbd00", "cerca", 148],
          ["#e0523a", "lejos", 248],
        ] as const
      ).map(([c, t, x]) => (
        <g key={t}>
          <circle cx={x} cy={248} r={8} fill={c} />
          <T x={x + 15} y={252.5} size={13}>
            {t}
          </T>
        </g>
      ))}
      <T x={180} y={282} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "En diez segundos el pastor ve que hay que hablar",
          "de la retención. Cifras de ejemplo.",
        ]}
      </T>
    </Fig>
  );
}

export function GraficoCorrecto() {
  const parts = [14, 13, 12, 11, 11, 10, 9, 8, 7, 5];
  const cols = [
    "#0b3970",
    "#066a9b",
    "#4aa3cf",
    "#0e7a75",
    "#5fae7a",
    "#7a5aa6",
    "#b8452f",
    "#c4622d",
    "#8a5f00",
    "#56697f",
  ];
  let acc = 0;
  const P = (p: number, r: number) => {
    const a = (p / 100) * Math.PI * 2 - Math.PI / 2;
    return `${n1(90 + r * Math.cos(a))},${n1(82 + r * Math.sin(a))}`;
  };
  return (
    <Fig h={320}>
      <Box x={4} y={4} w={172} h={156} fill={K.alertSoft} />
      {parts.map((p, i) => {
        const s = acc;
        acc += p;
        return (
          <path key={i} d={`M90,82 L${P(s, 62)} A62,62 0 0 1 ${P(acc, 62)} Z`} fill={cols[i]} />
        );
      })}
      <Box x={184} y={4} w={172} h={156} fill={K.blueSoft} />
      {(
        [
          ["Testimonio", 118],
          ["Edificación", 60],
          ["Invitación", 42],
          ["Anuncios", 24],
        ] as const
      ).map(([t, w], i) => (
        <g key={t}>
          <T x={196} y={24 + i * 34} size={11.5}>
            {t}
          </T>
          <rect
            x={196}
            y={29 + i * 34}
            width={w}
            height={13}
            rx={3}
            fill={i ? "#8fa3b7" : "#0e7a75"}
          />
        </g>
      ))}
      <Mark x={90} y={180} ok={false} />
      <Mark x={270} y={180} ok />
      <T x={90} y={208} size={13} bold anchor="middle">
        ¿Cuál es mayor?
      </T>
      <T x={270} y={208} size={13} bold anchor="middle">
        Se ve de una
      </T>
      <Box x={4} y={222} w={352} h={94} />
      <path
        d="M18,262 L36,248 L54,254 L74,234"
        stroke={K.blue}
        strokeWidth={4}
        fill="none"
        strokeLinejoin="round"
      />
      <T x={90} y={253} size={13}>
        cómo cambia en el tiempo: líneas
      </T>
      {[14, 24, 9].map((h, i) => (
        <rect key={i} x={20 + i * 19} y={304 - h} width={14} height={h} rx={2} fill={K.teal} />
      ))}
      <T x={90} y={298} size={13}>
        cuál es mayor: barras
      </T>
    </Fig>
  );
}

export function EscalaHonesta() {
  const chart = (x: number, ok: boolean) => {
    const v = ok ? [100, 104] : [22, 104];
    return (
      <g key={x}>
        <Box x={x} y={4} w={172} h={156} fill={ok ? K.blueSoft : K.alertSoft} />
        <path d={`M${x + 40},14 V136 H${x + 160}`} stroke={K.muted} strokeWidth={2} fill="none" />
        <T x={x + 35} y={32} size={11} fill={K.muted} anchor="end">
          520
        </T>
        <T x={x + 35} y={138} size={11} bold={!ok} fill={ok ? K.muted : K.alert} anchor="end">
          {ok ? "0" : "495"}
        </T>
        {v.map((h, i) => (
          <g key={i}>
            <rect
              x={x + 54 + i * 52}
              y={135 - h}
              width={40}
              height={h}
              rx={3}
              fill={i ? (ok ? "#0e7a75" : "#b8452f") : "#8fa3b7"}
            />
            <T x={x + 74 + i * 52} y={153} size={11.5} anchor="middle">
              {i ? "abril" : "marzo"}
            </T>
          </g>
        ))}
      </g>
    );
  };
  return (
    <Fig h={296}>
      {chart(4, false)}
      {chart(184, true)}
      <Mark x={90} y={180} ok={false} />
      <Mark x={270} y={180} ok />
      <T x={90} y={208} size={13} bold anchor="middle">
        «¡Nos disparamos!»
      </T>
      <T x={90} y={226} size={12.5} fill={K.muted} anchor="middle">
        la escala empieza en 495
      </T>
      <T x={270} y={208} size={13} bold anchor="middle">
        «Subimos un 4 %»
      </T>
      <T x={270} y={226} size={12.5} fill={K.muted} anchor="middle">
        la escala empieza en 0
      </T>
      <Box x={4} y={240} w={352} h={50} fill={K.goldSoft} stroke={K.gold} />
      <T x={180} y={261} size={12.5} anchor="middle">
        {["Los dos muestran los mismos números: 500 y 520.", "Solo uno dice la verdad."]}
      </T>
    </Fig>
  );
}

export function CicloMejora() {
  const items: [number, number, string, string[], string][] = [
    [4, 4, "1. Planear", ["«Si acortamos la", "espera, se quedan»"], "#066a9b"],
    [220, 4, "2. Hacer", ["cuatro domingos con", "2 minutos de espera"], "#0e7a75"],
    [220, 170, "3. Verificar", ["retención: de 18 %", "a 23 %"], "#7a5aa6"],
    [4, 170, "4. Actuar", ["se adopta y se", "busca otra mejora"], "#8a5f00"],
  ];
  return (
    <Fig h={296}>
      {items.map(([x, y, a, b, c]) => (
        <g key={a}>
          <Box x={x} y={y} w={136} h={86} />
          <rect x={x} y={y} width={136} height={30} rx={12} fill={c} />
          <T x={x + 68} y={y + 20} size={14} bold fill="#fff" anchor="middle">
            {a}
          </T>
          <T x={x + 68} y={y + 52} size={12.5} anchor="middle">
            {b}
          </T>
        </g>
      ))}
      <Arrow
        points={[
          [146, 47],
          [212, 47],
        ]}
      />
      <Arrow
        points={[
          [288, 96],
          [288, 162],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [214, 213],
          [148, 213],
        ]}
      />
      <Arrow
        points={[
          [72, 164],
          [72, 98],
        ]}
        color={K.gold}
      />
      <T x={180} y={126} size={13} bold anchor="middle">
        {["Un cambio", "pequeño", "cada vez"]}
      </T>
      <T x={180} y={284} size={12.5} bold fill={K.blueText} anchor="middle">
        Medir y no cambiar nada es solo curiosidad.
      </T>
    </Fig>
  );
}

export function UnaVariable() {
  const rows: [string, string, string][] = [
    ["Tema", "devocional", "devocional"],
    ["Duración", "1 minuto", "1 minuto"],
    ["Portada", "la misma", "la misma"],
    ["Hora", "10 a. m.", "8 p. m."],
  ];
  return (
    <Fig h={318}>
      <T x={166} y={20} size={14} bold anchor="middle">
        Prueba A
      </T>
      <T x={290} y={20} size={14} bold anchor="middle">
        Prueba B
      </T>
      {rows.map(([a, b, c], i) => {
        const y = 32 + i * 42;
        const hot = i === 3;
        return (
          <g key={a}>
            <Box
              x={4}
              y={y}
              w={352}
              h={35}
              rx={9}
              fill={hot ? K.goldSoft : K.soft}
              stroke={hot ? K.gold : undefined}
            />
            <T x={14} y={y + 22.5} size={13} bold>
              {a}
            </T>
            <T
              x={166}
              y={y + 22.5}
              size={13}
              bold={hot}
              fill={hot ? K.fg : K.muted}
              anchor="middle"
            >
              {b}
            </T>
            <T
              x={290}
              y={y + 22.5}
              size={13}
              bold={hot}
              fill={hot ? K.fg : K.muted}
              anchor="middle"
            >
              {c}
            </T>
          </g>
        );
      })}
      <Clock x={76} y={165} width={20} height={20} color={K.gold} />
      <T x={14} y={234} size={13} bold>
        Vistas
      </T>
      <rect x={126} y={216} width={80} height={28} rx={6} fill="#8fa3b7" />
      <T x={166} y={235} size={13} bold fill="#102d4d" anchor="middle">
        200
      </T>
      <rect x={236} y={216} width={108} height={28} rx={6} fill="#0e7a75" />
      <T x={290} y={235} size={13} bold fill="#fff" anchor="middle">
        270
      </T>
      <T x={180} y={272} size={12.5} bold fill={K.blueText} anchor="middle">
        {[
          "Solo cambió la hora: ya sabes por qué subió.",
          "Repítelo cuatro semanas antes de creerlo.",
        ]}
      </T>
      <T x={180} y={312} size={12} fill={K.muted} anchor="middle">
        Cifras de ejemplo: un 35 % más.
      </T>
    </Fig>
  );
}

export function MemoriaPruebas() {
  const rows: [string, string, string, string, string][] = [
    ["Publicar a las 8 p. m.", "+35 % de vistas", "se queda", "Ana", "#0e7a75"],
    ["Portada con más texto", "−12 % de clics", "se descarta", "Marta", "#b8452f"],
    ["Prédica en 3 partes", "casi igual", "se repite", "Luis", "#8a5f00"],
  ];
  return (
    <Fig h={286}>
      {rows.map(([a, b, c, who, col], i) => {
        const y = 4 + i * 72;
        return (
          <g key={a}>
            <Box x={4} y={y} w={352} h={64} />
            <rect x={4} y={y} width={6} height={64} rx={3} fill={col} />
            <T x={22} y={y + 25} size={14} bold>
              {a}
            </T>
            <T x={22} y={y + 47} size={13} fill={K.muted}>
              {`${b} · ${who}`}
            </T>
            <rect x={258} y={y + 18} width={88} height={28} rx={14} fill={col} />
            <T x={302} y={y + 36.5} size={12.5} bold fill="#fff" anchor="middle">
              {c}
            </T>
          </g>
        );
      })}
      <Users x={8} y={228} width={24} height={24} color={K.blue} />
      <T x={42} y={238} size={13} bold>
        La que no funcionó también se anota
      </T>
      <T x={42} y={257} size={12.5} fill={K.muted}>
        {["Así nadie la repite el año entrante, cuando", "cambie el equipo."]}
      </T>
    </Fig>
  );
}
