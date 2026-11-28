/**
 * Irregular verbs for the V1 / V2 / V3 table (/verbs/).
 * Alternative forms are written "a / b"; the first one decides the pattern.
 */
export interface Verb {
  v1: string;
  v2: string;
  v3: string;
  /** Thai meaning */
  th: string;
}

export const irregularVerbs: Verb[] = [
  // A - A - A
  { v1: 'bet', v2: 'bet', v3: 'bet', th: 'พนัน' },
  { v1: 'broadcast', v2: 'broadcast', v3: 'broadcast', th: 'ออกอากาศ' },
  { v1: 'burst', v2: 'burst', v3: 'burst', th: 'ระเบิด, แตกออก' },
  { v1: 'cost', v2: 'cost', v3: 'cost', th: 'มีราคา' },
  { v1: 'cut', v2: 'cut', v3: 'cut', th: 'ตัด' },
  { v1: 'hit', v2: 'hit', v3: 'hit', th: 'ตี, ชน' },
  { v1: 'hurt', v2: 'hurt', v3: 'hurt', th: 'ทำให้เจ็บ' },
  { v1: 'let', v2: 'let', v3: 'let', th: 'ปล่อยให้, อนุญาตให้' },
  { v1: 'put', v2: 'put', v3: 'put', th: 'วาง' },
  { v1: 'quit', v2: 'quit', v3: 'quit', th: 'เลิก, ลาออก' },
  { v1: 'read', v2: 'read', v3: 'read', th: 'อ่าน (ช่อง 2 และ 3 ออกเสียงว่า เร็ด)' },
  { v1: 'set', v2: 'set', v3: 'set', th: 'ตั้ง' },
  { v1: 'shut', v2: 'shut', v3: 'shut', th: 'ปิด' },
  { v1: 'split', v2: 'split', v3: 'split', th: 'แยก, แบ่ง' },
  { v1: 'spread', v2: 'spread', v3: 'spread', th: 'แผ่, กระจาย' },
  { v1: 'upset', v2: 'upset', v3: 'upset', th: 'ทำให้ไม่สบายใจ' },

  // A - A - B
  { v1: 'beat', v2: 'beat', v3: 'beaten', th: 'ตี, เอาชนะ' },

  // A - B - B
  { v1: 'bend', v2: 'bent', v3: 'bent', th: 'งอ, โค้ง' },
  { v1: 'bleed', v2: 'bled', v3: 'bled', th: 'เลือดออก' },
  { v1: 'bring', v2: 'brought', v3: 'brought', th: 'นำมา' },
  { v1: 'build', v2: 'built', v3: 'built', th: 'สร้าง' },
  { v1: 'burn', v2: 'burned / burnt', v3: 'burned / burnt', th: 'เผา, ไหม้' },
  { v1: 'buy', v2: 'bought', v3: 'bought', th: 'ซื้อ' },
  { v1: 'catch', v2: 'caught', v3: 'caught', th: 'จับ' },
  { v1: 'dig', v2: 'dug', v3: 'dug', th: 'ขุด' },
  { v1: 'dream', v2: 'dreamed / dreamt', v3: 'dreamed / dreamt', th: 'ฝัน' },
  { v1: 'feed', v2: 'fed', v3: 'fed', th: 'ให้อาหาร' },
  { v1: 'feel', v2: 'felt', v3: 'felt', th: 'รู้สึก' },
  { v1: 'fight', v2: 'fought', v3: 'fought', th: 'ต่อสู้' },
  { v1: 'find', v2: 'found', v3: 'found', th: 'หา, พบ' },
  { v1: 'flee', v2: 'fled', v3: 'fled', th: 'หลบหนี' },
  { v1: 'get', v2: 'got', v3: 'got / gotten (US)', th: 'ได้รับ' },
  { v1: 'hang', v2: 'hung', v3: 'hung', th: 'แขวน' },
  { v1: 'have', v2: 'had', v3: 'had', th: 'มี' },
  { v1: 'hear', v2: 'heard', v3: 'heard', th: 'ได้ยิน' },
  { v1: 'hold', v2: 'held', v3: 'held', th: 'ถือ, จัด (งาน)' },
  { v1: 'keep', v2: 'kept', v3: 'kept', th: 'เก็บ, รักษา' },
  { v1: 'kneel', v2: 'knelt', v3: 'knelt', th: 'คุกเข่า' },
  { v1: 'lay', v2: 'laid', v3: 'laid', th: 'วางลง (มีกรรม)' },
  { v1: 'lead', v2: 'led', v3: 'led', th: 'นำ' },
  { v1: 'learn', v2: 'learned / learnt', v3: 'learned / learnt', th: 'เรียนรู้' },
  { v1: 'leave', v2: 'left', v3: 'left', th: 'ออกจาก, ทิ้งไว้' },
  { v1: 'lend', v2: 'lent', v3: 'lent', th: 'ให้ยืม' },
  { v1: 'light', v2: 'lit', v3: 'lit', th: 'จุดไฟ' },
  { v1: 'lose', v2: 'lost', v3: 'lost', th: 'ทำหาย, แพ้' },
  { v1: 'make', v2: 'made', v3: 'made', th: 'ทำ, สร้าง' },
  { v1: 'mean', v2: 'meant', v3: 'meant', th: 'หมายถึง' },
  { v1: 'meet', v2: 'met', v3: 'met', th: 'พบ' },
  { v1: 'pay', v2: 'paid', v3: 'paid', th: 'จ่าย' },
  { v1: 'say', v2: 'said', v3: 'said', th: 'พูด' },
  { v1: 'seek', v2: 'sought', v3: 'sought', th: 'แสวงหา' },
  { v1: 'sell', v2: 'sold', v3: 'sold', th: 'ขาย' },
  { v1: 'send', v2: 'sent', v3: 'sent', th: 'ส่ง' },
  { v1: 'shine', v2: 'shone', v3: 'shone', th: 'ส่องแสง' },
  { v1: 'shoot', v2: 'shot', v3: 'shot', th: 'ยิง' },
  { v1: 'sit', v2: 'sat', v3: 'sat', th: 'นั่ง' },
  { v1: 'sleep', v2: 'slept', v3: 'slept', th: 'นอนหลับ' },
  { v1: 'slide', v2: 'slid', v3: 'slid', th: 'ลื่นไถล' },
  { v1: 'smell', v2: 'smelled / smelt', v3: 'smelled / smelt', th: 'ได้กลิ่น, มีกลิ่น' },
  { v1: 'spend', v2: 'spent', v3: 'spent', th: 'ใช้จ่าย, ใช้ (เวลา)' },
  { v1: 'spin', v2: 'spun', v3: 'spun', th: 'หมุน' },
  { v1: 'stand', v2: 'stood', v3: 'stood', th: 'ยืน' },
  { v1: 'stick', v2: 'stuck', v3: 'stuck', th: 'ติด, แปะ' },
  { v1: 'sting', v2: 'stung', v3: 'stung', th: 'ต่อย (แมลง)' },
  { v1: 'strike', v2: 'struck', v3: 'struck', th: 'ตี, โจมตี' },
  { v1: 'swing', v2: 'swung', v3: 'swung', th: 'แกว่ง' },
  { v1: 'teach', v2: 'taught', v3: 'taught', th: 'สอน' },
  { v1: 'tell', v2: 'told', v3: 'told', th: 'บอก' },
  { v1: 'think', v2: 'thought', v3: 'thought', th: 'คิด' },
  { v1: 'understand', v2: 'understood', v3: 'understood', th: 'เข้าใจ' },
  { v1: 'win', v2: 'won', v3: 'won', th: 'ชนะ' },

  // A - B - C
  { v1: 'be', v2: 'was / were', v3: 'been', th: 'เป็น, อยู่, คือ' },
  { v1: 'begin', v2: 'began', v3: 'begun', th: 'เริ่ม' },
  { v1: 'bite', v2: 'bit', v3: 'bitten', th: 'กัด' },
  { v1: 'blow', v2: 'blew', v3: 'blown', th: 'พัด, เป่า' },
  { v1: 'break', v2: 'broke', v3: 'broken', th: 'ทำแตก' },
  { v1: 'choose', v2: 'chose', v3: 'chosen', th: 'เลือก' },
  { v1: 'do', v2: 'did', v3: 'done', th: 'ทำ' },
  { v1: 'draw', v2: 'drew', v3: 'drawn', th: 'วาด' },
  { v1: 'drink', v2: 'drank', v3: 'drunk', th: 'ดื่ม' },
  { v1: 'drive', v2: 'drove', v3: 'driven', th: 'ขับ' },
  { v1: 'eat', v2: 'ate', v3: 'eaten', th: 'กิน' },
  { v1: 'fall', v2: 'fell', v3: 'fallen', th: 'ตก, หล่น' },
  { v1: 'fly', v2: 'flew', v3: 'flown', th: 'บิน' },
  { v1: 'forbid', v2: 'forbade', v3: 'forbidden', th: 'ห้าม' },
  { v1: 'forget', v2: 'forgot', v3: 'forgotten', th: 'ลืม' },
  { v1: 'forgive', v2: 'forgave', v3: 'forgiven', th: 'ให้อภัย' },
  { v1: 'freeze', v2: 'froze', v3: 'frozen', th: 'แข็งตัว, แช่แข็ง' },
  { v1: 'give', v2: 'gave', v3: 'given', th: 'ให้' },
  { v1: 'go', v2: 'went', v3: 'gone', th: 'ไป' },
  { v1: 'grow', v2: 'grew', v3: 'grown', th: 'เติบโต, ปลูก' },
  { v1: 'hide', v2: 'hid', v3: 'hidden', th: 'ซ่อน' },
  { v1: 'know', v2: 'knew', v3: 'known', th: 'รู้' },
  { v1: 'lie', v2: 'lay', v3: 'lain', th: 'นอนลง (ไม่มีกรรม; โกหก = lied)' },
  { v1: 'mistake', v2: 'mistook', v3: 'mistaken', th: 'เข้าใจผิด' },
  { v1: 'ride', v2: 'rode', v3: 'ridden', th: 'ขี่' },
  { v1: 'ring', v2: 'rang', v3: 'rung', th: 'สั่นกระดิ่ง, โทร' },
  { v1: 'rise', v2: 'rose', v3: 'risen', th: 'ขึ้น, ลอยขึ้น' },
  { v1: 'see', v2: 'saw', v3: 'seen', th: 'เห็น' },
  { v1: 'shake', v2: 'shook', v3: 'shaken', th: 'เขย่า, สั่น' },
  { v1: 'show', v2: 'showed', v3: 'shown', th: 'แสดง, ให้ดู' },
  { v1: 'sing', v2: 'sang', v3: 'sung', th: 'ร้องเพลง' },
  { v1: 'sink', v2: 'sank', v3: 'sunk', th: 'จม' },
  { v1: 'speak', v2: 'spoke', v3: 'spoken', th: 'พูด' },
  { v1: 'steal', v2: 'stole', v3: 'stolen', th: 'ขโมย' },
  { v1: 'swim', v2: 'swam', v3: 'swum', th: 'ว่ายน้ำ' },
  { v1: 'take', v2: 'took', v3: 'taken', th: 'เอาไป, ใช้ (เวลา)' },
  { v1: 'tear', v2: 'tore', v3: 'torn', th: 'ฉีก' },
  { v1: 'throw', v2: 'threw', v3: 'thrown', th: 'ขว้าง, โยน' },
  { v1: 'wake', v2: 'woke', v3: 'woken', th: 'ตื่น, ปลุก' },
  { v1: 'wear', v2: 'wore', v3: 'worn', th: 'สวมใส่' },
  { v1: 'write', v2: 'wrote', v3: 'written', th: 'เขียน' },

  // A - B - A
  { v1: 'become', v2: 'became', v3: 'become', th: 'กลายเป็น' },
  { v1: 'come', v2: 'came', v3: 'come', th: 'มา' },
  { v1: 'overcome', v2: 'overcame', v3: 'overcome', th: 'เอาชนะ' },
  { v1: 'run', v2: 'ran', v3: 'run', th: 'วิ่ง' },
];

/** Pattern label, as in the Regular / Irregular verb map: "A-B-B" = V2 and V3 are the same. */
export type Pattern = 'A-A-A' | 'A-A-B' | 'A-B-A' | 'A-B-B' | 'A-B-C';

export const PATTERN_HINTS: Record<Pattern, string> = {
  'A-A-A': 'All three the same',
  'A-A-B': 'V1 = V2',
  'A-B-B': 'V2 = V3',
  'A-B-C': 'All different',
  'A-B-A': 'V1 = V3',
};

const first = (form: string) => form.split('/')[0].replace(/\(.*\)/, '').trim();

export function verbPattern(verb: Verb): Pattern {
  const [a, b, c] = [verb.v1, verb.v2, verb.v3].map(first);
  if (a === b) return b === c ? 'A-A-A' : 'A-A-B';
  if (b === c) return 'A-B-B';
  return a === c ? 'A-B-A' : 'A-B-C';
}
