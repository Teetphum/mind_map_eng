/**
 * IELTS vocabulary for /ielts/. The words live in ./ielts/*.txt, one per line:
 *
 *   abandon | v. | ละทิ้ง | əˈbandən | อะ-แบน-เดิ่น | Many farmers abandoned their land.
 *
 * Blank lines and lines starting with # are ignored. A malformed line fails the build.
 */
export interface Word {
  word: string;
  /** Part of speech: n. / v. / adj. / adv. / prep. / conj. */
  pos: string;
  /** Thai meaning */
  th: string;
  /** IPA, without slashes */
  ipa: string;
  /** Thai pronunciation, syllables split with - */
  say: string;
  example: string;
}

const files = import.meta.glob<string>('./ielts/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parse(file: string, text: string): Word[] {
  const words: Word[] = [];
  text.split(/\r?\n/).forEach((line, i) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const fields = trimmed.split('|').map((f) => f.trim());
    if (fields.length !== 6 || fields.some((f) => !f)) {
      throw new Error(`${file}:${i + 1}: expected 6 non-empty fields separated by |, got "${trimmed}"`);
    }
    const [word, pos, th, ipa, say, example] = fields;
    words.push({ word, pos, th, ipa: ipa.replace(/^\/|\/$/g, ''), say, example });
  });
  return words;
}

export const ieltsWords: Word[] = Object.entries(files)
  .flatMap(([file, text]) => parse(file, text))
  .sort((a, b) => a.word.localeCompare(b.word));

const seen = new Set<string>();
for (const { word } of ieltsWords) {
  if (seen.has(word)) throw new Error(`IELTS vocabulary: "${word}" is listed twice`);
  seen.add(word);
}

export const POS_LABELS: Record<string, string> = {
  'n.': 'noun',
  'v.': 'verb',
  'adj.': 'adjective',
  'adv.': 'adverb',
  'prep.': 'preposition',
  'conj.': 'conjunction',
};
