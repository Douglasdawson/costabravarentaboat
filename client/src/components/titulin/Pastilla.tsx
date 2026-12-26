import { useRef } from "react";

/**
 * The white pill that travels between the options of a switch: the leading edge runs and the trailing one arrives late.
 * Nothing is measured: the switch must be a grid of `total` EQUAL columns, `margen` px of padding and `hueco` px of gap.
 */
export function Pastilla({
  indice,
  total,
  margen,
  hueco,
  className,
}: {
  indice: number;
  total: number;
  margen: number;
  hueco: number;
  className: string;
}) {
  const previo = useRef(indice);
  const aLaDerecha = useRef(true);
  if (previo.current !== indice) {
    aLaDerecha.current = indice > previo.current;
    previo.current = indice;
  }
  const borde = (columnas: number) =>
    `calc(${margen}px + ${columnas} * (100% - ${2 * margen - hueco}px) / ${total})`;
  const delante = "240ms cubic-bezier(0.3, 0.7, 0.2, 1)";
  const detras = "480ms cubic-bezier(0.5, 0, 0.1, 1)";
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bg-background shadow-hundida motion-reduce:!transition-none ${className}`}
      style={{
        top: margen,
        bottom: margen,
        left: borde(indice),
        right: borde(total - 1 - indice),
        transition: aLaDerecha.current
          ? `right ${delante}, left ${detras}`
          : `left ${delante}, right ${detras}`,
      }}
    />
  );
}
