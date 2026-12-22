// ════════════════════════════════════════════════════════════════════
// RIGUI — „Bewegung erzeugen“: das Fenster und das Anhängen der Frames
// ════════════════════════════════════════════════════════════════════
// Die Rechnung steht in js/rig.js und kommt ohne DOM aus; hier ist alles,
// was man sieht: Vorlage, Bildzahl und Stärke wählen, die Bewegung laufen
// sehen, und am Ende landen die Frames in der Timeline.
//
// ── Wohin die Frames kommen ─────────────────────────────────────────
// Hinten angehängt, mit einem Tag, der wie die Bewegung heißt. Gibt es den
// Tag schon, werden SEINE Frames ersetzt — man kann also die Stärke
// durchprobieren, ohne hinterher aufzuräumen. Der Grundframe selbst wird nie
// angefasst: er ist die Vorlage, aus der alles gerechnet wird. Man bleibt auch
// auf ihm stehen — sonst rechnete der nächste Versuch aus dem Ergebnis des
// letzten, und die Figur wanderte mit jedem Mal ein Stück weiter.
//
// Alles zusammen ist EIN Undo-Schritt.
import { getSprite, getPaletteByName, flatCels, clearSelection } from './state.js';
import { TEMPLATES, TEMPLATE_NAMES, buildFrames, appendMotion, hasRig, rigParts } from './rig.js';
import { iconSvg } from './icons.js';
import { esc } from './esc.js';
import { renderAll } from './render.js';
import { recordOp } from './history.js';
import { saveState } from './storage.js';
import { commitFloat } from './selection.js';
import { stop as stopPlayback } from './frames.js';
import { showInfoToast } from './toast.js';
import { gridToCanvas } from './raster.js';
import { llmPrefs, askMotion } from './llm.js';
import { llmErrorText } from './llmui.js';
import { t, onLangChange } from './i18n.js';

/** @type {(id: string) => any} */
const $ = id => document.getElementById(id);

// Die Vorschau läuft, solange das Fenster offen ist — oder steht still,
// wenn man sie angehalten hat, um ein Bild genau anzusehen.
let timer = null;
let preview = [];   // die gerechneten Zellen je Frame
let at = 0;
let running = true;

const count = () => Math.max(2, Math.min(64, Math.round(Number($('rig-count').value) || 8)));
/** Nur dieses Teil bewegen (Ebenen-Nummer) — oder -1 für alle. */
const only = () => Number($('rig-only').value);
const strength = () => Number($('rig-strength').value) / 100;
const template = () => $('rig-tpl').value;

/** Der Name, unter dem die Bewegung als Tag in der Timeline steht. */
const tagName = name => t('rig.tplName.' + name);

// ────────────────────────────────────────────────────────────────────
// Erzeugen
// ────────────────────────────────────────────────────────────────────
/**
 * Die Frames der Bewegung an den Sprite hängen (oder die eines gleichnamigen
 * Tags ersetzen) und den Tag setzen. Gibt die Zahl der Frames zurück.
 */
export function generate(name, n, s) {
  const sp = getSprite();
  if (!sp || !hasRig(sp)) return 0;
  const cels = buildFrames(sp.frames[sp.frame].cels, sp.layers, name, n, s);
  if (!cels.length) return 0;
  recordOp(() => appendMotion(sp, cels, tagName(name)));
  return cels.length;
}

// ────────────────────────────────────────────────────────────────────
// Vorschau
// ────────────────────────────────────────────────────────────────────
function rebuild() {
  const sp = getSprite();
  // „Prüfen“ nimmt allen anderen Ebenen ihre Rolle — nur für diese Rechnung,
  // nicht am Sprite. Sie stehen dann still, und man sieht genau an einem
  // Teil, ob sein Gelenk richtig sitzt.
  const k = only();
  const layers = k < 0 ? sp?.layers : sp?.layers.map((L, i) => (i === k ? L : { ...L, part: null }));
  preview = sp && hasRig(sp)
    ? buildFrames(sp.frames[sp.frame].cels, layers, template(), count(), strength())
    : [];
  at = Math.min(at, Math.max(0, preview.length - 1));
  $('rig-strength-val').textContent = $('rig-strength').value + '%';
  const slider = /** @type {HTMLInputElement} */ ($('rig-at'));
  slider.max = String(Math.max(0, preview.length - 1));
  draw();
}

