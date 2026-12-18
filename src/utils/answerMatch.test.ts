import { describe, expect, it } from 'vitest';
import { isFillAnswerCorrect, isSentenceMatch, normalizeAnswer } from './answerMatch';

describe('answerMatch — IELTS Foundation grading normalizer', () => {
  it('matches case-insensitively and ignores extra whitespace and punctuation', () => {
    expect(isFillAnswerCorrect('  Gets Up! ', ['gets up'])).toBe(true);
    expect(isFillAnswerCorrect('THURSDAY.', ['Thursday'])).toBe(true);
    expect(isFillAnswerCorrect('', ['anything'])).toBe(false);
  });

  it('equates standard English contractions with expanded forms', () => {
    expect(isFillAnswerCorrect("don't", ['do not'])).toBe(true);
    expect(isFillAnswerCorrect('does not', ["doesn't"])).toBe(true);
    expect(isFillAnswerCorrect("can't", ['cannot'])).toBe(true);
    expect(isFillAnswerCorrect('can not', ["can't"])).toBe(true);
    expect(isFillAnswerCorrect("won't", ['will not'])).toBe(true);
    expect(isFillAnswerCorrect("I'm", ['I am'])).toBe(true);
    expect(isFillAnswerCorrect('isn’t', ['is not'])).toBe(true);
    expect(isFillAnswerCorrect("shouldn't have to", ['should not have to'])).toBe(true);
  });

  it('normalizes time and currency formats cleanly', () => {
    expect(isFillAnswerCorrect('07:30 a.m.', ['7:30am'])).toBe(true);
    expect(isFillAnswerCorrect('7:30 am', ['7:30am'])).toBe(true);
    expect(isFillAnswerCorrect('8 pm', ['8pm'])).toBe(true);
    expect(isFillAnswerCorrect('£ 15', ['£15'])).toBe(true);
    expect(normalizeAnswer('08:00 P.M.')).toBe('8:00pm');
  });

  it('compares reordered sentences fairly regardless of contractions or final period', () => {
    expect(
      isSentenceMatch("He doesn't watch TV in the evening", 'He does not watch TV in the evening.'),
    ).toBe(true);
    expect(isSentenceMatch('She goes to school early', 'She goes to work early')).toBe(false);
  });
});
