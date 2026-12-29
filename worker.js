// ONNX Runtime Web (WASM EP) worker：maid-voice 全量版（run-big，5997 句）int4 模型，voice=1 (ZH_M1)。
// ORT 自托管在 runtime/（手机 test-site CSP script-src 'self'，CDN 脚本会被拦）。
'use strict';
importScripts('frontend-data.js', 'frontend.js', 'maid-frontend.js', 'runtime/ort.wasm.min.js');
const MODEL_URL = 'model/voice-v1-int4-fp16c.onnx';
const MAX_FRAMES = 3000, HOP = 256;
let session = null;
const ready = (async () => {
  ort.env.wasm.wasmPaths = new URL('runtime/', self.location.href).href;
  ort.env.wasm.numThreads = self.crossOriginIsolated
    ? Math.min(4, navigator.hardwareConcurrency || 2) : 1;
  ort.env.wasm.proxy = false;
  // 流式下载模型+ORT wasm，按已知未压缩字节数报进度；wasm 预取进 HTTP 缓存供 ORT 复用
  const FILES = [[MODEL_URL, 4888602], ['runtime/ort-wasm-simd-threaded.wasm', 14848852],
                 ['runtime/ort-wasm-simd-threaded.mjs', 24738]];
  const TOTAL = FILES.reduce((a, f) => a + f[1], 0);
  let loaded = 0, modelBuf = null;
  for (const [url, size] of FILES) {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(url + ' 下载失败 ' + resp.status);
    const reader = resp.body.getReader(), chunks = [];
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      chunks.push(value); loaded += value.length;
      postMessage({type: 'progress', pct: Math.min(99, Math.round(loaded / TOTAL * 100))});
    }
    if (url === MODEL_URL) {
      const buf = new Uint8Array(loaded >= size ? chunks.reduce((a,c)=>a+c.length,0) : size);
      let o = 0; for (const c of chunks) { buf.set(c, o); o += c.length; }
      modelBuf = buf.buffer;
    }
  }
  postMessage({type: 'progress', pct: 99});
  session = await ort.InferenceSession.create(modelBuf, {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all',
  });
  postMessage({type: 'ready', inputs: session.inputNames, outputs: session.outputNames,
               threads: ort.env.wasm.numThreads});
})().catch(e => postMessage({type: 'error', message: '模型加载失败：' + e.message}));

// 确定性高斯噪声（seed 固定，同一句每次合成一致；与原仓 speak.py 同形 [1, 768000]）
function gaussianNoise(seed, n) {
  let a = seed >>> 0;
  const rand = () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const out = new Float32Array(n);
  for (let i = 0; i < n; i += 2) {
    const r = Math.sqrt(-2 * Math.log(rand() || 1e-12)), th = 2 * Math.PI * rand();
    out[i] = r * Math.cos(th);
    if (i + 1 < n) out[i + 1] = r * Math.sin(th);
  }
  return out;
}

onmessage = async e => {
  const m = e.data;
  if (m.type !== 'synth') return;
  try {
    await ready;
    if (!session) throw new Error('模型未就绪');
    EN_FALLBACK = [];
    const t0 = performance.now();
    const ph = maidPhonemize(m.sentence);
    if (!ph) { postMessage({type: 'done', id: m.id, wave: null, ms: 0}); return; }
    if (ph.ids.length > 500) throw new Error('单句太长，请加标点拆开');
    const feeds = {
      tokens: new ort.Tensor('int64', BigInt64Array.from(ph.ids, BigInt), [1, ph.ids.length]),
      stress: new ort.Tensor('int64', new BigInt64Array(ph.ids.length), [1, ph.ids.length]),
      voice: new ort.Tensor('int64', BigInt64Array.from([1n]), [1]),
      speed: new ort.Tensor('float32', Float32Array.from([m.speed]), [1]),
      pitch_shift: new ort.Tensor('float32', Float32Array.from([0]), [1]),
      pitch_range: new ort.Tensor('float32', Float32Array.from([1]), [1]),
    };
    if (session.inputNames.includes('noise'))
      feeds.noise = new ort.Tensor('float32', gaussianNoise(42 + m.id, MAX_FRAMES * HOP),
                                   [1, MAX_FRAMES * HOP]);
    const out = await session.run(feeds);
    let wave = out.audio.data;
    if (!(wave instanceof Float32Array)) wave = Float32Array.from(wave);
    let peak = 0;
    for (const v of wave) peak = Math.max(peak, Math.abs(v));
    if (peak > 0.99) for (let i = 0; i < wave.length; i++) wave[i] *= 0.99 / peak;
    postMessage({type: 'done', id: m.id, wave, ms: performance.now() - t0,
                 tokens: ph.ids.length, unknown: ph.unknown, fallback: EN_FALLBACK},
                [wave.buffer]);
  } catch (err) {
    postMessage({type: 'error', id: m.id, message: err.message});
  }
};
