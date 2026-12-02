// Filtro puro del directorio de congregaciones: distrito + estado + texto libre.
const strip = (s) =>
  String(s ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/** @param {{district?:string, status?:string, query?:string}} f  district "all"/id · status "all"|"active"|"inactive" */
export function filterCongregations(list, { district = "all", status = "all", query = "" } = {}) {
  const q = strip(query);
  return list.filter((c) => {
    if (district !== "all" && c.district_id !== district) return false;
    if (status !== "all" && c.status !== status) return false;
    if (!q) return true;
    return strip(`${c.name} ${c.city ?? ""}`).includes(q);
  });
}

/** True si hay algún filtro que reduzca la lista (para elegir el mensaje de "sin resultados"). */
export function hasActiveFilters(
  { district = "all", status = "all", query = "" } = {},
  canSeeAllDistricts = true,
) {
  return (canSeeAllDistricts && district !== "all") || status !== "all" || strip(query) !== "";
}