function draw() {
  const sp = getSprite();
  const cv = /** @type {HTMLCanvasElement} */ ($('rig-preview'));
  if (!sp || !preview.length || !cv) return;
  const cels = preview[at % preview.length];
  gridToCanvas(cv, flatCels(sp, cels), getPaletteByName(sp.palette));
  // Groß genug zum Erkennen, aber nie über das Fenster hinaus.
  const k = Math.max(1, Math.min(8, Math.floor(160 / Math.max(cv.width, cv.height))));
  cv.style.width = cv.width * k + 'px';
  cv.style.height = cv.height * k + 'px';
  $('rig-preview-info').textContent = t('rig.previewAt', { i: (at % preview.length) + 1, n: preview.length });
  const slider = /** @type {HTMLInputElement} */ ($('rig-at'));
  if (document.activeElement !== slider) slider.value = String(at % preview.length);
}

function play() {
  stopPreview();
  if (!running) return;
  timer = setInterval(() => { at++; draw(); }, Math.round(1000 / Math.max(1, getSprite()?.fps || 8)));
}

function stopPreview() {
  if (timer) clearInterval(timer);
  timer = null;
}

/** Laufen lassen oder anhalten — angehalten geht man mit dem Regler durch. */
function setRunning(on) {
  running = on;
  const btn = $('rig-play');
  btn.innerHTML = iconSvg(on ? 'pause' : 'play');
  btn.title = t(on ? 'rig.pause' : 'rig.play');
  btn.setAttribute('aria-pressed', String(on));
  if (on) play(); else stopPreview();
}

/** Die Teile zur Auswahl — „alle“ und je ein Eintrag für jedes Körperteil. */
function fillOnly() {
  const sel = $('rig-only');
  if (!sel) return;
  const sp = getSprite();
  const keep = sel.value;
  sel.innerHTML = `<option value="-1">${t('rig.onlyAll')}</option>`
    + (sp ? rigParts(sp).map(p => `<option value="${p.i}">${t('rig.role.' + p.role)} — ${esc(p.name)}</option>`).join('') : '');
  sel.value = [...sel.options].some(o => o.value === keep) ? keep : '-1';
}

// ────────────────────────────────────────────────────────────────────
// Beschreiben statt einstellen (js/llm.js)
// ────────────────────────────────────────────────────────────────────
// Das Modell stellt nur die Regler. Man sieht das Ergebnis in der Vorschau,
// kann nachstellen und erzeugt wie sonst auch selbst.
let asking = null; // laufende Anfrage (AbortController)

function aiStatus(text, kind = '') {
  $('rig-ai-status').textContent = text;
  $('rig-ai-status').dataset.kind = kind;
}

/** Anfrage fallen lassen — beim Schließen des Fensters. */
function stopAsking() {
  asking?.abort();
  asking = null;
  $('rig-ai-go').disabled = false;
}

