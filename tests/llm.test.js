// Tests für das lokale Sprachmodell (js/llm.js) — ohne Modell, mit einem
// nachgestellten Server.
//
//   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeBase, isLocalHost, listModels, askMotion, readAnswer, checkMotion, motionRequest, llmPrefs, LlmError } from '../js/llm.js';
import { TEMPLATE_NAMES, buildPoses } from '../js/rig.js';

const NOW = { template: 'walk', frames: 8, strength: 100 };
const PREFS = { on: true, url: '127.0.0.1:1234', model: '' };
const reply = (o, status = 200) => new Response(typeof o === 'string' ? o : JSON.stringify(o), { status });
const say = content => ({ choices: [{ message: { content } }] });
const good = '{"template":"walk","fits":true,"frames":14,"strength":75}';

/** Server, der Modelle auflistet und auf jede Frage `answer` sagt. */
function server(answer, models = ['text-embedding-nomic', 'qwen', 'llama']) {
  const calls = [];
  const fetchFn = async (url, init) => {
    calls.push({ url, init, body: init.body ? JSON.parse(init.body) : null });
    return url.endsWith('/models') ? reply({ data: models.map(id => ({ id })) }) : answer(init);
  };
  return { fetchFn, calls };
}
const code = c => e => e instanceof LlmError && e.code === c;

test('Adresse: jede übliche Schreibweise führt zum selben Ziel', () => {
  for (const s of ['127.0.0.1:1234', ' http://127.0.0.1:1234/ ', 'http://127.0.0.1:1234/v1', 'http://127.0.0.1:1234/v1/', 'http://127.0.0.1:1234/v1/chat/completions']) {
    assert.equal(normalizeBase(s), 'http://127.0.0.1:1234/v1', s);
  }
  assert.equal(normalizeBase('localhost:11434'), 'http://localhost:11434/v1');
});

test('Adresse: nichts außerhalb von Rechner und Heimnetz', () => {
  for (const s of ['', 'https://api.openai.com/v1', 'http://8.8.8.8', 'http://172.32.0.1', 'http://127.0.0.1.evil.com', 'http://localhost.evil.com', 'http://127.0.0.1@evil.com', 'http://a:b@127.0.0.1', 'file:///c:/x', 'javascript:alert(1)', 'nas']) {
    assert.equal(normalizeBase(s), null, s);
  }
  for (const h of ['localhost', '127.0.0.1', '192.168.1.20', '10.0.0.5', '172.16.0.1', '[::1]', 'nas.local']) assert.ok(isLocalHost(h), h);
});

test('ohne Speicher gilt: ausgeschaltet', () => {
  assert.equal(llmPrefs().on, false);
});

test('Modelle: Embedding-Modelle fallen weg', async () => {
  assert.deepEqual(await listModels(PREFS.url, server(() => null)), ['qwen', 'llama']);
});

test('Frage und Antwort: gewähltes Modell, sonst das erste', async () => {
  const s = server(() => reply(say(good)));
  assert.deepEqual(await askMotion('müder Gang', NOW, 8, PREFS, s), { template: 'walk', frames: 14, strength: 75, fits: true, model: 'qwen' });
  assert.equal((await askMotion('x', NOW, 8, { ...PREFS, model: 'llama' }, s)).model, 'llama');
  assert.equal((await askMotion('x', NOW, 8, { ...PREFS, model: 'gelöscht' }, s)).model, 'qwen');
  assert.equal(s.calls[1].url, 'http://127.0.0.1:1234/v1/chat/completions');
  assert.equal(s.calls[1].init.redirect, 'error', 'keine Weiterleitung nach draußen');
  assert.equal(s.calls[1].body.messages[1].content, 'müder Gang');
});

test('Anfrage: Tempo und aktuelle Werte stehen drin, jede Vorlage ist erklärt', () => {
  const r = motionRequest('m', 'x', { template: 'run', frames: 6, strength: 130 }, 12);
  const sys = r.messages[0].content;
  assert.match(sys, /12 frames per second/);
  assert.match(sys, /template run, frames 6, strength 130/);
  assert.doesNotMatch(sys, /undefined/);
  assert.deepEqual(r.response_format.json_schema.schema.properties.template.enum, TEMPLATE_NAMES);
});

test('Antwort lesen: verpackt, mit Gedanken, im falschen Feld, kaputt', () => {
  const want = JSON.parse(good);
  assert.deepEqual(readAnswer(say('```json\n' + good + '\n```')), want);
  assert.deepEqual(readAnswer(say('<think>{erst mal} …</think>' + good)), want);
  assert.deepEqual(readAnswer({ choices: [{ message: { content: '', reasoning_content: good } }] }), want);
  for (const bad of [say('kein JSON'), say('{kaputt'), {}, { choices: [] }, say(null)]) assert.equal(readAnswer(bad), null);
});

