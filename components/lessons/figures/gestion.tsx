import { Check } from "lucide-react";
import { Arrow, Fig, K, T } from "./kit";

export function Cronograma() {
  const x0 = 104;
  const week = 50;
  const tasks: [string, number, number][] = [
    ["Guion", 0, 1],
    ["Grabación", 1, 1],
    ["Edición", 2, 2],
  ];
  return (
    <Fig h={306}>
      {[0, 1, 2, 3, 4].map((w) => (
        <g key={w}>
          <rect x={x0 + w * week} y={26} width={week} height={218} fill={w % 2 ? "none" : K.soft} />
          <T x={x0 + w * week + week / 2} y={17} size={12} bold fill={K.muted} anchor="middle">
            {`Sem ${w + 1}`}
          </T>
        </g>
      ))}
      {tasks.map(([name, start, len], i) => {
        const y = 36 + i * 44;
        return (
          <g key={name}>
            <T x={4} y={y + 18} size={13.5} bold>
              {name}
            </T>
            <rect
              x={x0 + start * week + 2}
              y={y}
              width={len * week - 4}
              height={26}
              rx={8}
              fill={K.blue}
            />
          </g>
        );
      })}
      {/* Dependencias: el final de una abre la siguiente */}
      <Arrow
        points={[
          [x0 + 40, 62],
          [x0 + 40, 93],
          [x0 + 51, 93],
        ]}
        color={K.teal}
      />
      <Arrow
        points={[
          [x0 + 90, 106],
          [x0 + 90, 137],
          [x0 + 101, 137],
        ]}
        color={K.teal}
      />
      <T x={4} y={186} size={13.5} bold>
        Aprobación
      </T>
      <Arrow
        points={[
          [x0 + 190, 150],
          [x0 + 190, 170],
        ]}
        color={K.teal}
      />
      <rect
        x={x0 + 180}
        y={172}
        width={20}
        height={20}
        fill={K.gold}
        transform={`rotate(45 ${x0 + 190} 182)`}
      />
      <T x={x0 + 168} y={187} size={12} bold fill={K.gold} anchor="end">
        hito
      </T>
      <T x={4} y={230} size={13.5} bold>
        Publicación
      </T>
      <Arrow
        points={[
          [x0 + 205, 182],
          [x0 + 224, 182],
          [x0 + 224, 210],
        ]}
        color={K.teal}
      />
      <rect x={x0 + 202} y={212} width={46} height={26} rx={8} fill={K.blue} />
      {/* Convenciones */}
      <rect x={4} y={264} width={18} height={12} rx={4} fill={K.blue} />
      <T x={28} y={275} size={12}>
        tarea
      </T>
      <rect x={84} y={264} width={11} height={11} fill={K.gold} transform="rotate(45 89.5 269.5)" />
      <T x={104} y={275} size={12}>
        hito: fecha clave
      </T>
      <Arrow
        points={[
          [4, 295],
          [22, 295],
        ]}
        color={K.teal}
      />
      <T x={28} y={299} size={12}>
        dependencia: esta tarea espera a la anterior
      </T>
    </Fig>
  );
}

