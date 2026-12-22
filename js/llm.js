// ════════════════════════════════════════════════════════════════════
// LLM — ein Sprachmodell auf dem eigenen Rechner fragen
// ════════════════════════════════════════════════════════════════════
// Freiwillig und ab Werk aus. Gesprochen wird die Schnittstelle, die LM
// Studio und Ollama gemeinsam haben (/v1/chat/completions). Es gibt keinen
// Schlüssel und keinen fremden Dienst: Adressen außerhalb des eigenen
// Rechners oder Heimnetzes nimmt normalizeBase gar nicht erst an.
//
// Das Modell ZEICHNET nichts. Es übersetzt eine Beschreibung („müder,
// schwerer Gang“) in Vorlage, Bildzahl und Stärke — also in genau die
// Regler, die im Fenster „Bewegung erzeugen“ stehen. Gerechnet wird wie
// immer in js/rig.js.
//
// Ohne DOM, läuft unter Node (tests/llm.test.js). Bedienung: js/llmui.js
// (Einstellungen) und js/rigui.js (Fenster).
import { TEMPLATES, TEMPLATE_NAMES, buildPoses } from './rig.js';

/** LM Studio ab Werk. 127.0.0.1 statt localhost: das landet nie bei IPv6. */
export const LLM_URL = 'http://127.0.0.1:1234';

// ── Einstellungen ────────────────────────────────────────────────────
// Eigener Schlüssel, NICHT im Projekt: sonst wanderte die Adresse in jede
// weitergegebene Datei, und eine fremde Datei könnte sie umstellen.
const LLM_KEY = 'spritebit_llm';

/** @returns {{on: boolean, url: string, model: string}} model '' = automatisch */
export function llmPrefs() {
  let p = null;
  try { p = JSON.parse(localStorage.getItem(LLM_KEY) || 'null'); } catch { /* kaputt oder gesperrt → Vorgabe */ }
  return {
    on: p?.on === true,
    url: typeof p?.url === 'string' && p.url ? p.url : LLM_URL,
    model: typeof p?.model === 'string' ? p.model : '',
  };
}

export function saveLlmPrefs(patch) {
  const p = { ...llmPrefs(), ...patch };
  try { localStorage.setItem(LLM_KEY, JSON.stringify(p)); } catch { /* Speicher gesperrt — dann bleibt es bei der Vorgabe */ }
  return p;
}

// ── Adresse ──────────────────────────────────────────────────────────
/** Eigener Rechner oder Heimnetz? */
export function isLocalHost(host) {
  const h = host.toLowerCase().replace(/^\[|\]$/g, '');
  if (h === 'localhost' || h === '::1' || /\.(localhost|local)$/.test(h)) return true;
  const m = h.match(/^(\d+)\.(\d+)\.\d+\.\d+$/);
  if (!m) return false;
  const a = Number(m[1]), b = Number(m[2]);
  return a === 127 || a === 10 || (a === 192 && b === 168) || (a === 172 && b >= 16 && b <= 31);
}

/**
 * Was jemand als Adresse eintippt, auf „http://rechner:port/v1“ bringen —
 * mit oder ohne http://, /v1 oder den ganzen Pfad aus der Anleitung.
 * null, wenn es keine Adresse ist oder keine lokale.
 */
export function normalizeBase(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return null;
  let u;
  try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : 'http://' + raw); } catch { return null; }
  if ((u.protocol !== 'http:' && u.protocol !== 'https:') || u.username || u.password || !isLocalHost(u.hostname)) return null;
  return u.origin + u.pathname.replace(/\/+$/, '').replace(/\/v1(\/.*)?$/, '') + '/v1';
}

// ── Anfragen ─────────────────────────────────────────────────────────
/**
 * Fehler mit einem Kennwort; der Text dazu steht unter 'ai.err.<code>'.
 *   badUrl · offline · cors · timeout · aborted · http · noModel · badAnswer
 */
export class LlmError extends Error {
  constructor(code, detail = '') { super(detail || code); this.code = code; this.detail = detail; }
}

