// Rust/WASM runtime worker: 192-channel single design voice, locked combo
// pitch_range 1.1 + pitch_damp 0.5 + pitch_shift 0.03 (noise -0.3 baked
// into the GGUF). Frontend (English readings, sandhi) and EQ/pause floor
// stay in JS as before.
'use strict';
importScripts('frontend-data.js?v=4', 'frontend.js?v=4');
const PITCH_RANGE = 1.1, PITCH_SHIFT = 0.03, PITCH_DAMP = 0.5;
const COMMA_PAUSE_FRAMES = Math.round(0.22 * 24000 / 256);
let synth = null;
const ready = (async () => {
  const rt = await import('./runtime/chibi_tts.js?v=4');
  await rt.default({ module_or_path: 'runtime/chibi_tts_bg.wasm?v=4' });
  const bytes = new Uint8Array(await (await fetch('model/model.gguf?v=4')).arrayBuffer());
  const ptr = rt.reserve(bytes.length);
  new Uint8Array(rt.wasm_memory().buffer, ptr, bytes.length).set(bytes);
  synth = rt.Synthesizer.from_reserved();
  postMessage({ type: 'ready', wasm: true });
})().catch(e => postMessage({ type: 'error', message: e.message }));
function fft(re, im, inverse) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { const tr = re[i]; re[i] = re[j]; re[j] = tr; const ti = im[i]; im[i] = im[j]; im[j] = ti; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (inverse ? 2 : -2) * Math.PI / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cwr = 1, cwi = 0;
      for (let k = 0; k < len / 2; k++) {
        const ur = re[i + k], ui = im[i + k];
        const vr = re[i + k + len / 2] * cwr - im[i + k + len / 2] * cwi;
        const vi = re[i + k + len / 2] * cwi + im[i + k + len / 2] * cwr;
        re[i + k] = ur + vr; im[i + k] = ui + vi;
        re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi;
        const nwr = cwr * wr - cwi * wi; cwi = cwr * wi + cwi * wr; cwr = nwr;
      }
    }
  }
  if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}
function applyEq(wave) {
  const n = wave.length;
  let size = 1; while (size < n * 2) size <<= 1;
  const re = new Float64Array(size), im = new Float64Array(size);
  re.set(wave); fft(re, im, false);
  for (let b = 0; b <= size / 2; b++) {
    const freq = Math.max(b * 24000 / size, 20);
    let db = 0;
    for (const [center, g] of [[300, -1.5], [500, 2.0]])
      db += g * Math.exp(-0.5 * (Math.log2(freq / center) / 0.7) ** 2);
    db += 2.0 / (1 + Math.exp(-Math.log2(freq / 4000) * 4));
    const gain = 10 ** (db / 20);
    re[b] *= gain; im[b] *= gain;
    if (b > 0 && b < size / 2) { re[size - b] *= gain; im[size - b] *= gain; }
  }
  fft(re, im, true);
  return Float32Array.from(re.subarray(0, n));
}
function floorPauses(wave, ids, durations) {
  const punct = new Set([SYMBOL_TO_ID['_'], SYMBOL_TO_ID['?'], SYMBOL_TO_ID['!']]);
  const phones = new Set([...INITIALS, ...FINALS, '<unk>'].map(s => SYMBOL_TO_ID[s]));
  let phoneAfter = false; const internal = new Array(ids.length).fill(false);
  for (let t = ids.length - 1; t >= 0; t--) {
    if (punct.has(ids[t]) && phoneAfter) internal[t] = true;
    if (phones.has(ids[t])) phoneAfter = true;
  }
  const parts = []; let pos = 0, changed = false;
  for (let t = 0; t < ids.length; t++) {
    const len = durations[t] * 256;
    parts.push(wave.subarray(pos, pos + len)); pos += len;
    if (internal[t] && durations[t] < COMMA_PAUSE_FRAMES) {
      parts.push(new Float32Array((COMMA_PAUSE_FRAMES - durations[t]) * 256));
      changed = true;
    }
  }
  if (!changed) return wave;
  const total = parts.reduce((a, p) => a + p.length, 0);
  const out = new Float32Array(total); let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}
onmessage = async e => {
  const m = e.data;
  if (m.type !== 'synth') return;
  try {
    await ready;
    EN_FALLBACK = [];
    const t0 = performance.now();
    const layer = readSentence(m.sentence);
    if (!layer) { postMessage({ type: 'done', id: m.id, wave: null, ms: 0, fallback: EN_FALLBACK }); return; }
    const [symbols, pitch] = layer;
    const ids = symbols.map(s => SYMBOL_TO_ID[s]);
    if (ids.length > 500) throw new Error('单句太长，请加标点拆开');
    let wave = synth.synthesize(new Uint32Array(ids), new Uint32Array(pitch),
      0, m.speed, PITCH_SHIFT, PITCH_RANGE, PITCH_DAMP, m.seed + 1,
      new Float32Array(), new Float32Array());
    wave = floorPauses(wave, ids, synth.durations());
    wave = applyEq(wave);
    let peak = 0; for (const v of wave) peak = Math.max(peak, Math.abs(v));
    if (peak > 0.99) for (let i = 0; i < wave.length; i++) wave[i] *= 0.99 / peak;
    postMessage({ type: 'done', id: m.id, wave, ms: performance.now() - t0, fallback: EN_FALLBACK }, [wave.buffer]);
  } catch (err) { postMessage({ type: 'error', id: m.id, message: err.message }); }
};
