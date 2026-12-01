import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/jansathi";
import photo from "@/assets/community.asset.json";
import { usePreferences } from "@/components/jansathi/preferences";
export const Route = createFileRoute("/about")({
  head: () => {
    const head = pageHead(
      "About JanSathi",
      "An independent, accessible government services demonstration for elderly people and rural communities.",
    );
    return {
      meta: [
        ...head.meta,
        { property: "og:image", content: photo.url },
        { name: "twitter:image", content: photo.url },
      ],
    };
  },
  component: About,
});
function About() {
  const { t } = usePreferences();
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">{t.about}</span>
          <h1>{t.aboutTitle}</h1>
        </div>
      </section>
      <section className="container page-body">
        <div className="about-layout">
          <div>
            <div className="prose-block">
              <h2>JanSathi</h2>
              <p>{t.aboutText}</p>
            </div>
            <div className="prose-block">
              <h2>{t.independence}</h2>
              <p>{t.independenceText}</p>
            </div>
          </div>
          <img
            src={photo.url}
            alt="An elderly Indian couple receiving friendly help with a smartphone"
          />
        </div>
        <div className="information-band prose-block">
          <h2>{t.privacyTitle}</h2>
          <p>{t.privacyText}</p>
        </div>
      </section>
    </main>
  );
}
