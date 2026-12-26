# chibi-zh — 几 MB 的中文端侧朗读模型

**在线演示 / Live demo: https://vorojar.github.io/chibi-zh/**

一个能在浏览器里直接合成中文语音的小模型：整页约 3.1 MB，模型权重约 2.8 MB
（GGUF q4 量化，382 万参数，设计音色单音色），合成全程在本地完成，不经过服务器，
断网也能读。目标场景是医学文章朗读：数字、剂量、单位、英文缩写自动转成读法。

A few-megabyte Chinese text-to-speech model that runs entirely in the browser:
about 3.1 MB for the whole page, 2.8 MB of GGUF q4 weights (3.82M parameters,
single designed voice). Synthesis is fully on-device; no server is involved.
Built for reading Chinese medical articles aloud, with number, dosage, unit,
and English-abbreviation normalization.

## 指标 / Metrics (192-channel model)

- 参数 / Parameters: 3,817,963
- 权重 / Weights: 2,760,224 bytes (GGUF q4); 整页包 / whole demo package: ~3.06 MB
- 字错误率 / Character error rate: 0.96% (13-sample test set, ASR-scored)
- 高频噪声 / High-frequency noise: −31.08 dB (median)
- 速度 / Speed: ~13.7× real time (Node, SIMD WASM, shared cloud CPU; faster on phones/desktops)
- 训练 / Training: distilled from Qwen3-TTS teacher audio, 19,344 screened sentences, 220,000 steps

已知局限：源-滤波激励仍有可闻的电音（周期性过强，CPP 高于教师），
英文单词为中文音节近似读音。详见论文。

Known limitation: the source-filter excitation still has audible electric buzz
(excess periodicity, CPP above the teacher); English words use approximate
Chinese-syllable readings. See the paper for the failure analysis.

## 论文 / Paper

A Few-Megabyte Chinese Text-to-Speech Model for On-Device Medical Article Reading
— https://www.alphaxiv.org/abs/2612.chibi-zh-few-megabyte-chinese-tts

## 来源与致谢 / Credits

本项目 fork 自 Simulacra Inc. 的日语 chibi-tts 与 chibi-runtime
（https://github.com/simulacra-inc/chibi-tts ，Apache-2.0），
中文前端、声调建模、训练数据与模型权重为本项目新增。教师模型为 Qwen3-TTS。

Forked from Simulacra Inc.'s Japanese chibi-tts and chibi-runtime
(Apache-2.0). The Chinese front-end, tone modeling, training data, and
weights are new. Teacher model: Qwen3-TTS.

## AI 披露 / AI disclosure

实验与写作由 AI agent（Muse）在作者指导下完成，作者对内容负全责。

Experiments and writing were carried out with an AI agent (Muse) under the
author's direction; the author takes full responsibility for the content.

## License

Apache-2.0. See [LICENSE](LICENSE).
