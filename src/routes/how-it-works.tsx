import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/jansathi";
import { usePreferences } from "@/components/jansathi/preferences";
import { Community } from "@/components/jansathi/community";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How JanSathi works",
      "Choose your language, speak or type your question, and receive simple step-by-step government service guidance.",
    ),
  component: How,
});
function How() {
  const { t } = usePreferences();
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">{t.how}</span>
          <h1>{t.stepsTitle}</h1>
        </div>
      </section>
      <section className="container page-body">
        <div className="steps-grid">
          {t.steps.map((step, i) => (
            <article key={i}>
              <span className="step-number">0{i + 1}</span>
              <h3>{step}</h3>
              <p>{t.stepDetails[i]}</p>
            </article>
          ))}
        </div>
        <div className="center-cta">
          <Button asChild size="lg">
            <Link to="/chat">
              {t.chat}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <Community />
    </main>
  );
}
