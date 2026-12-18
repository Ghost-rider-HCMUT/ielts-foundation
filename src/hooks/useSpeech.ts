import { useCallback, useEffect, useRef, useState } from 'react';
import type { ScriptLine } from '../types/curriculum';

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
        const matched = pool.find((v) => hints.some((h) => v.name.toLowerCase().includes(h)))
          || enVoices.find((v) => hints.some((h) => v.name.toLowerCase().includes(h)));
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

  const speak = useCallback(
    (text: string, rate = 0.95, preferUK = true) => {
      if (!supported) return;
      cancelTokenRef.current += 1;
      const token = cancelTokenRef.current;
      window.speechSynthesis.cancel();
      setIsPlayingScript(false);
      setActiveLineIndex(-1);

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = preferUK ? 'en-GB' : 'en-US';
      utter.rate = rate;
      const voice = pickVoice(preferUK);
      if (voice) utter.voice = voice;

      utter.onstart = () => {
        if (cancelTokenRef.current === token) setSpeakingText(text);
      };
      utter.onend = () => {
        if (cancelTokenRef.current === token) setSpeakingText(null);
      };
      utter.onerror = () => {
        if (cancelTokenRef.current === token) setSpeakingText(null);
      };

      window.speechSynthesis.speak(utter);
    },
    [supported, pickVoice],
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
        const utter = new SpeechSynthesisUtterance(line.text);
        utter.lang = 'en-GB';
        utter.rate = rate;
        const sIdx = speakerOrder.indexOf(line.speaker);
        const voice = pickVoice(true, line.voiceGender, sIdx >= 0 ? sIdx : 0);
        if (voice) utter.voice = voice;
        utter.pitch = sIdx % 2 === 0 ? 1.0 : 1.08;

        utter.onend = () => {
          if (cancelTokenRef.current === token) {
            setTimeout(() => speakAt(idx + 1), 220);
          }
        };
        utter.onerror = () => {
          if (cancelTokenRef.current === token) {
            setIsPlayingScript(false);
            setActiveLineIndex(-1);
          }
        };

        window.speechSynthesis.speak(utter);
      };

      speakAt(startIndex);
    },
    [supported, pickVoice],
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