async function request(url, init, { fetchFn, signal, timeout }) {
  const limit = AbortSignal.timeout(timeout);
  const both = signal ? AbortSignal.any([signal, limit]) : limit;
  const stopped = () => (signal?.aborted ? new LlmError('aborted') : limit.aborted ? new LlmError('timeout') : null);
  let res;
  try {
    // redirect: der Text soll nur dorthin gehen, wo er hingeschickt wurde.
    res = await fetchFn(url, { ...init, signal: both, redirect: 'error', credentials: 'omit' });
  } catch {
    const s = stopped();
    if (s) throw s;
    // „Server aus“ und „Server lässt Webseiten nicht zu“ sehen für fetch
    // gleich aus. Ohne CORS nachgefragt kommt nur im zweiten Fall etwas.
    const reachable = await fetchFn(url.replace(/\/v1\/.*$/, '/v1/models'), { mode: 'no-cors', credentials: 'omit', signal: AbortSignal.timeout(3000) })
      .then(() => true, () => false);
    throw stopped() || new LlmError(reachable ? 'cors' : 'offline');
  }
  let body = '';
  try { body = await res.text(); } catch { throw stopped() || new LlmError('offline'); }
  let json = null;
  try { json = JSON.parse(body); } catch { /* unten gemeldet */ }
  if (!res.ok) {
    const msg = json?.error?.message ?? json?.error;
    throw new LlmError('http', (res.status + ' ' + (typeof msg === 'string' ? msg : '')).trim().slice(0, 200));
  }
  if (!json) throw new LlmError('badAnswer');
  return json;
}

const baseOf = url => {
  const base = normalizeBase(url);
  if (!base) throw new LlmError('badUrl');
  return base;
};

/**
 * Die Sprachmodelle des Servers. LM Studio führt auch Embedding-Modelle — die
 * können nicht antworten. Ein laufender Server meldet sich sofort; die lange
 * Zeitgrenze ist für den Menschen: auf der Online-Seite wartet die erste
 * Anfrage, bis er Chromes Frage nach dem lokalen Netzwerk beantwortet hat.
 */
export async function listModels(url, { fetchFn = fetch, signal = null, timeout = 60000 } = {}) {
  const json = await request(baseOf(url) + '/models', { method: 'GET' }, { fetchFn, signal, timeout })
    // Hier hat noch kein Modell gerechnet — es ist schlicht niemand da.
    .catch(e => { throw e.code === 'timeout' ? new LlmError('offline') : e; });
  const list = Array.isArray(json.data) ? json.data : [];
  return list.map(m => m?.id).filter(id => typeof id === 'string' && id && !/embed/i.test(id));
}

// ── Beschreibung → Bewegung ──────────────────────────────────────────
export const STRENGTH = { min: 25, max: 200, step: 5 }; // wie der Regler #rig-strength
export const FRAMES = { min: 2, max: 64 };              // wie das Feld #rig-count

const ABOUT = {
  idle: 'standing still and breathing, waiting',
  walk: 'walking on two legs, any kind of gait, also sneaking, limping, marching',
  walkQuad: 'walking on FOUR legs - only for animals such as dog, cat, horse, wolf',
  run: 'running, sprinting, fleeing on two legs',
  jump: 'one jump: crouch, take off, land',
  attack: 'one strike with the front arm or a weapon',
  hit: 'being hit, knocked back once',
  death: 'collapsing, dying, fainting',
};

/**
 * Der Rumpf der Anfrage. `now` ist, was gerade eingestellt ist — damit auch
 * „etwas schwächer“ etwas bedeutet.
 */
export function motionRequest(model, text, now, fps) {
  const system = [
    'You set the controls of an animation generator for a pixel art figure. Turn the user\'s description (any language) into template, frames and strength.',
    '',
    'template:',
    ...TEMPLATE_NAMES.map(n => `- ${n}: ${ABOUT[n]} (${TEMPLATES[n].loop ? 'loop' : 'plays once'}, usually ${TEMPLATES[n].frames} frames)`),
    '',
    `strength (${STRENGTH.min}-${STRENGTH.max}, normal 100) is ONLY how far the limbs swing. Tired, weak, careful: 75-90. Wild, furious, exaggerated: 130-180. Heavy: 90-120.`,
    `frames (${FRAMES.min}-${FRAMES.max}) sets the speed: playback is fixed at ${fps} frames per second. Slow, heavy or tired needs MORE frames than usual (about 1.5x to 2x), fast or hectic needs FEWER (about 0.6x).`,
    'fits: false if none of the templates really shows what is described (for example dancing, swimming, flying); then still pick the closest one.',
    '',
    `Current setting: template ${now.template}, frames ${now.frames}, strength ${now.strength}. If the user only asks for a change ("a bit weaker", "slower"), start from it and keep the rest.`,
    'Answer with JSON only.',
  ].join('\n');
  return {
    model,
    temperature: 0.2,
    stream: false,
    messages: [{ role: 'system', content: system }, { role: 'user', content: text }],
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'motion',
        strict: true,
        schema: {
          type: 'object',
          properties: {
            template: { type: 'string', enum: [...TEMPLATE_NAMES] },
            fits: { type: 'boolean' },
            frames: { type: 'integer', minimum: FRAMES.min, maximum: FRAMES.max },
            strength: { type: 'integer', minimum: STRENGTH.min, maximum: STRENGTH.max },
          },
          required: ['template', 'fits', 'frames', 'strength'],
          additionalProperties: false,
        },
      },
    },
  };
}

