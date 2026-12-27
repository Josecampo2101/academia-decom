// Ayudas para escribir mazos de tarjetas sin repetir estructura.
//   R(título, cuerpo)                         tarjeta de lectura
//   V(título, figura, idea, descripción)     tarjeta visual: un dibujo que explica la lectura anterior
//   C(etiqueta, pregunta, correcta, incorrectas, porqué, atrás?)   pregunta de opción: la posición de la correcta
//                                             se reparte sola entre A, B, C y D para que no haya patrón
//   O(pregunta, pasos, porqué, atrás?)        ordenar pasos (se escriben en el orden correcto)
// `atrás` indica a cuántas lecturas hacia atrás está la tarjeta a repasar (0 = la última lectura).

const POSITIONS = [1, 2, 0, 3, 2, 0, 1, 3];

export const R = (title, body) => ({ k: "r", title, body });
export const V = (title, figure, caption, alt) => ({ k: "v", title, figure, caption, alt });
export const C = (label, prompt, right, wrong, why, back = 0) => ({
  k: "c",
  label,
  prompt,
  right,
  wrong,
  why,
  back,
});
export const O = (prompt, items, why, back = 0) => ({ k: "o", prompt, items, why, back });

/** Convierte la lista corta en el mazo final de tarjetas, con ids y repasos resueltos. */
export function deck(...items) {
  const counters = { r: 0, c: 0, o: 0, v: 0 };
  const reads = [];
  let choiceCount = 0;
  return items.map((item) => {
    const id = `${item.k}${(counters[item.k] += 1)}`;
    if (item.k === "r") {
      reads.push(id);
      return { id, type: "read", title: item.title, body: item.body };
    }
    if (item.k === "v")
      return {
        id,
        type: "visual",
        title: item.title,
        figure: item.figure,
        caption: item.caption,
        alt: item.alt,
      };
    const review = reads[Math.max(0, reads.length - 1 - item.back)];
    if (item.k === "o")
      return {
        id,
        type: "order",
        label: "Ordena",
        prompt: `${item.prompt} Toca los pasos en el orden correcto.`,
        items: item.items,
        why: item.why,
        review,
      };
    const total = item.wrong.length + 1;
    const position = POSITIONS[choiceCount % POSITIONS.length] % total;
    choiceCount += 1;
    const options = [...item.wrong];
    options.splice(position, 0, item.right);
    return {
      id,
      type: "choice",
      label: item.label,
      prompt: item.prompt,
      options,
      correct: position,
      why: item.why,
      review,
    };
  });
}
