// maid-voice (tiny-voca zh) 中文前端：声母 token + 带调韵母 token，共 218 个。
// 符号表与 ehfics maid 原仓 zh/onnx/config.json / runtime/k2_zh.py 一致（纯文本核对）：
//   5 特殊 + 12 标点 + 21 声母 + 36 韵母 x 5 声调 = 218。
// 读音数据复用本地 frontend-data.js（6763 常用字 + 211 多音字覆盖 + 医学/常用词表，
// 约 50KB），替代原仓 pypinyin phrases_dict(2.55MB)+pinyin_dict(0.79MB)+names.tsv(1.22MB)。
// normalize/segment/wordSyllables 来自同目录 frontend.js（先于本文件加载）。
'use strict';
const MAID_SPECIALS = ['<pad>', '<bos>', '<eos>', '<sp>', '<unk>'];
const MAID_PUNCT = [',', '.', '?', '!', ';', ':', '"', "'", '(', ')', '—', '…'];
const MAID_INITIALS = ['b','p','m','f','d','t','n','l','g','k','h','j','q','x','zh','ch','sh','r','z','c','s'];
const MAID_FINALS = ['a','o','e','ai','ei','ao','ou','an','en','ang','eng','ong','er',
  'i','ia','ie','iao','iu','ian','in','iang','ing','iong',
  'u','ua','uo','uai','ui','uan','un','uang','ueng','v','ve','van','vn'];
const MAID_SYMBOLS = [...MAID_SPECIALS, ...MAID_PUNCT, ...MAID_INITIALS,
  ...MAID_FINALS.flatMap(f => [1,2,3,4,5].map(t => f + t))];
const MAID_SYMBOL_TO_ID = {};
MAID_SYMBOLS.forEach((s, i) => MAID_SYMBOL_TO_ID[s] = i);
const MAID_FINAL_SET = new Set(MAID_FINALS);
const MAID_YW = {yi:['','i'],ya:['','ia'],ye:['','ie'],yao:['','iao'],you:['','iu'],
  yan:['','ian'],yin:['','in'],yang:['','iang'],ying:['','ing'],yong:['','iong'],
  yu:['','v'],yue:['','ve'],yuan:['','van'],yun:['','vn'],
  wu:['','u'],wa:['','ua'],wo:['','uo'],wai:['','uai'],wei:['','ui'],
  wan:['','uan'],wen:['','un'],wang:['','uang'],weng:['','ueng']};
const MAID_FINAL_ALIASES = {iou:'iu', uei:'ui', uen:'un', ir:'i', iz:'i', io:'iao'};

// 一个无调拼音音节 -> [声母, 韵母]；韵母不在 36 个清单内返回 null。
function maidSplitSyllable(syl) {
  const s = syl.replace(/ü/g, 'v').replace(/u:/g, 'v');
  if (MAID_YW[s]) return MAID_YW[s];
  // 哟/唷 yo、嗯 n：原仓 final 清单无 io/n（会判 unknown），这里近似映射免得丢音
  if (s === 'yo') return ['', 'iao'];
  if (s === 'n' || s === 'ng') return ['', 'en'];
  if (s === 'm') return ['', 'en'];
  let initial = '';
  for (const cand of ['zh', 'ch', 'sh']) if (s.startsWith(cand)) { initial = cand; break; }
  if (!initial && s && 'bpmfdtnlgkhjqxrzcs'.includes(s[0])) initial = s[0];
  let final = s.slice(initial.length);
  if ('jqx'.includes(initial) && final.startsWith('u')) final = 'v' + final.slice(1);
  final = MAID_FINAL_ALIASES[final] || final;
  if (!MAID_FINAL_SET.has(final)) return null;
  return [initial, final];
}

// k2_zh.apply_sandhi 同规则（逐分句）：不/一变调 + 三声连读。
function maidApplySandhi(syllables, chars) {
  const tones = syllables.map(s => s[1]);
  for (let i = 0; i + 1 < tones.length; i++) {
    if (chars[i] === '不' && tones[i] === 4 && tones[i + 1] === 4) tones[i] = 2;
    else if (chars[i] === '一' && tones[i] === 1) {
      if (tones[i + 1] === 4) tones[i] = 2;
      else if ([1, 2, 3].includes(tones[i + 1])) tones[i] = 4;
    }
  }
  for (let i = 0; i + 1 < tones.length; i++)
    if (tones[i] === 3 && tones[i + 1] === 3) tones[i] = 2;
  return syllables.map((s, i) => [s[0], tones[i]]);
}

const MAID_PUNCT_FOLD = {'，':',','、':',',',':',','。':'.','.':'.','？':'?','?':'?',
  '！':'!','!':'!','；':';',';':';','：':':',':':':','…':'…','—':'—',
  '《':'(','「':'(','『':'(','【':'(','（':'(','(':'(',
  '》':')','」':')','』':')','】':')','）':')',')':')',
  '“':'"','”':'"','"':'"','‘':"'",'’':"'","'":"'"};

// text -> {symbols, ids, stress, unknown}；无可读内容返回 null。
function maidPhonemize(text) {
  const normalized = normalize(text);
  const symbols = ['<bos>'];
  const unknown = [];
  let said = false;
  let buf = '';
  const flush = () => {
    if (!buf) return;
    const syllables = [], chars = [];
    for (const word of segment(buf)) {
      let syls;
      if (word.startsWith('\x01')) {
        syls = wordSyllables(word);
        syllables.push(...syls); chars.push(...Array(syls.length).fill(null));
      } else if ([...word].every(c => c >= '\u4e00' && c <= '\u9fff')) {
        syls = wordSyllables(word);
        if (syls.length < [...word].length)
          for (const c of word) if (!CHAR_MAP.has(c)) unknown.push(c);
        syllables.push(...syls);
        chars.push(...[...word].slice(0, syls.length));
        while (chars.length < syllables.length) chars.push(null);
      }
    }
    for (const [syl, tone] of maidApplySandhi(syllables, chars)) {
      const parts = maidSplitSyllable(syl);
      if (!parts) { unknown.push(syl + tone); symbols.push('<unk>'); said = true; continue; }
      if (parts[0]) symbols.push(parts[0]);
      symbols.push(parts[1] + tone);
      said = true;
    }
    buf = '';
  };
  for (const ch of normalized) {
    const punct = MAID_PUNCT_FOLD[ch];
    if (punct) {
      flush();
      if (symbols[symbols.length - 1] !== punct) symbols.push(punct);
    } else if (ch === '\x01' || ch === '\x02' || (ch >= '\u4e00' && ch <= '\u9fff') ||
               /[A-Za-z]/.test(ch)) {
      buf += ch;
    }
    // 其余符号（/ ~ - · 等）丢弃，与 k2_zh.pieces 的 else continue 一致
  }
  flush();
  if (!said) return null;
  symbols.push('<eos>');
  return {symbols, ids: symbols.map(s => MAID_SYMBOL_TO_ID[s]),
          stress: symbols.map(() => 0), unknown};
}

if (typeof module !== 'undefined')
  module.exports = {maidPhonemize, maidSplitSyllable, MAID_SYMBOLS, MAID_SYMBOL_TO_ID};