/** Das JSON aus der Antwort holen — auch hinter „Gedanken“ oder in ``` verpackt. */
export function readAnswer(json) {
  const msg = json?.choices?.[0]?.message;
  // Manche Modelle legen die Antwort ins Feld fürs Nachdenken.
  for (const part of [msg?.content, msg?.reasoning_content]) {
    if (typeof part !== 'string') continue;
    const s = part.replace(/<think>[\s\S]*?<\/think>/g, '');
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b < a) continue;
    try { return JSON.parse(s.slice(a, b + 1)); } catch { /* nächstes Feld */ }
  }
  return null;
}

/** Bewegt sich mit diesen Werten etwas — irgendein Teil oder (`body`) der Rumpf? */
function moves(template, frames, strength, body = false) {
  const poses = buildPoses(template, frames, strength / 100).map(p => JSON.stringify(body ? p.torso : p));
  return poses.some(p => p !== poses[0]);
}

/**
 * Den Vorschlag des Modells in das zwingen, was die Regler können. Das
 * Schema allein genügt nicht: nicht jeder Server und nicht jedes kleine
 * Modell hält sich daran. null, wenn die Vorlage fehlt oder unbekannt ist.
 */
export function checkMotion(o) {
  if (!o || typeof o !== 'object' || !TEMPLATE_NAMES.includes(o.template)) return null;
  const num = (v, min, max, fallback) => {
    const n = v === null || v === '' ? NaN : Number(v);
    return Math.max(min, Math.min(max, Math.round(Number.isFinite(n) ? n : fallback)));
  };
  let frames = num(o.frames, FRAMES.min, FRAMES.max, TEMPLATES[o.template].frames);
  let strength = Math.round(num(o.strength, STRENGTH.min, STRENGTH.max, 100) / STRENGTH.step) * STRENGTH.step;
  // Zwei Bilder treffen bei rundlaufenden Bewegungen nur die Mitte: Standbild.
  if (!moves(o.template, frames, STRENGTH.max)) frames = TEMPLATES[o.template].frames;
  // Der Versatz des Körpers wird auf ganze Pixel gerundet, schwache Werte also
  // auf null: „ganz ruhig atmen“ stünde still, und beim „müden Gang“ schwängen
  // die Beine unter einem starren Rumpf. Darum so weit anheben, dass er sich
  // rührt — wenn er es bei dieser Bildzahl und normaler Stärke überhaupt tut.
  const body = moves(o.template, frames, 100, true);
  while (!moves(o.template, frames, strength, body) && strength < STRENGTH.max) strength += STRENGTH.step;
  return { template: o.template, frames, strength, fits: o.fits !== false };
}

/**
 * Eine Beschreibung in einen Vorschlag übersetzen.
 * Der erste Aufruf darf dauern: der Server lädt dann oft erst das Modell.
 * @returns {Promise<{template: string, frames: number, strength: number, fits: boolean, model: string}>}
 */
export async function askMotion(text, now, fps, prefs = llmPrefs(), { fetchFn = fetch, signal = null, timeout = 180000 } = {}) {
  const base = baseOf(prefs.url);
  const models = await listModels(prefs.url, { fetchFn, signal });
  const model = models.includes(prefs.model) ? prefs.model : models[0];
  if (!model) throw new LlmError('noModel');
  const json = await request(base + '/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(motionRequest(model, text, now, fps)),
  }, { fetchFn, signal, timeout });
  const motion = checkMotion(readAnswer(json));
  if (!motion) throw new LlmError('badAnswer');
  return { ...motion, model };
}
