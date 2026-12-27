import {
  AudioLines,
  Camera,
  Globe,
  Laptop,
  Mic,
  Monitor,
  Projector,
  SlidersVertical,
  Speaker,
  Split,
  Usb,
} from "lucide-react";
import { Arrow, Fig, K, Node, T } from "./kit";

export function TresCaminos() {
  return (
    <Fig h={404}>
      <T x={8} y={16} size={13} bold fill={K.blueText}>
        1 · Sonido para el público
      </T>
      <Node x={8} y={26} icon={Mic} label="Micrófonos" />
      <Arrow
        points={[
          [106, 59],
          [130, 59],
        ]}
      />
      <Node x={132} y={26} icon={SlidersVertical} label="Consola" />
      <Arrow
        points={[
          [230, 59],
          [254, 59],
        ]}
      />
      <Node x={256} y={26} icon={Speaker} label="Parlantes" />

      <T x={8} y={122} size={13} bold fill={K.tealText}>
        2 · Imagen para las pantallas
      </T>
      <Node x={8} y={132} icon={Laptop} label={["Computador", "de letras"]} color={K.teal} h={70} />
      <Arrow
        points={[
          [106, 167],
          [254, 167],
        ]}
        color={K.teal}
      />
      <T x={180} y={158} size={12} fill={K.muted} anchor="middle">
        cable HDMI
      </T>
      <Node x={256} y={132} icon={Projector} label="Proyector" color={K.teal} h={70} />

      <T x={8} y={232} size={13} bold fill={K.gold}>
        3 · Todo junto, para internet
      </T>
      {(
        [
          [Mic, "Sonido", 244],
          [Laptop, "Letras", 294],
          [Camera, "Cámara", 344],
        ] as const
      ).map(([Icon, label, y]) => (
        <g key={label}>
          <rect
            x={8}
            y={y}
            width={96}
            height={40}
            rx={10}
            fill={K.goldSoft}
            stroke={K.gold}
            strokeWidth={1.5}
          />
          <Icon x={16} y={y + 11} width={18} height={18} color={K.gold} />
          <T x={40} y={y + 25} size={12.5} bold>
            {label}
          </T>
          <path d={`M104,${y + 20} H118 V314`} stroke={K.gold} strokeWidth={2.5} fill="none" />
        </g>
      ))}
      <Arrow
        points={[
          [118, 314],
          [132, 314],
        ]}
        color={K.gold}
      />
      <Node
        x={134}
        y={279}
        h={70}
        icon={Monitor}
        label={["Computador", "de transmisión"]}
        w={108}
        color={K.gold}
        tint={K.goldSoft}
      />
      <Arrow
        points={[
          [244, 314],
          [262, 314],
        ]}
        color={K.gold}
      />
      <Node
        x={264}
        y={279}
        h={70}
        w={88}
        icon={Globe}
        label="Internet"
        color={K.gold}
        tint={K.goldSoft}
      />
    </Fig>
  );
}

export function RutaAudio() {
  return (
    <Fig h={416}>
      <Node x={24} y={6} w={120} icon={Mic} label={["Micrófonos e", "instrumentos"]} h={70} />
      <Arrow
        points={[
          [84, 78],
          [84, 110],
        ]}
      />
      <Node x={24} y={114} w={120} icon={SlidersVertical} label="Consola" />
      {/* Salida principal: el templo */}
      <Arrow
        points={[
          [146, 147],
          [222, 147],
        ]}
        color={K.muted}
      />
      <T x={184} y={138} size={11.5} fill={K.muted} anchor="middle">
        principal
      </T>
      <Node x={226} y={114} w={120} icon={Speaker} label="Parlantes" color={K.muted} />
      <T x={286} y={198} size={12} fill={K.muted} anchor="middle">
        lo que oye el templo
      </T>
      {/* Auxiliar: la transmisión */}
      <Arrow
        points={[
          [84, 182],
          [84, 224],
        ]}
        color={K.teal}
      />
      <T x={96} y={207} size={12} bold fill={K.tealText}>
        salida auxiliar
      </T>
      <Node
        x={24}
        y={228}
        w={120}
        icon={AudioLines}
        label={["Interfaz", "de audio"]}
        color={K.teal}
        h={70}
      />
      <Arrow
        points={[
          [84, 300],
          [84, 338],
        ]}
        color={K.teal}
      />
      <T x={96} y={323} size={12} bold fill={K.tealText}>
        cable USB
      </T>
      <Node
        x={24}
        y={342}
        w={120}
        icon={Monitor}
        label={["Computador", "de transmisión"]}
        color={K.teal}
        h={70}
      />
      <rect x={166} y={250} width={186} height={138} rx={14} fill={K.soft} />
      <T x={182} y={276} size={13.5} bold fill={K.tealText}>
        Su propia mezcla
      </T>
      <T x={182} y={299} size={12.5}>
        {[
          "Quien opera la consola",
          "puede subir la voz para",
          "internet sin cambiar",
          "lo que suena en el",
          "templo.",
        ]}
      </T>
    </Fig>
  );
}

export function Divisor() {
  return (
    <Fig h={308}>
      <Node
        x={110}
        y={6}
        w={140}
        h={70}
        icon={Laptop}
        label={["Computador de", "presentaciones"]}
      />
      <Arrow
        points={[
          [180, 78],
          [180, 106],
        ]}
      />
      <T x={192} y={97} size={12} fill={K.muted}>
        una sola salida
      </T>
      <rect x={96} y={110} width={168} height={54} rx={12} fill={K.blue} />
      <Split x={112} y={125} width={24} height={24} color="#fff" />
      <T x={146} y={142} size={15} bold fill="#fff">
        Divisor HDMI
      </T>
      <Arrow
        points={[
          [140, 166],
          [140, 190],
          [76, 190],
          [76, 218],
        ]}
      />
      <Arrow
        points={[
          [220, 166],
          [220, 190],
          [284, 190],
          [284, 218],
        ]}
      />
      <Node x={16} y={222} w={120} icon={Projector} label="Proyector" />
      <Node x={224} y={222} w={120} icon={Usb} label="Capturadora" color={K.teal} />
      <T x={76} y={304} size={12} fill={K.muted} anchor="middle">
        letras en el templo
      </T>
      <T x={284} y={304} size={12} fill={K.muted} anchor="middle">
        letras en internet
      </T>
    </Fig>
  );
}
