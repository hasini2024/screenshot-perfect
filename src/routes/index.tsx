import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mic, ArrowRight, ShieldCheck, AudioLines, HeartHandshake, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { languages, pageHead } from "@/lib/jansathi";
import { usePreferences } from "@/components/jansathi/preferences";
import { useVoice } from "@/components/jansathi/use-voice";
import { ServiceGrid, DemoNotice } from "@/components/jansathi/service-grid";
import { Community } from "@/components/jansathi/community";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Your voice, your government services",
      "Voice-first guidance for pensions, PM-Kisan, ration cards and government documents in English, Hindi and Telugu.",
    ),
  component: Home,
});
function Home() {
  const { t, language, setLanguage } = usePreferences();
  const [question, setQuestion] = useState("");
  const navigate = useNavigate();
  const voice = useVoice(language, (text) => {
    setQuestion(text);
    void navigate({ to: "/chat", search: { q: text } });
  });
  function submit(e: FormEvent) {
    e.preventDefault();
    if (question.trim()) void navigate({ to: "/chat", search: { q: question.trim() } });
  }
  return (
    <main>
      <section className="voice-section">
        <div className="container">
          <span className="eyebrow">
            <Sparkles aria-hidden="true" />
            {t.welcome}
          </span>
          <h1>{t.title}</h1>
          <p className="intro">{t.intro}</p>
          <div className="mic-wrap">
            <Button
              variant="default"
              className={`voice-mic${voice.listening ? " is-listening" : ""}`}
              aria-label={voice.listening ? t.listening : t.tap}
              onClick={voice.toggle}
            >
              <Mic aria-hidden="true" />
            </Button>
          </div>
          <p className="mic-title">{voice.listening ? t.listening : t.tap}</p>
          <p className="mic-hint">{t.micHint}</p>
          {voice.error && (
            <p className="voice-error" role="alert">
              {voice.error}
            </p>
          )}
          <form className="question-form" onSubmit={submit}>
            <Input
              aria-label={t.type}
              placeholder={t.type}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
            />
            <Button type="submit">
              {t.ask}
              <ArrowRight />
            </Button>
          </form>
          <p className="language-prompt">{t.choose}</p>
          <div className="language-options">
            {languages.map((l) => (
              <Button
                variant="outline"
                aria-pressed={language === l.id}
                className={language === l.id ? "selected" : ""}
                key={l.id}
                onClick={() => setLanguage(l.id)}
              >
                {l.name}
              </Button>
            ))}
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <span className="trust-item">
          <ShieldCheck />
          {t.private}
        </span>
        <span className="trust-item">
          <AudioLines />
          {t.voice}
        </span>
        <span className="trust-item">
          <HeartHandshake />
          {t.inclusive}
        </span>
      </div>
      <section className="container services-section">
        <div className="section-heading">
          <div>
            <h2>{t.popular}</h2>
            <p className="section-sub">{t.popularSub}</p>
          </div>
          <Link to="/services">
            {t.all}
            <ArrowRight />
          </Link>
        </div>
        <ServiceGrid />
        <DemoNotice />
      </section>
      <Community />
    </main>
  );
}
