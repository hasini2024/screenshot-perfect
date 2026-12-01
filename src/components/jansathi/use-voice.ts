import { useState, useRef, useEffect } from "react";
import { copy, languages, type Language } from "@/lib/jansathi";
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult:
    | ((e: { results: { [index: number]: { [index: number]: { transcript: string } } } }) => void)
    | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
export function useVoice(language: Language, onTranscript: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const recognition = useRef<Recognition | null>(null);
  const callback = useRef(onTranscript);
  callback.current = onTranscript;
  useEffect(
    () => () => {
      recognition.current?.abort();
    },
    [],
  );
  useEffect(() => {
    recognition.current?.abort();
    setListening(false);
    setError("");
  }, [language]);
  function toggle() {
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const api = window as unknown as {
      SpeechRecognition?: new () => Recognition;
      webkitSpeechRecognition?: new () => Recognition;
    };
    const Constructor = api.SpeechRecognition ?? api.webkitSpeechRecognition;
    if (!Constructor) {
      setError(copy[language].unsupported);
      return;
    }
    const r = new Constructor();
    recognition.current = r;
    r.lang = languages.find((l) => l.id === language)?.locale ?? "en-IN";
    r.continuous = false;
    r.interimResults = false;
    r.onresult = (e) => {
      const text = e.results[0]?.[0]?.transcript;
      if (text) callback.current(text);
    };
    r.onerror = (e) => {
      setError(e.error === "no-speech" ? copy[language].noSpeech : copy[language].denied);
      setListening(false);
    };
    r.onend = () => setListening(false);
    try {
      setError("");
      r.start();
      setListening(true);
    } catch {
      setError(copy[language].denied);
    }
  }
  return { listening, error, toggle };
}
export function speakText(text: string, language: Language) {
  if (!("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languages.find((l) => l.id === language)?.locale ?? "en-IN";
  utterance.rate = 0.85;
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith(language));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
  return true;
}
