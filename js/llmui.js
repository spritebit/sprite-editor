// ════════════════════════════════════════════════════════════════════
// LLMUI — Einstellungen → „KI“: lokales Sprachmodell verbinden
// ════════════════════════════════════════════════════════════════════
// Die Verbindung selbst steht in js/llm.js. Solange der Schalter aus ist,
// wird nirgendwo hin gefragt; auch eingeschaltet nur auf Knopfdruck.
//
// Modellnamen und Fehlermeldungen kommen vom Server — sie landen nur über
// textContent auf der Seite, nie als HTML.
import { llmPrefs, saveLlmPrefs, listModels, normalizeBase, LLM_URL } from './llm.js';
import { t, tn, onLangChange } from './i18n.js';

/** @type {(id: string) => any} */
const $ = id => document.getElementById(id);

/** Der Text zu einem Fehler aus js/llm.js. */
export function llmErrorText(e) {
  if (!e?.code) return t('ai.err.badAnswer');
  return t('ai.err.' + e.code, { detail: e.detail });
}

let test = null; // laufende Prüfung (AbortController) — eine neue löst sie ab

function status(text, kind = '') {
  $('set-ai-status').textContent = text;
  $('set-ai-status').dataset.kind = kind;
}

/** Die Modell-Liste; das gewählte bleibt stehen, auch wenn es gerade nicht geladen ist. */
function fillModels(models) {
  const { model } = llmPrefs();
  const names = model && !models.includes(model) ? [model, ...models] : models;
  $('set-ai-model').replaceChildren(new Option(t('ai.modelAuto'), ''), ...names.map(n => new Option(n, n)));
  $('set-ai-model').value = model;
}

async function runTest() {
  test?.abort();
  const mine = test = new AbortController();
  status(t('ai.testing'));
  try {
    const models = await listModels(llmPrefs().url, { signal: mine.signal });
    if (mine !== test) return;
    fillModels(models);
    if (models.length) status(tn('ai.found', models.length), 'ok');
    else status(t('ai.err.noModel'), 'bad');
  } catch (e) {
    if (mine === test) status(llmErrorText(e), 'bad');
  }
}

export function initLlmSettings() {
  if (!$('set-ai-on')) return;
  const show = () => {
    const p = llmPrefs();
    $('set-ai-on').checked = p.on;
    $('set-ai-more').hidden = !p.on;
    $('set-ai-url').value = p.url;
    fillModels([]);
  };
  show();

  $('set-ai-on').addEventListener('change', () => {
    test?.abort();
    test = null;
    saveLlmPrefs({ on: $('set-ai-on').checked });
    status('');
    show();
  });
  $('set-ai-url').addEventListener('change', () => {
    const text = $('set-ai-url').value.trim() || LLM_URL;
    $('set-ai-url').value = text;
    // Eine unbrauchbare Adresse wird nicht gespeichert — die alte gilt weiter.
    if (!normalizeBase(text)) { test?.abort(); test = null; status(t('ai.err.badUrl'), 'bad'); return; }
    saveLlmPrefs({ url: text });
    status('');
  });
  $('set-ai-model').addEventListener('change', () => saveLlmPrefs({ model: $('set-ai-model').value }));
  $('set-ai-test').addEventListener('click', () => {
    if (normalizeBase($('set-ai-url').value)) runTest();
    else status(t('ai.err.badUrl'), 'bad');
  });
  onLangChange(() => { fillModels([...$('set-ai-model').options].map(o => o.value).filter(Boolean)); status(''); });
}
