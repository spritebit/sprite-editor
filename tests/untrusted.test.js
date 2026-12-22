// Tests für Inhalte aus fremden Dateien: Namen und Farben dürfen nie als
// HTML ankommen (js/esc.js, js/data.js completePalette, js/storage.js).
//
//   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { esc } from '../js/esc.js';
import { completePalette, isHex, NEW_PALETTE_DEFAULTS } from '../js/data.js';
import { sprites, customPalettes } from '../js/state.js';
import { addSpritesFromPayload } from '../js/storage.js';

const EVIL = '"><img src=x onerror=alert(1)>';

test('esc macht aus Markup harmlosen Text', () => {
  assert.equal(esc(`<b a="1" c='2'>&`), '&lt;b a=&quot;1&quot; c=&#39;2&#39;&gt;&amp;');
});

test('isHex: nur echte Hex-Farben', () => {
  for (const ok of ['#fff', '#A1b2C3']) assert.ok(isHex(ok), ok);
  for (const no of [EVIL, '#12', '#12345', '#ffffff"', 'red', 5, null, undefined]) assert.ok(!isHex(no), String(no));
});

test('completePalette lässt gültige Farben stehen und ersetzt alles andere', () => {
  assert.deepEqual(completePalette({ 1: '#ABCDEF', 2: EVIL, 3: '#123456' }), { 1: '#ABCDEF', 2: NEW_PALETTE_DEFAULTS[2], 3: '#123456' });
});

test('Sprite-Datei: weder Palette noch Pixel bringen Markup mit', () => {
  const [id] = addSpritesFromPayload({
    sprites: { a: { name: 'a', palette: 'boese', grid: [[1, '#' + EVIL, '#a1b2c3', EVIL]] } },
    customPalettes: { boese: { 1: EVIL } },
  });
  assert.deepEqual(sprites[id].grid, [[1, 0, '#a1b2c3', 0]]);
  assert.ok(isHex(customPalettes.boese[1]));
});

test('Namen gehen in den HTML-Vorlagen durch esc()', () => {
  for (const [file, name] of [['palpicker', 'o.name'], ['rigui', 'p.name'], ['guides', 'l.name'], ['render', 'sp.name']]) {
    const src = readFileSync(new URL(`../js/${file}.js`, import.meta.url), 'utf8');
    assert.ok(src.includes('${esc(' + name + ')}'), `${file}: ${name} mit esc()`);
    assert.ok(!src.includes('${' + name + '}'), `${file}: ${name} steht nirgends roh im HTML`);
  }
});
