const CONTRACTION_MAP: [RegExp, string][] = [
  [/\bcan't\b/g, 'cannot'],
  [/\bcan not\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bmustn't\b/g, 'must not'],
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bit's\b/g, 'it is'],
  [/\bthat's\b/g, 'that is'],
  [/\bthere's\b/g, 'there is'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'll\b/g, 'i will'],
  [/\byou'll\b/g, 'you will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bit'll\b/g, 'it will'],
  [/\bwe'll\b/g, 'we will'],
  [/\bthey'll\b/g, 'they will'],
];

/**
 * Normalizes student input & accepted answers for fair IELTS Foundation grading:
 * - Case-insensitive
 * - Unifies curly apostrophes & expands standard English contractions
 * - Normalizes times like "07:30 am" / "7:30am" -> "7:30am" and "8 am" -> "8am"
 * - Normalizes currency spacing "£ 10" -> "£10"
 * - Strips trailing/non-essential punctuation and extra whitespace
 */
export function normalizeAnswer(raw: string): string {
  let s = raw
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

  // Expand contractions before stripping apostrophes
  for (const [pattern, expanded] of CONTRACTION_MAP) {
    s = s.replace(pattern, expanded);
  }

  // Normalize time expressions: "07:30 a.m." / "7:30 am" -> "7:30am", "08 am" -> "8am"
  s = s.replace(/\ba\.m\.?\b/g, 'am').replace(/\bp\.m\.?\b/g, 'pm');
  s = s.replace(/\b0(\d)(:\d{2})?\s*(am|pm)\b/g, '$1$2$3');
  s = s.replace(/\b(\d{1,2}(?::\d{2})?)\s+(am|pm)\b/g, '$1$2');

  // Normalize currency spacing: "£ 15" -> "£15", "$ 20" -> "$20"
  s = s.replace(/([£$€])\s+(\d)/g, '$1$2');

  // Remove punctuation (keep colons inside times like 7:30 and currency/percent symbols)
  s = s
    .replace(/(?<!\d):(?!\d)|[.,!?;'"()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return s;
}

export function isFillAnswerCorrect(userInput: string, acceptedAnswers: string[]): boolean {
  const normUser = normalizeAnswer(userInput);
  if (!normUser) return false;
  return acceptedAnswers.some((ans) => normalizeAnswer(ans) === normUser);
}

export function isSentenceMatch(builtSentence: string, targetSentence: string): boolean {
  return normalizeAnswer(builtSentence) === normalizeAnswer(targetSentence);
}
