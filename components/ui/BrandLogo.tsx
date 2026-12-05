import Image from "next/image";

// Logo de la IPUC. En modo claro se ve a color y en modo oscuro en blanco (cambia solo con la clase "dark" de la página).
// tone="blanco" lo deja siempre blanco (para fondos azul oscuro) y tone="color" siempre a color (para fondos claros).
// variant="compacto" quita el lema inferior y sirve para espacios pequeños.
type BrandLogoProps = {
  variant?: "completo" | "compacto";
  tone?: "auto" | "blanco" | "color";
  className?: string;
  priority?: boolean;
};

const SIZES = {
  completo: { width: 700, height: 485, suffix: "" },
  compacto: { width: 400, height: 249, suffix: "-compacto" },
} as const;

const ALT = "Logo de la Iglesia Pentecostal Unida de Colombia";

export default function BrandLogo({
  variant = "completo",
  tone = "auto",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const { width, height, suffix } = SIZES[variant];
  const color = `/brand/ipuc-color${suffix}.png`;
  const blanco = `/brand/ipuc-blanco${suffix}.png`;
  const base = `h-auto ${className}`.trim();

  if (tone === "blanco") {
    return (
      <Image
        src={blanco}
        alt={ALT}
        width={width}
        height={height}
        priority={priority}
        className={base}
      />
    );
  }
  if (tone === "color") {
    return (
      <Image
        src={color}
        alt={ALT}
        width={width}
        height={height}
        priority={priority}
        className={base}
      />
    );
  }
  return (
    <>
      <Image
        src={color}
        alt={ALT}
        width={width}
        height={height}
        priority={priority}
        className={`${base} dark:hidden`}
      />
      <Image
        src={blanco}
        alt={ALT}
        width={width}
        height={height}
        priority={priority}
        className={`${base} hidden dark:block`}
      />
    </>
  );
}