async function suggest() {
  if (asking) return;
  const text = $('rig-ai-text').value.trim();
  if (!text) { aiStatus(t('ai.empty')); $('rig-ai-text').focus(); return; }
  const mine = asking = new AbortController();
  $('rig-ai-go').disabled = true;
  aiStatus(t('ai.thinking'));
  try {
    const now = { template: template(), frames: count(), strength: Number($('rig-strength').value) };
    const m = await askMotion(text, now, getSprite()?.fps || 8, llmPrefs(), { signal: mine.signal });
    if (mine !== asking) return; // Fenster inzwischen zu
    // Direkt setzen, ohne „change“ auszulösen: das stellte die Bildzahl
    // wieder auf den Vorschlag der Vorlage.
    $('rig-tpl').value = m.template;
    $('rig-count').value = String(m.frames);
    $('rig-strength').value = String(m.strength);
    at = 0;
    rebuild();
    aiStatus(t(m.fits ? 'ai.suggest' : 'ai.suggestNear', { name: tagName(m.template), n: m.frames, s: m.strength }), m.fits ? 'ok' : '');
  } catch (e) {
    if (mine === asking) aiStatus(llmErrorText(e), 'bad');
  } finally {
    if (mine === asking) stopAsking();
  }
}

// ────────────────────────────────────────────────────────────────────
// Fenster
// ────────────────────────────────────────────────────────────────────
function fillTemplates() {
  const sel = $('rig-tpl');
  if (!sel) return;
  const keep = sel.value;
  sel.innerHTML = TEMPLATE_NAMES.map(n => `<option value="${n}">${tagName(n)}</option>`).join('');
  if (TEMPLATE_NAMES.includes(keep)) sel.value = keep;
}

export function openRigModal() {
  const sp = getSprite();
  if (!sp) return;
  if (!hasRig(sp)) { showInfoToast(t('rig.needParts')); return; }
  stopPlayback();
  commitFloat();
  clearSelection();

  fillTemplates();
  fillOnly();
  // Die Bildzahl schlägt die Vorlage vor — bis der Nutzer selbst etwas tippt.
  $('rig-count').value = String(TEMPLATES[template()].frames);
  $('rig-modal-parts').textContent = t('rig.parts', {
    n: rigParts(sp).length,
    list: rigParts(sp).map(p => t('rig.role.' + p.role)).join(', '),
  });
  $('rig-ai').hidden = !llmPrefs().on;
  aiStatus('');
  $('rig-modal-overlay').classList.add('open');
  at = 0;
  rebuild();
  setRunning(true);
}

export function initRigModal() {
  const overlay = $('rig-modal-overlay');
  if (!overlay) return;
  const close = () => { stopPreview(); overlay.classList.remove('open'); preview = []; };

  $('ly-part-gen')?.addEventListener('click', openRigModal);
  $('rig-modal-cancel').addEventListener('click', close);
  // Esc schließt über closeTopModal (app.js) — dann läuft die Vorschau noch.
  // Darum hier zusätzlich am Overlay horchen, statt sie weiterticken zu lassen.
  new MutationObserver(() => { if (!overlay.classList.contains('open')) { stopPreview(); stopAsking(); } })
    .observe(overlay, { attributes: true, attributeFilter: ['class'] });

  $('rig-ai-go').addEventListener('click', suggest);
  $('rig-ai-text').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); suggest(); }
  });

  $('rig-tpl').addEventListener('change', () => {
    $('rig-count').value = String(TEMPLATES[template()].frames);
    rebuild();
  });
  $('rig-count').addEventListener('input', rebuild);
  $('rig-strength').addEventListener('input', rebuild);
  $('rig-only').addEventListener('change', rebuild);
  $('rig-play').addEventListener('click', () => setRunning(!running));
  $('rig-at').addEventListener('input', e => {
    // Von Hand durchgehen heißt anhalten — sonst liefe es einem davon.
    if (running) setRunning(false);
    at = Number(/** @type {HTMLInputElement} */ (e.target).value);
    draw();
  });

  $('rig-modal-ok').addEventListener('click', () => {
    const name = template(), n = count(), s = strength();
    close();
    const made = generate(name, n, s);
    if (!made) { showInfoToast(t('rig.needParts')); return; }
    renderAll();
    saveState();
    showInfoToast(t('rig.genDone', { n: made, name: tagName(name) }));
  });

  onLangChange(() => { fillTemplates(); aiStatus(''); });
}
