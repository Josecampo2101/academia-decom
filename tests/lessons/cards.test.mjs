import test from "node:test";
import assert from "node:assert/strict";
import { FIGURES } from "../../lib/lessons/figures.mjs";
import { LESSON_CARDS, getLessonCards, shuffledOrder } from "../../lib/lessons/cards.mjs";

const decks = Object.entries(LESSON_CARDS);

test("hay tarjetas para las clases de FDC-101 y FDC-102", () => {
  assert.ok(decks.length >= 8);
  for (const [title, cards] of decks) {
    assert.match(title, /^Clase \d · /);
    assert.ok(cards.length >= 8, `${title}: muy pocas tarjetas`);
  }
});

test("cada mazo empieza y termina con tarjetas de lectura", () => {
  for (const [title, cards] of decks) {
    assert.equal(cards[0].type, "read", title);
    assert.equal(cards.at(-1).type, "read", title);
  }
});

test("los ids son únicos y cada comprobación remite a una lectura anterior", () => {
  for (const [title, cards] of decks) {
    const ids = cards.map((card) => card.id);
    assert.equal(new Set(ids).size, ids.length, `${title}: ids repetidos`);
    cards.forEach((card, index) => {
      if (card.type === "read" || card.type === "visual") return;
      const target = cards.findIndex((item) => item.id === card.review);
      assert.ok(target >= 0 && target < index, `${title}/${card.id}: review inválido`);
      assert.equal(cards[target].type, "read", `${title}/${card.id}: review no es lectura`);
      assert.ok(card.why.length > 0, `${title}/${card.id}: falta explicación`);
    });
  }
});

test("antes de cada comprobación hay al menos una lectura reciente", () => {
  for (const [title, cards] of decks) {
    cards.forEach((card, index) => {
      if (card.type === "read" || card.type === "visual") return;
      const before = cards.slice(Math.max(0, index - 3), index);
      assert.ok(
        before.some((item) => item.type === "read" || item.type === "visual"),
        `${title}/${card.id}: sin lectura previa cercana`,
      );
    });
  }
});

test("las preguntas de opción tienen 3 o 4 opciones, una correcta válida y sin repetidas", () => {
  for (const [title, cards] of decks) {
    for (const card of cards.filter((item) => item.type === "choice")) {
      const where = `${title}/${card.id}`;
      assert.ok(card.options.length >= 3 && card.options.length <= 4, where);
      assert.ok(Number.isInteger(card.correct), where);
      assert.ok(card.correct >= 0 && card.correct < card.options.length, where);
      assert.equal(new Set(card.options).size, card.options.length, `${where}: opciones repetidas`);
    }
  }
});

test("la respuesta correcta no está siempre en la misma posición", () => {
  const counts = new Map();
  for (const [, cards] of decks)
    for (const card of cards.filter((item) => item.type === "choice"))
      counts.set(card.correct, (counts.get(card.correct) ?? 0) + 1);
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  assert.ok(counts.size >= 3, "debe usar al menos 3 posiciones distintas");
  for (const [position, count] of counts)
    assert.ok(count / total <= 0.45, `la posición ${position} concentra demasiadas correctas`);
});

test("las tarjetas de ordenar tienen entre 3 y 6 pasos distintos y el barajado nunca es el orden correcto", () => {
  for (const [title, cards] of decks) {
    for (const card of cards.filter((item) => item.type === "order")) {
      const where = `${title}/${card.id}`;
      assert.ok(card.items.length >= 3 && card.items.length <= 6, where);
      assert.equal(new Set(card.items).size, card.items.length, where);
      const shuffled = shuffledOrder(card);
      assert.deepEqual(
        [...shuffled].sort((a, b) => a - b),
        card.items.map((_, i) => i),
        where,
      );
      assert.notDeepEqual(
        shuffled,
        card.items.map((_, i) => i),
        `${where}: barajado igual al correcto`,
      );
    }
  }
});

test("getLessonCards devuelve null para clases sin tarjetas", () => {
  assert.equal(getLessonCards("Clase 9 · Inventada"), null);
  assert.equal(getLessonCards(undefined), null);
  assert.ok(getLessonCards(decks[0][0]).length > 0);
});

test("cada tarjeta visual usa una figura registrada, con idea y descripción, después de una lectura", () => {
  const used = new Set();
  for (const [title, cards] of decks) {
    cards.forEach((card, index) => {
      if (card.type !== "visual") return;
      const where = `${title}/${card.id}`;
      assert.ok(FIGURES.includes(card.figure), `${where}: figura desconocida ${card.figure}`);
      assert.ok(card.title && card.caption, where);
      assert.ok(card.alt.length >= 60, `${where}: descripción muy corta`);
      assert.ok(index > 0, where);
      used.add(card.figure);
    });
  }
  assert.deepEqual([...used].sort(), [...FIGURES].sort(), "hay figuras sin usar");
});
