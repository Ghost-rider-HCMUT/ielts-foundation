export type LessonTab =
  | 'overview'
  | 'vocab'
  | 'grammar'
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'writing'
  | 'review';

export type AccentColor =
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'sky'
  | 'rose'
  | 'violet'
  | 'teal'
  | 'orange'
  | 'cyan'
  | 'fuchsia';

export interface VocabItem {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningEn: string;
  meaningVi: string;
  example: string;
  exampleVi: string;
  collocation?: string;
  category: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  titleVi: string;
  summaryVi: string;
  formula?: string[];
  usage: {
    rule: string;
    ruleVi: string;
    example: string;
    exampleVi: string;
  }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  commonMistakes?: {
    wrong: string;
    right: string;
    whyVi: string;
  }[];
  proTipVi?: string;
}

export type ExerciseItem =
  | {
      id: string;
      type: 'mcq';
      prompt: string;
      promptVi?: string;
      options: string[];
      answer: number;
      explanationVi: string;
    }
  | {
      id: string;
      type: 'fill';
      prompt: string;
      promptVi?: string;
      acceptedAnswers: string[];
      hint?: string;
      explanationVi: string;
    }
  | {
      id: string;
      type: 'match';
      prompt: string;
      promptVi?: string;
      pairs: { left: string; right: string }[];
      explanationVi: string;
    }
  | {
      id: string;
      type: 'tfng';
      prompt: string;
      options: ('True' | 'False' | 'Not Given')[];
      answer: 'True' | 'False' | 'Not Given';
      explanationVi: string;
    }
  | {
      id: string;
      type: 'reorder';
      prompt: string;
      words: string[];
      correctSentence: string;
      explanationVi: string;
    };

export interface ExerciseSet {
  id: string;
  title: string;
  titleVi: string;
  instruction: string;
  instructionVi?: string;
  bookRef?: string;
  wordBank?: string[];
  items: ExerciseItem[];
}

export interface ExamTip {
  title: string;
  contentEn: string;
  contentVi: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  subtitle?: string;
  bookRef?: string;
  strategyTip?: ExamTip;
  paragraphs: {
    label?: string;
    text: string;
    keyVocab?: { word: string; meaningVi: string }[];
  }[];
  exercises: ExerciseSet[];
}

export interface ScriptLine {
  speaker: string;
  text: string;
  voiceGender?: 'female' | 'male';
}

export interface ListeningSection {
  id: string;
  title: string;
  titleVi: string;
  bookRef?: string;
  contextVi: string;
  strategyTip?: ExamTip;
  script: ScriptLine[];
  exercises: ExerciseSet[];
}

export interface SpeakingTask {
  id: string;
  title: string;
  titleVi: string;
  bookRef?: string;
  taskPrompt: string;
  bulletPoints: string[];
  prepSeconds?: number;
  speakSeconds?: number;
  strategyTip?: ExamTip;
  usefulLanguage: {
    category: string;
    phrases: { en: string; vi: string }[];
  }[];
  modelAnswer: {
    speaker?: string;
    text: string;
    translationVi: string;
    highlightNotesVi: string[];
  };
  followUpQuestions?: string[];
}

export interface WritingTask {
  id: string;
  title: string;
  titleVi: string;
  bookRef?: string;
  taskType: string;
  prompt: string;
  requirements: string[];
  minWords: number;
  maxWords: number;
  strategyTip?: ExamTip;
  outline: {
    step: string;
    guidanceVi: string;
    samplePhrase: string;
  }[];
  usefulExpressions: { en: string; vi: string }[];
  modelAnswer: {
    text: string;
    wordCount: number;
    annotationsVi: string[];
  };
  selfCheckChecklist: string[];
}

export interface UnitData {
  id: string;
  number: number;
  title: string;
  titleVi: string;
  bookPages: string;
  pdfPages: string;
  cefrLevel: string;
  estimatedMinutes: number;
  accentColor: AccentColor;
  overviewVi: string;
  learningObjectives: string[];
  leadIn: {
    warmUpQuestionEn: string;
    warmUpQuestionVi: string;
    discussionPoints: string[];
    vocab: VocabItem[];
    exercises: ExerciseSet[];
  };
  grammar: {
    points: GrammarPoint[];
    exercises: ExerciseSet[];
  };
  reading: {
    passages: ReadingPassage[];
  };
  listening: {
    sections: ListeningSection[];
  };
  speaking: {
    tasks: SpeakingTask[];
  };
  writing: {
    tasks: WritingTask[];
  };
  reviewQuiz: {
    title: string;
    descriptionVi: string;
    exercises: ExerciseSet[];
  };
}

export type VocabMastery = 'new' | 'learning' | 'mastered';

export interface ExerciseDraft {
  mcq: Record<string, number>;
  fill: Record<string, string>;
  tfng: Record<string, string>;
  match: Record<string, Record<number, string>>;
  reorder: Record<string, number[]>;
  checked: boolean;
}

export interface UserProgress {
  completedLessons: Record<string, boolean>;
  exerciseScores: Record<string, { score: number; total: number; updatedAt: string }>;
  exerciseDrafts?: Record<string, ExerciseDraft>;
  vocabMastery: Record<string, VocabMastery>;
  bookmarks: string[];
  notes: Record<string, string>;
  writingDrafts: Record<string, string>;
  xp: number;
  streakDays: number;
  lastStudyDate: string;
  lastVisited: { unitId: string; tab: LessonTab };
  theme: 'light' | 'dark';
  fontScale?: number;
  showVi?: boolean;
}
