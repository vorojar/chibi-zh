'use strict';
const $ = id => document.getElementById(id);
let worker = null, workerReady = false, audioCtx = null, stopped = false;
let sources = [], pending = new Map(), nextId = 0;

function setStatus(msg) { $('status').textContent = msg; }
$('speed').addEventListener('input', e =>
  $('speedVal').textContent = (+e.target.value).toFixed(2));

const t0 = performance.now();
worker = new Worker('worker.js');
worker.onmessage = e => {
  const m = e.data;
  if (m.type === 'progress') {
    $('loadfill').style.width = m.pct + '%';
    $('loadpct').textContent = `模型加载中 ${m.pct}%`;
    $('speak').textContent = `模型加载中 ${m.pct}%`;
  } else if (m.type === 'ready') {
    $('loadfill').style.width = '100%';
    $('loadpct').textContent = '模型已加载 100%';
    setTimeout(() => $('loadbar').classList.add('hidden'), 800);
    workerReady = true;
    $('speak').disabled = false;
    $('speak').textContent = '朗读';
    setStatus(`模型已加载（${((performance.now() - t0) / 1000).toFixed(1)} 秒，含下载；` +
      `ONNX Runtime Web WASM，${m.threads} 线程）。`);
  } else if (m.type === 'done' || m.type === 'error') {
    const p = pending.get(m.id);
    if (p) { pending.delete(m.id); m.type === 'done' ? p.resolve(m) : p.reject(new Error(m.message)); }
    else if (m.type === 'error') setStatus(m.message);
  }
};
worker.onerror = e => setStatus('合成引擎加载失败：' + e.message);

function synthRemote(sentence, speed) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, {resolve, reject});
    worker.postMessage({type: 'synth', id, sentence, speed});
  });
}

function wavBlob(wave) {
  const buf = new ArrayBuffer(44 + wave.length * 2), dv = new DataView(buf);
  const wstr = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  wstr(0, 'RIFF'); dv.setUint32(4, 36 + wave.length * 2, true); wstr(8, 'WAVEfmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, 24000, true); dv.setUint32(28, 48000, true);
  dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  wstr(36, 'data'); dv.setUint32(40, wave.length * 2, true);
  for (let i = 0; i < wave.length; i++)
    dv.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(wave[i] * 32767))), true);
  return new Blob([buf], {type: 'audio/wav'});
}

// 长句按分句标点再切，避免 token 超过模型上限（max_tokens 512）
function splitLong(sentence) {
  if (sentence.length <= 90) return [sentence];
  const parts = sentence.split(/(?<=[，,；;：:、—])/).filter(p => p.trim());
  return parts.length > 1 ? parts : [sentence];
}

$('stop').addEventListener('click', () => {
  stopped = true;
  for (const s of sources) { try { s.stop(); } catch (e) {} }
  sources = [];
  $('stop').disabled = true; $('speak').disabled = false;
  setStatus('已停止。');
});

$('speak').addEventListener('click', async () => {
  if (!workerReady) return;
  const text = $('text').value.trim();
  if (!text) { setStatus('先输入要朗读的文字。'); return; }
  const speed = +$('speed').value;
  stopped = false; sources = [];
  $('speak').disabled = true; $('stop').disabled = false;
  $('download').classList.add('hidden'); $('player').classList.add('hidden');
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  await audioCtx.resume();
  const jobs = [];
  text.replace(/\r\n/g, '\n').split('\n').filter(p => p.trim()).forEach((para, pi, paras) => {
    const sentences = splitSentences(para)
      .flatMap(splitLong)
      .map(s => /[。．！？!?…、，,；;：:]$/.test(s.trim()) ? s : s.trim() + '。');
    sentences.forEach((sentence, si) => {
      const last = si === sentences.length - 1;
      jobs.push({sentence, pause: last ? (pi < paras.length - 1 ? 0.30 : 0) : 0.12});
    });
  });
  const parts = [];
  let playAt = audioCtx.currentTime + 0.05, firstMs = null;
  const start = performance.now();
  const unknown = new Set(), fallback = new Set();
  try {
    const inflight = new Map();
    const launch = i => {
      if (i < jobs.length && !inflight.has(i))
        inflight.set(i, synthRemote(jobs[i].sentence, speed));
    };
    launch(0); launch(1); launch(2);
    for (let i = 0; i < jobs.length; i++) {
      if (stopped) break;
      setStatus(`合成第 ${i + 1}/${jobs.length} 句…`);
      const res = await inflight.get(i);
      launch(i + 3);
      (res.unknown || []).forEach(w => unknown.add(w));
      (res.fallback || []).forEach(w => fallback.add(w));
      if (!res.wave) continue;
      if (firstMs === null) firstMs = performance.now() - start;
      parts.push(res.wave);
      if (jobs[i].pause > 0) parts.push(new Float32Array(Math.round(jobs[i].pause * 24000)));
      const buffer = audioCtx.createBuffer(1, res.wave.length, 24000);
      buffer.copyToChannel(res.wave, 0);
      const src = audioCtx.createBufferSource();
      src.buffer = buffer; src.connect(audioCtx.destination);
      playAt = Math.max(playAt, audioCtx.currentTime + 0.02);
      src.start(playAt);
      playAt += res.wave.length / 24000 + jobs[i].pause;
      sources.push(src);
    }
    if (!parts.length) throw new Error('没有可读的句子');
    const total = parts.reduce((a, p) => a + p.length, 0);
    const all = new Float32Array(total);
    let pos = 0;
    for (const p of parts) { all.set(p, pos); pos += p.length; }
    const url = URL.createObjectURL(wavBlob(all));
    $('player').src = url; $('player').classList.remove('hidden');
    const dl = $('download'); dl.href = url; dl.classList.remove('hidden');
    if (!stopped)
      setStatus(`首句合成 ${(firstMs / 1000).toFixed(1)} 秒，全文 ${(total / 24000).toFixed(1)} 秒音频，本地合成完成。` +
        (unknown.size ? ` 未收录字/音节：${[...unknown].join('、')}。` : '') +
        (fallback.size ? ` 英文词 ${[...fallback].join('、')} 不在词典内，按近似读音读。` : ''));
  } catch (e) {
    setStatus('合成失败：' + e.message);
  } finally {
    $('speak').disabled = false;
    if (stopped) $('stop').disabled = true;
  }
});
