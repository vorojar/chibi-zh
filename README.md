# chibi-zh — 几 MB 的中文端侧 TTS / A few-megabyte on-device Mandarin TTS

**在线演示 / Live demo: https://vorojar.github.io/chibi-zh/**

浏览器本地合成，文本不离开设备。默认语速 **0.88**。
Synthesis runs entirely in the browser; text never leaves the device. Default speed **0.88**.

## 模型 / Model

- `model/voice-v1-int4-fp16c.onnx`：INT4 模型 4,888,602 B（约 4.89 MB），24 kHz，单音色男声（设计音色，非真人克隆）。
- 整包传输口径约 **8.79 MB**（模型 + 前端 + 页面 + ONNX Runtime Web WASM，gzip）；模型+前端+页面 4.99 MB。
- 中文前端约 88 KB：6,763 个常用字读音 + 211 条多音字覆盖 + 医学词表，输出声母 + 带调韵母共 218 token；数字、单位自动转读法，英文缩写逐字母读。
- 速度：Node 单线程 WASM RTF 约 0.110（约 9 倍实时）；桌面 CPU 原生推理更快。

INT4 model, 4,888,602 bytes (~4.89 MB), 24 kHz, single designed male voice (not a clone of any real person). Total transfer size ~8.79 MB gzipped including the ONNX Runtime Web WASM runtime. The ~88 KB Chinese frontend maps 6,763 characters plus 211 polyphone overrides and a medical lexicon to 218 initial + toned-final tokens.

## 指标 / Metrics（paragraph / daily 测试文本）

| 指标 Metric | paragraph | daily |
|---|---:|---:|
| CPP（越高越纯） | 0.300 | 0.290 |
| NSDF rho | 0.815 | 0.757 |
| 高频噪声 HF noise | −33.3 dB | −33.6 dB |
| CER（SenseVoice 转写） | 0.96% | 1.74% |

## 训练 / Training

在 tiny-voca-zh 基座（ZH_M1 槽位）上，用 Qwen3-TTS 设计音色教师合成的 1,176 句微调 4,500 步。音色为文本描述生成的设计音色，不含任何真人录音或克隆权重。

Fine-tuned for 4,500 steps on 1,176 sentences synthesized by a Qwen3-TTS designed-voice teacher, starting from the tiny-voca-zh base (ZH_M1 slot). The voice is designed from a text description; no real-person recording or cloned-voice weights are included.

## 许可与归属 / License & attribution

Apache-2.0，见 [LICENSE](LICENSE) 与 [NOTICE](NOTICE)。上游：

- [tiny-voca-zh](https://github.com/xiaoliukuailiu/tiny-voca-zh)（Apache-2.0）基座与训练路线
- [uezo/maid-k2-3481-tiny-voca](https://huggingface.co/uezo/maid-k2-3481-tiny-voca)（Apache-2.0）微调先例
- [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)（Apache-2.0）教师音色合成
- [ONNX Runtime Web](https://github.com/microsoft/onnxruntime)（MIT）浏览器运行时

## 本地运行 / Run locally

任意静态服务器托管本目录即可，例如 `python3 -m http.server` 后打开页面。
Serve this directory with any static file server, e.g. `python3 -m http.server`.

## 已知限制 / Limitations

单音色、无情感控制；英文整词为近似读音（缩写逐字母读）；多音字长尾仍可能读错。
Single voice, no emotion control; full English words are approximated (abbreviations are spelled out); rare polyphones may still be misread.
