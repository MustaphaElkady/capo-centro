'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Microphone in, voice out.
 *
 * Both sides use what the browser already has: the Web Speech API for listening
 * and speechSynthesis for talking. Nothing leaves the device and nothing is
 * billed, which is why the prototype can run on the live site with no key. Chrome
 * and Edge support both; Safari listens but speaks with fewer voices; Firefox
 * does neither, and the component falls back to typing.
 */

interface RecognitionAlternative {
  transcript: string;
}
interface RecognitionResult {
  isFinal: boolean;
  0: RecognitionAlternative;
}
interface RecognitionEvent {
  resultIndex: number;
  results: { length: number; [index: number]: RecognitionResult };
}
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}
type RecognitionCtor = new () => Recognition;

const SPEECH_LANG: Record<string, string> = {
  en: 'en-GB',
  de: 'de-DE',
  it: 'it-IT',
  pl: 'pl-PL',
};

export function useVoice(locale: string) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [interim, setInterim] = useState('');
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const scope = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
    setSupported(Boolean(scope.SpeechRecognition || scope.webkitSpeechRecognition));
  }, []);

  useEffect(() => {
    return () => {
      recognition.current?.abort();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    recognition.current?.stop();
    setListening(false);
    setInterim('');
  }, []);

  const start = useCallback(
    (onFinal: (text: string) => void, onError: (reason: string) => void) => {
      if (typeof window === 'undefined') return;
      const scope = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
      const Ctor = scope.SpeechRecognition ?? scope.webkitSpeechRecognition;
      if (!Ctor) {
        onError('unsupported');
        return;
      }
      recognition.current?.abort();
      const engine = new Ctor();
      engine.lang = SPEECH_LANG[locale] ?? 'en-GB';
      engine.continuous = false;
      engine.interimResults = true;
      engine.onresult = (event) => {
        let finalText = '';
        let partial = '';
        for (let index = event.resultIndex; index < event.results.length; index += 1) {
          const result = event.results[index];
          if (result.isFinal) finalText += result[0].transcript;
          else partial += result[0].transcript;
        }
        setInterim(partial);
        if (finalText.trim()) {
          setInterim('');
          onFinal(finalText.trim());
        }
      };
      engine.onerror = (event) => {
        setListening(false);
        setInterim('');
        onError(event.error);
      };
      engine.onend = () => {
        setListening(false);
        setInterim('');
      };
      recognition.current = engine;
      try {
        engine.start();
        setListening(true);
      } catch {
        setListening(false);
        onError('start_failed');
      }
    },
    [locale]
  );

  const speak = useCallback(
    (text: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      const synth = window.speechSynthesis;
      const utterance = new SpeechSynthesisUtterance(text);
      const lang = SPEECH_LANG[locale] ?? 'en-GB';
      utterance.lang = lang;
      const voice = synth.getVoices().find((candidate) => candidate.lang.toLowerCase().startsWith(lang.slice(0, 2)));
      if (voice) utterance.voice = voice;
      utterance.rate = 1;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      synth.speak(utterance);
    },
    [locale]
  );

  const silence = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  return { supported, listening, speaking, interim, start, stop, speak, silence };
}
