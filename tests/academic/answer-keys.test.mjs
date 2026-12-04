import assert from "node:assert/strict";
import test from "node:test";

import {
  answerKeyAsList,
  isCorrectOption,
  questionOptions,
  questionTypeLabel,
  sortedQuestions,
  summarizeAssessment,
} from "../../lib/academic/answer-keys.mjs";

test("la clave de selección única y de verdadero/falso es un texto", () => {
  assert.deepEqual(answerKeyAsList({ answer_key: "Opción B" }), ["Opción B"]);
  assert.deepEqual(answerKeyAsList({ answer_key: "true" }), ["true"]);
});

test("la clave múltiple y la de respuesta corta pueden ser una lista, sin vacíos", () => {
  assert.deepEqual(answerKeyAsList({ answer_key: ["A", " C ", ""] }), ["A", "C"]);
  assert.deepEqual(answerKeyAsList({ answer_key: ["gracia", "Gracia de Dios"] }), [
    "gracia",
    "Gracia de Dios",
  ]);
});

test("sin clave cargada devuelve lista vacía", () => {
  assert.deepEqual(answerKeyAsList({ answer_key: null }), []);
  assert.deepEqual(answerKeyAsList({}), []);
  assert.deepEqual(answerKeyAsList(undefined), []);
});

test("isCorrectOption compara contra todas las respuestas correctas", () => {
  const q = { answer_key: ["A", "C"] };
  assert.equal(isCorrectOption(q, "A"), true);
  assert.equal(isCorrectOption(q, " C"), true);
  assert.equal(isCorrectOption(q, "B"), false);
});

test("questionOptions y la etiqueta del tipo de pregunta", () => {
  assert.deepEqual(questionOptions({ options: ["Sí", "No"] }), ["Sí", "No"]);
  assert.deepEqual(questionOptions({ options: null }), []);
  assert.equal(questionTypeLabel("short_answer"), "Respuesta corta");
  assert.equal(questionTypeLabel("otro"), "otro");
});

test("sortedQuestions ordena por sort_order sin tocar el original", () => {
  const assessment = { questions: [{ sort_order: 3 }, { sort_order: 1 }, { sort_order: 2 }] };
  assert.deepEqual(
    sortedQuestions(assessment).map((q) => q.sort_order),
    [1, 2, 3],
  );
  assert.deepEqual(
    assessment.questions.map((q) => q.sort_order),
    [3, 1, 2],
  );
  assert.deepEqual(sortedQuestions(null), []);
});

test("summarizeAssessment cuenta preguntas, puntos y preguntas sin clave", () => {
  const summary = summarizeAssessment({
    questions: [
      { sort_order: 1, points: 2, answer_key: "A" },
      { sort_order: 2, points: 3, answer_key: null },
      { sort_order: 3, points: "5", answer_key: ["x"] },
    ],
  });
  assert.deepEqual(summary, { questionCount: 3, totalPoints: 10, withoutKey: 1 });
});
