import { describe, expect, it } from 'vitest';
import { ALL_UNITS } from './index';
import { UNIT_SUMMARIES } from './unitSummaries';
import type { ExerciseSet } from '../types/curriculum';

describe('Mindset for IELTS Foundation — 10-Unit Curriculum Integrity Gate', () => {
  it('contains exactly 10 ordered units matching UNIT_SUMMARIES metadata', () => {
    expect(ALL_UNITS).toHaveLength(10);
    expect(UNIT_SUMMARIES).toHaveLength(10);

    ALL_UNITS.forEach((unit, idx) => {
      const summary = UNIT_SUMMARIES[idx];
      expect(unit.number).toBe(idx + 1);
      expect(summary.id).toBe(unit.id);
      expect(summary.title).toBe(unit.title);
      expect(summary.bookPages).toBe(unit.bookPages);
      expect(summary.vocabCount).toBe(unit.leadIn.vocab.length);
      expect(summary.grammarCount).toBe(unit.grammar.points.length);
      expect(summary.readingCount).toBe(unit.reading.passages.length);
      expect(summary.listeningCount).toBe(unit.listening.sections.length);
    });
  });

  it('has globally unique IDs and valid answers across every exercise, vocab, passage, and script', () => {
    const seenIds = new Set<string>();
    const assertUnique = (id: string, ctx: string) => {
      expect(id, `Missing id at ${ctx}`).toBeTruthy();
      expect(seenIds.has(id), `Duplicate id "${id}" at ${ctx}`).toBe(false);
      seenIds.add(id);
    };

    const verifyExerciseSets = (sets: ExerciseSet[], ctx: string) => {
      for (const set of sets) {
        assertUnique(set.id, `${ctx} exerciseSet`);
        expect(set.items.length, `Empty exerciseSet ${set.id}`).toBeGreaterThan(0);
        for (const item of set.items) {
          assertUnique(item.id, `${set.id} item`);
          expect(item.explanationVi.trim().length, `Missing explanationVi in ${item.id}`).toBeGreaterThan(0);

          if (item.type === 'mcq') {
            expect(item.options.length, `MCQ options too few in ${item.id}`).toBeGreaterThanOrEqual(2);
            expect(item.answer, `Invalid MCQ index in ${item.id}`).toBeGreaterThanOrEqual(0);
            expect(item.answer, `Invalid MCQ index in ${item.id}`).toBeLessThan(item.options.length);
          } else if (item.type === 'fill') {
            expect(item.acceptedAnswers.length, `Empty acceptedAnswers in ${item.id}`).toBeGreaterThan(0);
            for (const ans of item.acceptedAnswers) {
              expect(ans.trim().length, `Blank acceptedAnswer in ${item.id}`).toBeGreaterThan(0);
            }
          } else if (item.type === 'tfng') {
            expect(item.options, `TFNG answer not in options in ${item.id}`).toContain(item.answer);
          } else if (item.type === 'match') {
            expect(item.pairs.length, `Match pairs too few in ${item.id}`).toBeGreaterThanOrEqual(2);
          } else if (item.type === 'reorder') {
            expect(item.words.length, `Empty reorder words in ${item.id}`).toBeGreaterThan(1);
            expect(item.correctSentence.trim().length, `Empty correctSentence in ${item.id}`).toBeGreaterThan(0);
          }
        }
      }
    };

    for (const unit of ALL_UNITS) {
      assertUnique(unit.id, `unit ${unit.number}`);
      expect(unit.leadIn.vocab.length).toBeGreaterThanOrEqual(20);
      for (const v of unit.leadIn.vocab) {
        assertUnique(v.id, `${unit.id} vocab`);
        expect(v.word.trim().length).toBeGreaterThan(0);
        expect(v.meaningEn.trim().length).toBeGreaterThan(0);
        expect(v.meaningVi.trim().length).toBeGreaterThan(0);
      }
      verifyExerciseSets(unit.leadIn.exercises, `${unit.id}.leadIn`);

      expect(unit.grammar.points.length).toBeGreaterThan(0);
      for (const g of unit.grammar.points) assertUnique(g.id, `${unit.id} grammar`);
      verifyExerciseSets(unit.grammar.exercises, `${unit.id}.grammar`);

      expect(unit.reading.passages.length).toBeGreaterThan(0);
      for (const p of unit.reading.passages) {
        assertUnique(p.id, `${unit.id} reading`);
        expect(p.paragraphs.length).toBeGreaterThan(0);
        verifyExerciseSets(p.exercises, `${unit.id}.reading.${p.id}`);
      }

      expect(unit.listening.sections.length).toBeGreaterThan(0);
      for (const l of unit.listening.sections) {
        assertUnique(l.id, `${unit.id} listening`);
        expect(l.script.length).toBeGreaterThan(0);
        verifyExerciseSets(l.exercises, `${unit.id}.listening.${l.id}`);
      }

      expect(unit.speaking.tasks.length).toBeGreaterThan(0);
      for (const s of unit.speaking.tasks) assertUnique(s.id, `${unit.id} speaking`);

      expect(unit.writing.tasks.length).toBeGreaterThan(0);
      for (const w of unit.writing.tasks) assertUnique(w.id, `${unit.id} writing`);

      verifyExerciseSets(unit.reviewQuiz.exercises, `${unit.id}.review`);
    }
  });
});
