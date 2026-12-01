import { Link } from "@tanstack/react-router";
import { HeartHandshake, ArrowRight } from "lucide-react";
import photo from "@/assets/community.asset.json";
import { usePreferences } from "./preferences";
export function Community() {
  const { t } = usePreferences();
  return (
    <section className="community-band">
      <div className="container community-inner">
        <div className="community-content">
          <span className="eyebrow">
            <HeartHandshake />
            {t.inclusive}
          </span>
          <h2>{t.human}</h2>
          <p>{t.humanSub}</p>
          <Link to="/how-it-works">
            {t.how}
            <ArrowRight />
          </Link>
        </div>
        <img
          className="community-photo"
          src={photo.url}
          alt="A young woman helping an elderly Indian couple use a smartphone"
        />
      </div>
    </section>
  );
}
