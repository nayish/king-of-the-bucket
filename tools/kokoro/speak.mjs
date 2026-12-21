import fs from 'node:fs';
import path from 'node:path';
import { env } from '@huggingface/transformers';
import { KokoroTTS } from 'kokoro-js';

const [jobsFile, outDir] = process.argv.slice(2);
env.cacheDir = new URL('./model/', import.meta.url).pathname;
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });

const MODEL_SPELLING = [
  [/dʒ/g, 'ʤ'], [/tʃ/g, 'ʧ'], [/aɪ/g, 'I'], [/aʊ/g, 'W'], [/eɪ/g, 'A'], [/ɔɪ/g, 'Y'], [/oʊ/g, 'O'],
  [/ɚ(?=ɹ)/g, 'ə'], [/ɚ/g, 'əɹ'], [/ɜː(?!ɹ)/g, 'ɜɹ'], [/ɐ/g, 'ə'], [/ɾ/g, 'T'], [/ː/g, ''],
];
const NAMES = [[/nˈɛʤɛv/g, 'nˈɛɡɛv'], [/bæmbˈæ/g, 'bˈɑmbə'], [/ˈOməɹ/g, 'ˈOmɛɹ'], [/jˈænI/g, 'jɑnˈI']];
const CONSONANT = 'bdfhjklmnpstvwzðŋɡɹʃʒʤʧθ';
const SPEECH = {
  yanai: sounds => sounds.replace(new RegExp(`s(?![${CONSONANT}])`, 'g'), 'θ'),
  negev: sounds => sounds.replace(/ɹ(?=[ˈˌ]?[aeiouɑæɛɪʊʌəɔAIOWY])/g, 'w').replace(/əɹ/g, 'ə').replace(/ð/g, 'd').replace(/θ(?=\s|$|[.!?,])/g, 'f'),
};

const tokenizer = tts.tokenizer;
let current;
let heard;
tts.tokenizer = (sounds, options) => {
  let out = [...MODEL_SPELLING, ...NAMES].reduce((text, [from, to]) => text.replace(from, to), sounds);
  if (/\bow\b/i.test(current.words)) out = out.replace(/ˈO(?![a-zɡɹʃ])/, 'ˈW');
  out = out.replace(/Iəm(?=\s|$|[.!?,])/g, 'ˈI æm');
  if (SPEECH[current.who]) out = SPEECH[current.who](out);
  heard = out;
  return tokenizer(out, options);
};

for (const job of JSON.parse(fs.readFileSync(jobsFile, 'utf8'))) {
  current = job;
  const { audio } = await tts.generate(job.words, { voice: job.voice, speed: job.speed });
  fs.writeFileSync(path.join(outDir, `${job.key}.pcm`), Int16Array.from(audio, v => Math.max(-1, Math.min(1, v)) * 32000));
  if (process.env.SHOW) console.log(`${job.who} | ${job.words} | ${heard}`);
}
