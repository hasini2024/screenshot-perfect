import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect, useCallback, type FormEvent } from "react";
import {
  ArrowLeft,
  RotateCcw,
  Mic,
  Send,
  AudioLines,
  Volume2,
  Square,
  ExternalLink,
  MapPin,
  LayoutGrid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { services, pageHead, type Language, type ServiceId } from "@/lib/jansathi";
import {
  indianStates,
  popularStateIds,
  getStateById,
} from "@/lib/jansathi/states";
import { serviceOptions } from "@/lib/jansathi/workflows";
import {
  processMessage,
  renderPayload,
  type AssistantPayload,
} from "@/lib/jansathi/engine";
import type { ConversationState } from "@/lib/jansathi/types";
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

type ChatMessage =
  | { role: "user"; text: string }
  | { role: "assistant"; payload: AssistantPayload };

const uiLabels: Record<
  Language,
  {
    selectState: string;
    changeState: string;
    switchService: string;
    moreTopics: string;
    officialLinks: string;
  }
> = {
  en: {
    selectState: "Select any Indian state or union territory…",
    changeState: "Change state",
    switchService: "Choose another service",
    moreTopics: "More topics in this service",
    officialLinks: "Official government portals for real verification",
  },
  hi: {
    selectState: "कोई भी भारतीय राज्य या केंद्र शासित प्रदेश चुनें…",
    changeState: "राज्य बदलें",
    switchService: "दूसरी सेवा चुनें",
    moreTopics: "इस सेवा के अन्य विकल्प",
    officialLinks: "वास्तविक सत्यापन के लिए आधिकारिक सरकारी पोर्टल",
  },
  te: {
    selectState: "ఏదైనా భారతీయ రాష్ట్రం లేదా కేంద్రపాలిత ప్రాంతం ఎంచుకోండి…",
    changeState: "రాష్ట్రం మార్చండి",
    switchService: "మరో సేవ ఎంచుకోండి",
    moreTopics: "ఈ సేవలోని ఇతర ఎంపికలు",
    officialLinks: "నిజమైన నిర్ధారణ కోసం అధికారిక ప్రభుత్వ పోర్టల్‌లు",
  },
};

function Chat() {
  const { t, language } = usePreferences();
  const ui = uiLabels[language];
  const search = Route.useSearch();
  const initial = services.find((s) => s.id === search.service);

  const [convState, setConvState] = useState<ConversationState>(() =>
    initial ? { stage: "state", service: initial.id } : { stage: "service" },
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    initial ? [{ role: "assistant", payload: { kind: "ask-state", service: initial.id } }] : [],
  );
  const [input, setInput] = useState("");
  const [readAloud, setReadAloud] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);
  const handledQuery = useRef<string | undefined>(undefined);

  const submitText = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const result = processMessage(convState, trimmed);
      const rendered = renderPayload(result.payload, language);
      setMessages((current) => [
        ...current,
        { role: "user", text: trimmed },
        { role: "assistant", payload: result.payload },
      ]);
      setConvState(result.state);
      setInput("");
      if (readAloud && !speakText(rendered.text, language)) {
        setSpeechError(
          language === "en" ? "Reading aloud is not supported in this browser." : t.unsupported,
        );
      }
    },
    [convState, language, readAloud, t.unsupported],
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
    setConvState({ stage: "service" });
    setInput("");
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function goToStatePicker() {
    if (!convState.service) return;
    const next: ConversationState = { stage: "state", service: convState.service };
    setConvState(next);
    setMessages((current) => [
      ...current,
      { role: "assistant", payload: { kind: "ask-state", service: convState.service as ServiceId } },
    ]);
  }

  function goToServiceOptions() {
    if (!convState.service || !convState.stateId) return;
    const next: ConversationState = {
      stage: "need",
      service: convState.service,
      stateId: convState.stateId,
    };
    setConvState(next);
    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        payload: {
          kind: "ask-need",
          service: convState.service as ServiceId,
          stateId: convState.stateId as string,
        },
      },
    ]);
  }

  function goToServiceList() {
    setConvState({ stage: "service" });
    setMessages((current) => [
      ...current,
      { role: "assistant", payload: { kind: "clarify-service" } },
    ]);
  }

  function read(text: string) {
    if (!speakText(text, language)) {
      setSpeechError(
        language === "en" ? "Reading aloud is not supported in this browser." : t.unsupported,
      );
    }
  }

  const activeServiceObj = services.find((s) => s.id === convState.service);
  const activeStateObj = getStateById(convState.stateId);
  const activeOptions = convState.service ? serviceOptions[convState.service] : [];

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
          {(activeServiceObj || activeStateObj) && (
            <div className="chat-context-bar">
              <div className="chat-context-tags">
                {activeServiceObj && (
                  <span className="context-pill">{activeServiceObj.title[language]}</span>
                )}
                {activeStateObj && (
                  <span className="context-pill">
                    <MapPin aria-hidden="true" />
                    {activeStateObj.name[language]}
                  </span>
                )}
              </div>
              <div className="chat-context-actions">
                {activeServiceObj && activeStateObj && (
                  <Button variant="ghost" size="sm" onClick={goToStatePicker}>
                    {ui.changeState}
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={goToServiceList}>
                  <LayoutGrid aria-hidden="true" />
                  {ui.switchService}
                </Button>
              </div>
            </div>
          )}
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
            {messages.map((m, i) => {
              if (m.role === "user") {
                return (
                  <div className="chat-message user" key={i}>
                    <div>
                      <div className="message-bubble">{m.text}</div>
                    </div>
                  </div>
                );
              }
              const rendered = renderPayload(m.payload, language);
              return (
                <div className="chat-message assistant" key={i}>
                  <span className="message-icon">
                    <AudioLines />
                  </span>
                  <div className="message-body">
                    <div className="message-bubble">
                      <div>{rendered.text}</div>
                      {rendered.demo && (
                        <div className="demo-data-card">
                          <div className="demo-data-header">
                            <span className="demo-data-badge">{rendered.demo.badge}</span>
                            <strong>{rendered.demo.title}</strong>
                          </div>
                          <dl className="demo-data-rows">
                            {rendered.demo.rows.map((row) => (
                              <div className="demo-data-row" key={row.label}>
                                <dt>{row.label}</dt>
                                <dd>{row.value}</dd>
                              </div>
                            ))}
                          </dl>
                          <p className="demo-data-note">{rendered.demo.note}</p>
                        </div>
                      )}
                      {rendered.links && rendered.links.length > 0 && (
                        <div className="official-links">
                          <span className="official-links-label">{ui.officialLinks}</span>
                          <div className="official-links-list">
                            {rendered.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="official-link"
                              >
                                {link.label}
                                <ExternalLink aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      className="message-read"
                      title={t.speak}
                      aria-label={t.speak}
                      onClick={() => read(rendered.text)}
                    >
                      <Volume2 />
                    </Button>
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>
          <div className="chat-options">
            {convState.stage === "service" &&
              services.map((s) => (
                <Button variant="outline" key={s.id} onClick={() => submitText(s.title[language])}>
                  {s.title[language]}
                </Button>
              ))}
            {convState.stage === "state" && (
              <div className="state-picker">
                <select
                  aria-label={ui.selectState}
                  className="state-select"
                  value=""
                  onChange={(e) => {
                    const st = getStateById(e.target.value);
                    if (st) submitText(st.name[language]);
                  }}
                >
                  <option value="">{ui.selectState}</option>
                  {indianStates.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name[language]}
                    </option>
                  ))}
                </select>
                <div className="state-quick-list">
                  {popularStateIds.map((id) => {
                    const st = getStateById(id);
                    if (!st) return null;
                    return (
                      <Button
                        variant="outline"
                        key={st.id}
                        onClick={() => submitText(st.name[language])}
                      >
                        {st.name[language]}
                      </Button>
                    );
                  })}
                </div>
              </div>
            )}
            {convState.stage === "need" &&
              activeOptions.map((option) => (
                <Button
                  variant="outline"
                  key={option.id}
                  onClick={() => submitText(option.label[language])}
                >
                  {option.label[language]}
                </Button>
              ))}
            {convState.stage === "answered" && (
              <>
                <Button variant="outline" onClick={goToServiceOptions}>
                  {ui.moreTopics}
                </Button>
                <Button variant="outline" onClick={goToStatePicker}>
                  {ui.changeState}
                </Button>
                <Button variant="outline" onClick={goToServiceList}>
                  {ui.switchService}
                </Button>
              </>
            )}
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
