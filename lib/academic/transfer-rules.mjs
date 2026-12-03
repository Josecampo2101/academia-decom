// Reglas de la pantalla de reubicación (lógica pura; la base de datos sigue siendo la que decide).

/**
 * Destinos que se ofrecen: nunca la congregación actual y, si no es administración nacional,
 * solo congregaciones del mismo distrito (así lo exige transfer_membership).
 */
export function allowedDestinations(destinations, selected, isNationalAdmin) {
  if (!selected) return isNationalAdmin ? destinations : [];
  return destinations.filter(
    (d) =>
      d.id !== selected.congregation_id &&
      (isNationalAdmin || d.district_id === selected.district_id),
  );
}

export const isCrossDistrict = (selected, destination) =>
  Boolean(selected && destination && selected.district_id !== destination.district_id);

/** Texto del cuadro de confirmación: dice qué se conserva y qué queda por revisar. */
export function confirmTransferText(selected, destination) {
  const name = selected.full_name ?? "este creyente";
  const lines = [
    `¿Confirmas el traslado de ${name}?`,
    "",
    `Origen: ${selected.congregation_name} (${selected.district_name})`,
    `Destino: ${destination.name} (${destination.district_name})`,
    "",
    "Se conserva su cuenta, sus matrículas, entregas y calificaciones. El traslado queda registrado en el historial.",
  ];
  const areas = selected.active_area_assignments ?? 0;
  if (areas > 0)
    lines.push(
      `Tiene ${areas} ${areas === 1 ? "responsabilidad" : "responsabilidades"} en áreas: quedarán pendientes de revisión.`,
    );
  if (isCrossDistrict(selected, destination))
    lines.push(
      "Atención: cambia de distrito. Sus matrículas siguen ligadas a los cursos del distrito anterior; revisa su matrícula después del traslado.",
    );
  return lines.join("\n");
}

/** Mensaje de éxito para mostrar (sin números internos). */
export function transferSuccessMessage(selected, destination) {
  const name = selected.full_name ?? "El creyente";
  const areas = selected.active_area_assignments ?? 0;
  return (
    `${name} fue trasladado de ${selected.congregation_name} a ${destination.name}. Quedó registrado en el historial.` +
    (areas > 0 ? ` Revisa sus responsabilidades en áreas en la pestaña de revisiones.` : "")
  );
}