export function Riesgos() {
  const cells = [
    [K.goldSoft, "var(--fig-alert-soft)"],
    [K.soft, K.goldSoft],
  ];
  const list: [number, string, string][] = [
    [1, "Internet inestable", "prueba previa y datos móviles"],
    [2, "Retraso en la aprobación", "fechas en el cronograma"],
    [3, "Se enferma el editor", "segundo editor formado"],
  ];
  const onDot = (color: string) => (color === K.gold ? K.onGold : "#fff");
  const dots: [number, number, number, string][] = [
    [1, 288, 52, "var(--fig-alert)"],
    [2, 136, 62, K.gold],
    [3, 262, 150, K.gold],
  ];
  return (
    <Fig h={398}>
      {cells.map((row, r) =>
        row.map((fill, c) => (
          <rect
            key={`${r}${c}`}
            x={44 + c * 156}
            y={6 + r * 98}
            width={152}
            height={94}
            rx={10}
            fill={fill}
          />
        )),
      )}
      <text
        transform="translate(16 104) rotate(-90)"
        fontSize={12.5}
        fontWeight={700}
        fill={K.muted}
        textAnchor="middle"
      >
        Probabilidad
      </text>
      <text
        transform="translate(34 54) rotate(-90)"
        fontSize={12}
        fill={K.muted}
        textAnchor="middle"
      >
        alta
      </text>
      <text
        transform="translate(34 152) rotate(-90)"
        fontSize={12}
        fill={K.muted}
        textAnchor="middle"
      >
        baja
      </text>
      <T x={120} y={216} size={12} fill={K.muted} anchor="middle">
        bajo
      </T>
      <T x={276} y={216} size={12} fill={K.muted} anchor="middle">
        alto
      </T>
      <T x={198} y={233} size={12.5} bold fill={K.muted} anchor="middle">
        Impacto
      </T>
      <T x={212} y={92} size={12} bold>
        Prepárate primero
      </T>
      {dots.map(([n, cx, cy, color]) => (
        <g key={n}>
          <circle cx={cx} cy={cy} r={16} fill={color} />
          <T x={cx} y={cy + 5} size={15} bold fill={onDot(color)} anchor="middle">
            {String(n)}
          </T>
        </g>
      ))}
      {list.map(([n, risk, answer], i) => (
        <g key={n}>
          <circle cx={18} cy={266 + i * 48} r={12} fill={dots[i][3]} />
          <T x={18} y={270.5 + i * 48} size={13} bold fill={onDot(dots[i][3])} anchor="middle">
            {String(n)}
          </T>
          <T x={42} y={263 + i * 48} size={13.5} bold>
            {risk}
          </T>
          <T x={42} y={280 + i * 48} size={12.5} fill={K.muted}>
            {`Respuesta: ${answer}`}
          </T>
        </g>
      ))}
    </Fig>
  );
}

export function Tablero() {
  const cols: { name: string; color: string; cards: [string[], string][] }[] = [
    {
      name: "Pendiente",
      color: K.gold,
      cards: [
        [["Publicar", "el video"], "Ana"],
        [["Archivar", "materiales"], "Luis"],
      ],
    },
    { name: "En curso", color: K.blue, cards: [[["Editar", "el video"], "Marta"]] },
    {
      name: "Terminado",
      color: K.teal,
      cards: [
        [["Escribir", "el guion"], "Ana"],
        [["Grabar", "entrevistas"], "Luis"],
      ],
    },
  ];
  return (
    <Fig h={236}>
      {cols.map((col, c) => {
        const x = 4 + c * 119;
        return (
          <g key={col.name}>
            <rect x={x} y={4} width={114} height={204} rx={12} fill={K.soft} />
            <rect x={x} y={4} width={114} height={32} rx={12} fill={col.color} />
            <T
              x={x + 57}
              y={25}
              size={13.5}
              bold
              fill={col.color === K.gold ? K.onGold : "#fff"}
              anchor="middle"
            >
              {col.name}
            </T>
            {col.cards.map(([task, who], i) => (
              <g key={who + i}>
                <rect
                  x={x + 8}
                  y={44 + i * 80}
                  width={98}
                  height={72}
                  rx={8}
                  fill={K.card}
                  stroke={K.line}
                />
                <T x={x + 18} y={63 + i * 80} size={12.5} bold>
                  {task}
                </T>
                <T x={x + 18} y={104 + i * 80} size={12} fill={K.muted}>
                  {who}
                </T>
                {c === 2 ? (
                  <Check
                    x={x + 82}
                    y={90 + i * 80}
                    width={18}
                    height={18}
                    color={K.teal}
                    strokeWidth={3}
                  />
                ) : null}
              </g>
            ))}
          </g>
        );
      })}
      <T x={180} y={229} size={12.5} fill={K.muted} anchor="middle">
        Cada tarea avanza hacia la derecha
      </T>
    </Fig>
  );
}
