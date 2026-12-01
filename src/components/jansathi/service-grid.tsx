import { Link } from "@tanstack/react-router";
import { HandCoins, Sprout, ShoppingBasket, Files, ArrowRight, Info } from "lucide-react";
import { services } from "@/lib/jansathi";
import { Button } from "@/components/ui/button";
import { usePreferences } from "./preferences";
const icons = { pension: HandCoins, kisan: Sprout, ration: ShoppingBasket, documents: Files };
export function ServiceGrid() {
  const { language, t } = usePreferences();
  return (
    <div className="service-grid">
      {services.map((s) => {
        const Icon = icons[s.id];
        return (
          <article className={`service-card ${s.tone}`} key={s.id}>
            <div className="service-icon">
              <Icon aria-hidden="true" />
            </div>
            <h3>{s.title[language]}</h3>
            <p className="service-description">{s.description[language]}</p>
            <Button variant="link" asChild className="h-auto justify-between p-0">
              <Link to="/chat" search={{ service: s.id }}>
                {t.start}
                <ArrowRight />
              </Link>
            </Button>
          </article>
        );
      })}
    </div>
  );
}
export function DemoNotice() {
  const { t } = usePreferences();
  return (
    <div className="demo-notice">
      <Info aria-hidden="true" />
      <span>
        <strong>{t.demo}.</strong> {t.demoNote}
      </span>
    </div>
  );
}
