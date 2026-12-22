// ════════════════════════════════════════════════════════════════════
// ESC — Text sicher in HTML einsetzen
// ════════════════════════════════════════════════════════════════════
// Namen von Sprites, Ebenen und Paletten stehen auch in Dateien, die jemand
// anders geschickt hat. Alles davon muss hier durch, bevor es in innerHTML
// landet — sonst führt der Browser aus, was im Namen steht.

/** @param {any} s */
export function esc(s) {
  return String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
