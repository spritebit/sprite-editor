// Tests für schwebenden Auswahl-Inhalt (js/selection.js, js/state.js).
//
// Solange eine verschobene Auswahl schwebt, steht an ihrer Quelle ein Loch.
// Wer in dem Moment speichert, dupliziert oder das Projekt wechselt, darf
// dieses Loch nicht mitnehmen. Und was aus der Maske gehoben wurde, gehört
// wieder in die Maske.
//
//   npm test
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// Die Module zeichnen nach jeder Änderung; ohne Seite gibt es nichts zu zeichnen.
globalThis.document ??= /** @type {any} */ ({
  getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
  addEventListener: () => {}, body: { classList: { contains: () => true } },
});

const { state, sprites, selection, clearSelection, makeSprite, spriteForSave, floatRaster, stampCells } = await import('../js/state.js');
const { packSprite, unpackSprite } = await import('../js/pack.js');
const { spritePayload } = await import('../js/storage.js');

const count = g => g.flat().filter(v => v !== 0).length;
const blank = (w, h) => Array.from({ length: h }, () => Array(w).fill(0));

/** Sprite mit einem 2×2-Block, der von (0,0) angehoben ist und bei (3,1) schwebt. */
function floating({ inMask = false, frames = null } = {}) {
  sprites.s = makeSprite({
    name: 's', palette: 'golden', frames: frames || [{ cels: [blank(6, 4)] }],
    layers: [{ name: 'a', mask: inMask ? { on: true, hide: blank(6, 4) } : null }],
  });
  state.curSprite = 's';
  Object.assign(selection, { rect: { x: 3, y: 1, w: 2, h: 2 }, float: [[1, 2], [3, 4]], owner: 's', inMask });
  return sprites.s;
}

beforeEach(() => { clearSelection(); for (const k of Object.keys(sprites)) delete sprites[k]; });

test('gespeichert wird der Sprite mit abgesetztem Inhalt, das Original bleibt', () => {
  const sp = floating();
  const saved = unpackSprite(packSprite(spriteForSave('s'))).frames[0].cels[0];
  assert.deepEqual([saved[1][3], saved[1][4], saved[2][3], saved[2][4]], [1, 2, 3, 4]);
  assert.equal(count(sp.grid), 0, 'der Sprite selbst ist unberührt');
  assert.ok(selection.float, 'die Auswahl schwebt weiter');
});

test('auch in der Datei steht der schwebende Inhalt', () => {
  floating();
  const s = spritePayload('s').sprites.s;
  assert.equal(count(s.frames[0].cels[0]), 4);
  assert.equal(count(s.grid), 4);
});

test('verknüpfte Zellen bleiben beim Speichern verknüpft', () => {
  const g = blank(6, 4);
  floating({ frames: [{ cels: [g] }, { cels: [g] }] });
  const s = spriteForSave('s');
  assert.equal(count(s.frames[1].cels[0]), 4);
  assert.equal(s.frames[0].cels[0], s.frames[1].cels[0]);
});

test('ohne schwebenden Inhalt, oder in einem anderen Sprite: der Sprite selbst', () => {
  const sp = floating();
  sprites.b = makeSprite({ name: 'b', palette: 'golden', frames: [{ cels: [blank(2, 2)] }] });
  assert.equal(spriteForSave('b'), sprites.b);
  clearSelection();
  assert.equal(spriteForSave('s'), sp);
});

test('aus der Maske gehoben: zurück in die Maske, nicht ins Bild', () => {
  const sp = floating({ inMask: true });
  assert.equal(floatRaster(sp), sp.layers[0].mask.hide);
  const s = spriteForSave('s');
  assert.equal(count(s.layers[0].mask.hide), 4);
  assert.equal(count(s.frames[0].cels[0]), 0);
  assert.equal(count(sp.layers[0].mask.hide), 0, 'Original unberührt');
  sp.layers[0].mask = null;
  assert.equal(floatRaster(sp), null, 'keine Maske mehr: nichts ins Bild malen');
});

test('stampCells: leere Zellen lassen den Untergrund, der Rand schneidet ab', () => {
  const g = [[9, 9], [9, 9]];
  assert.equal(stampCells(g, [[0, 5], [6, 7]], 1, 1), 0);
  assert.equal(stampCells(g, [[5, 0]], 0, 0), 1);
  assert.deepEqual(g, [[5, 9], [9, 9]]);
});
