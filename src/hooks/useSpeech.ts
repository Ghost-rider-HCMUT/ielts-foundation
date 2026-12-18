import { useCallback, useEffect, useRef, useState } from 'react';
import type { ScriptLine } from '../types/curriculum';

/**
 * Splits long text into natural ~150-char chunks so Chrome's Web Speech API
 * never hits its ~15-second utterance cutoff bug on long passages or dialogues.
 */
function splitSpeechChunks(text: string, maxLen = 160): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.match(/[^.!?]+[.!?]*/g) || [cleaned];
  const chunks: string[] = [];

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;
    if (sentence.length <= maxLen) {
      chunks.push(sentence);
      continue;
    }
    // Split very long sentence by commas/semicolons
    const clauses = sentence.split(/(?<=[,;:])\s+/);
    let buf = '';
    for (const clause of clauses) {
      if ((buf + ' ' + clause).trim().length <= maxLen) {
        buf = (buf + ' ' + clause).trim();
      } else {
        if (buf) chunks.push(buf);
        buf = clause;
      }
    }
    if (buf) chunks.push(buf);
  }

  return chunks;
}

export function useSpeech() {
  const [supported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isPlayingScript, setIsPlayingScript] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState<number>(-1);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const cancelTokenRef = useRef(0);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const pickVoice = useCallback(
    (preferUK = true, gender?: 'male' | 'female', speakerIndex = 0): SpeechSynthesisVoice | null => {
      const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
      if (enVoices.length === 0) return null;

      const ukVoices = enVoices.filter((v) => v.lang.toLowerCase().includes('gb'));
      const pool = preferUK && ukVoices.length > 0 ? ukVoices : enVoices;

      if (gender) {
        const femaleHints = ['female', 'libby', 'sonia', 'hazel', 'susan', 'zira', 'samantha', 'karen', 'victoria', 'kate'];
        const maleHints = ['male', 'ryan', 'george', 'david', 'mark', 'daniel', 'alex', 'james', 'arthur'];
        const hints = gender === 'female' ? femaleHints : maleHints;
        const matched =
          pool.find((v) => hints.some((h) => v.name.toLowerCase().includes(h))) ||
          enVoices.find((v) => hints.some((h) => v.name.toLowerCase().includes(h)));
        if (matched) return matched;
      }

      return pool[speakerIndex % pool.length] || enVoices[0];
    },
    [voices],
  );

  const stop = useCallback(() => {
    cancelTokenRef.current += 1;
    if (supported) window.speechSynthesis.cancel();
    setIsPlayingScript(false);
    setActiveLineIndex(-1);
    setSpeakingText(null);
  }, [supported]);

  const speakChunks = useCallback(
    (
      chunks: string[],
      token: number,
      opts: { rate: number; lang: string; voice: SpeechSynthesisVoice | null; pitch?: number },
      onDone: () => void,
    ) => {
      const next = (cIdx: number) => {
        if (cancelTokenRef.current !== token) return;
        if (cIdx >= chunks.length) {
          onDone();
          return;
        }
        const utter = new SpeechSynthesisUtterance(chunks[cIdx]);
        utter.lang = opts.lang;
        utter.rate = opts.rate;
        if (opts.pitch) utter.pitch = opts.pitch;
        if (opts.voice) utter.voice = opts.voice;

        utter.onend = () => {
          if (cancelTokenRef.current === token) next(cIdx + 1);
        };
        utter.onerror = () => {
          if (cancelTokenRef.current === token) {
            setIsPlayingScript(false);
            setActiveLineIndex(-1);
            setSpeakingText(null);
          }
        };
        window.speechSynthesis.speak(utter);
      };
      next(0);
    },
    [],
  );

  const speak = useCallback(
    (text: string, rate = 0.95, preferUK = true) => {
      if (!supported) return;
      cancelTokenRef.current += 1;
      const token = cancelTokenRef.current;
      window.speechSynthesis.cancel();
      setIsPlayingScript(false);
      setActiveLineIndex(-1);

      const chunks = splitSpeechChunks(text);
      if (chunks.length === 0) return;

      setSpeakingText(text);
      const voice = pickVoice(preferUK);
      speakChunks(
        chunks,
        token,
        { rate, lang: preferUK ? 'en-GB' : 'en-US', voice },
        () => {
          if (cancelTokenRef.current === token) setSpeakingText(null);
        },
      );
    },
    [supported, pickVoice, speakChunks],
  );

  const playScript = useCallback(
    (lines: ScriptLine[], startIndex = 0, rate = 0.95) => {
      if (!supported || lines.length === 0) return;
      cancelTokenRef.current += 1;
      const token = cancelTokenRef.current;
      window.speechSynthesis.cancel();
      setSpeakingText(null);
      setIsPlayingScript(true);

      const speakerOrder = Array.from(new Set(lines.map((l) => l.speaker)));

      const speakAt = (idx: number) => {
        if (cancelTokenRef.current !== token) return;
        if (idx >= lines.length) {
          setIsPlayingScript(false);
          setActiveLineIndex(-1);
          return;
        }

        const line = lines[idx];
        setActiveLineIndex(idx);
        const sIdx = speakerOrder.indexOf(line.speaker);
        const voice = pickVoice(true, line.voiceGender, sIdx >= 0 ? sIdx : 0);
        const chunks = splitSpeechChunks(line.text);

        speakChunks(
          chunks,
          token,
          {
            rate,
            lang: 'en-GB',
            voice,
            pitch: sIdx % 2 === 0 ? 1.0 : 1.07,
          },
          () => {
            if (cancelTokenRef.current === token) {
              setTimeout(() => speakAt(idx + 1), 220);
            }
          },
        );
      };

      speakAt(startIndex);
    },
    [supported, pickVoice, speakChunks],
  );

  return {
    supported,
    speak,
    playScript,
    stop,
    isPlayingScript,
    activeLineIndex,
    speakingText,
  };
}