test('Vorschlag: landet immer in dem, was die Regler können', () => {
  assert.deepEqual(checkMotion({ template: 'run', frames: 999, strength: 1 }), { template: 'run', frames: 64, strength: 45, fits: true });
  assert.deepEqual(checkMotion({ template: 'jump', frames: 'viele', strength: null }), { template: 'jump', frames: 6, strength: 100, fits: true });
  assert.equal(checkMotion({ template: 'walk', frames: 8, strength: 83 }).strength, 85);
  assert.equal(checkMotion({ template: 'idle', frames: 4, strength: 100, fits: false }).fits, false);
  for (const bad of [null, 'walk', {}, { template: 'tanz' }, { template: 'toString' }]) assert.equal(checkMotion(bad), null);
});

test('Vorschlag: nie ein Standbild, auch nicht bei „ganz ruhig atmen“', () => {
  for (const template of TEMPLATE_NAMES) for (const frames of [2, 3, 4, 5, 8, 64]) for (const strength of [25, 60, 100, 200]) {
    const m = checkMotion({ template, frames, strength });
    const poses = new Set(buildPoses(template, m.frames, m.strength / 100).map(p => JSON.stringify(p)));
    assert.ok(poses.size > 1, `${template}, ${frames} Bilder, ${strength} %`);
    assert.ok(m.strength >= strength && m.strength <= 200);
  }
});

test('Vorschlag: beim müden Gang wippt der Körper mit', () => {
  for (const template of ['walk', 'walkQuad', 'run']) for (const frames of [6, 8, 10, 12, 14, 16]) for (const strength of [25, 60, 65, 70, 75]) {
    const m = checkMotion({ template, frames, strength });
    const dy = new Set(buildPoses(template, m.frames, m.strength / 100).map(p => p.torso.dy));
    assert.equal(m.frames, frames);
    assert.ok(dy.size > 1, `${template}, ${frames} Bilder, ${strength} % → ${m.strength} %`);
    assert.ok(m.strength <= 90, 'nur so weit wie nötig');
  }
  // Was schon wippt, bleibt, wie es vorgeschlagen wurde.
  assert.equal(checkMotion({ template: 'walk', frames: 8, strength: 75 }).strength, 75);
});

test('Fehler bekommen das richtige Kennwort', async () => {
  const ask = (s, opts = {}) => askMotion('x', NOW, 8, PREFS, { fetchFn: s.fetchFn, ...opts });
  await assert.rejects(ask(server(() => reply(say('hm')))), code('badAnswer'));
  await assert.rejects(ask(server(() => reply('<html>'))), code('badAnswer'));
  await assert.rejects(ask(server(() => null, [])), code('noModel'));
  await assert.rejects(ask(server(() => reply({ error: { message: 'zu groß' } }, 400))), e => code('http')(e) && e.detail === '400 zu groß');
  await assert.rejects(askMotion('x', NOW, 8, { ...PREFS, url: 'https://example.com' }, server(() => null)), code('badUrl'));
  const down = async () => { throw new TypeError('Failed to fetch'); };
  await assert.rejects(ask({ fetchFn: down }), code('offline'));
  const noCors = async (_, init) => { if (init.mode === 'no-cors') return reply(''); throw new TypeError('Failed to fetch'); };
  await assert.rejects(ask({ fetchFn: noCors }), code('cors'));
});

test('Abbrechen und Zeitgrenze', async () => {
  const hang = init => new Promise((_, no) => init.signal.addEventListener('abort', () => no(init.signal.reason)));
  const s = server(hang);
  const ctl = new AbortController();
  const p = askMotion('x', NOW, 8, PREFS, { fetchFn: s.fetchFn, signal: ctl.signal });
  setTimeout(() => ctl.abort(), 10);
  await assert.rejects(p, code('aborted'));
  // Node hält für AbortSignal.timeout allein nicht wach.
  const awake = setTimeout(() => {}, 2000);
  await assert.rejects(askMotion('x', NOW, 8, PREFS, { fetchFn: s.fetchFn, timeout: 20 }), code('timeout'));
  // Meldet sich schon die Modell-Liste nicht, hat kein Modell „zu lange gebraucht“.
  await assert.rejects(listModels(PREFS.url, { fetchFn: (_, init) => hang(init), timeout: 20 }), code('offline'));
  clearTimeout(awake);
});
