import assert from "node:assert/strict";
import { test } from "node:test";
import { createEditorHistory, editorHistoryReducer as reduce } from "../../src/utils/editorHistoryReducer.ts";

const initial = () => createEditorHistory({ fieldRadius: 14 });
const edit = (value, group) => ({ type: "edit", patch: { fieldRadius: value }, group });
const undo = { type: "undo" };
const redo = { type: "redo" };

test("undo and redo restore edits in order", () => {
  const start = initial();
  assert.equal(reduce(start, undo), start);
  const edited = [edit(20), edit(30)].reduce(reduce, start);
  const back = reduce(edited, undo);
  assert.equal(back.present.fieldRadius, 20);
  const first = reduce(back, undo);
  assert.equal(first.present, start.present);
  const restored = reduce(reduce(first, redo), redo);
  assert.equal(restored.present, edited.present);
  assert.equal(reduce(restored, redo), restored);
});

test("only a new change clears redo", () => {
  const back = reduce(reduce(initial(), edit(20)), undo);
  assert.equal(reduce(back, edit(14)), back);
  assert.deepEqual(reduce(back, edit(30)).future, []);
});

test("edits in one group undo together, and a new session starts a new entry", () => {
  const state = [edit(15, "radius"), edit(16, "radius"), { type: "endGroup" },
    edit(17, "radius"), edit(18, "other")].reduce(reduce, initial());
  assert.deepEqual(state.past.map(settings => settings.fieldRadius), [14, 16, 17]);
  assert.equal([undo, undo, undo].reduce(reduce, state).present.fieldRadius, 14);
});

test("loading settings starts a fresh history", () => {
  const state = [edit(20), edit(30), undo].reduce(reduce, initial());
  const loaded = reduce(state, { type: "load", settings: { fieldRadius: 42 } });
  assert.equal(loaded.present.fieldRadius, 42);
  assert.equal(reduce(loaded, undo), loaded);
  assert.equal(reduce(loaded, redo), loaded);
});

test("keeps the most recent 50 undo steps", () => {
  let state = initial();
  for (let value = 1; value <= 60; value++) state = reduce(state, edit(value));
  for (let count = 0; count < 50; count++) state = reduce(state, undo);
  assert.equal(state.present.fieldRadius, 10);
  assert.equal(reduce(state, undo), state);
});
