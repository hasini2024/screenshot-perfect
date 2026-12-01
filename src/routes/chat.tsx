import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect, useCallback, type FormEvent } from "react";
import { ArrowLeft, RotateCcw, Mic, Send, AudioLines, Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { copy, services, nextReply, pageHead, type Stage, type Language } from "@/lib/jansathi";
import { usePreferences } from "@/components/jansathi/preferences";
import { useVoice, speakText } from "@/components/jansathi/use-voice";
import { BrandMark } from "@/components/jansathi/shell";
import { DemoNotice } from "@/components/jansathi/service-grid";
type Search = { service?: string; q?: string };
export const Route = createFileRoute("/chat")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    ...(typeof search["service"] === "string" ? { service: search["service"] } : {}),
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
  }),
  head: () =>
    pageHead(
      "Chat with JanSathi",
      "Speak or type in English, Hindi or Telugu for step-by-step demonstration guidance on government services.",
    ),
  component: Chat,
});
type Message = {
  role: "user" | "assistant";
  text: string;
  language: Language;
  simulated?: boolean;
};
function translated(m: Message, language: Language) {
  if (m.role === "user" || m.language === language) return m.text;
  return m.text
    .split("\n\n")
    .map((part) => {
      const key = (Object.keys(copy[m.language]) as (keyof typeof copy.en)[]).find(
        (k) => copy[m.language][k] === part,
      );
      const value = key ? copy[language][key] : part;
      return typeof value === "string" ? value : part;
    })
    .join("\n\n");
}
function Chat() {
  const { t, language } = usePreferences();
  const search = Route.useSearch();
  const initial = services.find((s) => s.id === search.service);
  const [messages, setMessages] = useState<Message[]>(() =>
    initial ? [{ role: "assistant", text: copy[language].state, language }] : [],
  );
  const [stage, setStage] = useState<Stage>(initial ? "state" : "service");
  const [input, setInput] = useState("");
  const [readAloud, setReadAloud] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);
  const handledQuery = useRef<string | undefined>(undefined);
  const submitText = useCallback(
    (text: string) => {
      if (!text.trim()) return;
      const result = nextReply(stage, text.trim(), language);
      setMessages((current) => [
        ...current,
        { role: "user", text: text.trim(), language },
        {
          role: "assistant",
          text: result.text,
          language,
          ...(result.simulated ? { simulated: true } : {}),
        },
      ]);
      setStage(result.stage);
      setInput("");
      if (readAloud && !speakText(result.text, language))
        setSpeechError(
          language === "en" ? "Reading aloud is not supported in this browser." : t.unsupported,
        );
    },
    [stage, language, readAloud, t.unsupported],
  );
  const voice = useVoice(language, submitText);
  useEffect(() => {
    if (search.q && handledQuery.current !== search.q) {
      handledQuery.current = search.q;
      submitText(search.q);
    }
  }, [search.q, submitText]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [messages]);
  useEffect(
    () => () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    },
    [],
  );
  useEffect(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeechError("");
  }, [language]);
  function submit(e: FormEvent) {
    e.preventDefault();
    submitText(input);
  }
  function reset() {
    setMessages([]);
    setStage("service");
    setInput("");
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  function read(text: string) {
    if (!speakText(text, language))
      setSpeechError(
        language === "en" ? "Reading aloud is not supported in this browser." : t.unsupported,
      );
  }
  return (
    <main className="chat-page">
      <div className="chat-container">
        <div className="chat-topline">
          <Button variant="ghost" asChild>
            <Link to="/services">
              <ArrowLeft />
              {t.back}
            </Link>
          </Button>
          <Button variant="ghost" onClick={reset}>
            <RotateCcw />
            {t.newChat}
          </Button>
        </div>
        <h1>{t.chatTitle}</h1>
        <section className="chat-window" aria-label={t.chat}>
          <header className="chat-window-header">
            <div className="chat-identity">
              <BrandMark />
              <div>
                <strong>JanSathi</strong>
                <span className="chat-status">
                  <span className="status-dot" />
                  {t.online}
                </span>
              </div>
            </div>
            <span className="demo-badge">{t.demo}</span>
          </header>
          <div className="chat-messages" role="log" aria-live="polite">
            <div className="chat-message">
              <span className="message-icon">
                <AudioLines />
              </span>
              <div>
                <div className="message-bubble">{t.greeting}</div>
                <Button
                  variant="ghost"
                  className="message-read"
                  title={t.speak}
                  aria-label={t.speak}
                  onClick={() => read(t.greeting)}
                >
                  <Volume2 />
                </Button>
              </div>
            </div>
            {messages.map((m, i) => (
              <div className={`chat-message ${m.role}`} key={i}>
                {m.role === "assistant" && (
                  <span className="message-icon">
                    <AudioLines />
                  </span>
                )}
                <div>
                  <div className="message-bubble">{translated(m, language)}</div>
                  {m.role === "assistant" && (
                    <Button
                      variant="ghost"
                      className="message-read"
                      title={t.speak}
                      aria-label={t.speak}
                      onClick={() => read(translated(m, language))}
                    >
                      <Volume2 />
                    </Button>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="chat-options">
            {(stage === "service" || stage === "complete") &&
              services.map((s) => (
                <Button variant="outline" key={s.id} onClick={() => submitText(s.title[language])}>
                  {s.title[language]}
                </Button>
              ))}
            {stage === "need" &&
              [t.status, t.apply, t.documents].map((option) => (
                <Button variant="outline" key={option} onClick={() => submitText(option)}>
                  {option}
                </Button>
              ))}
          </div>
          <div className="chat-composer">
            <form className="chat-form" onSubmit={submit}>
              <Input
                aria-label={t.message}
                placeholder={t.message}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                required
              />
              <Button
                type="button"
                variant="outline"
                onClick={voice.toggle}
                aria-pressed={voice.listening}
                aria-label={voice.listening ? t.listening : t.tap}
                title={t.tap}
              >
                <Mic />
              </Button>
              <Button type="submit" aria-label={t.send} title={t.send} disabled={!input.trim()}>
                <Send />
              </Button>
            </form>
            {voice.listening && (
              <p className="speech-feedback" role="status">
                {t.listening}
              </p>
            )}
            {(voice.error || speechError) && (
              <p className="voice-error" role="alert">
                {voice.error || speechError}
              </p>
            )}
            <div className="chat-voice-settings">
              <label>
                <input
                  type="checkbox"
                  checked={readAloud}
                  onChange={(e) => {
                    setReadAloud(e.target.checked);
                    if (!e.target.checked && "speechSynthesis" in window)
                      window.speechSynthesis.cancel();
                  }}
                />
                {t.speak}
              </label>
              <Button
                variant="ghost"
                onClick={() => {
                  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
                }}
              >
                <Square />
                {t.stop}
              </Button>
            </div>
          </div>
        </section>
        <DemoNotice />
      </div>
    </main>
  );
}
