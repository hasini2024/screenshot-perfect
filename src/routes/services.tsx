import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/jansathi";
import { usePreferences } from "@/components/jansathi/preferences";
import { ServiceGrid, DemoNotice } from "@/components/jansathi/service-grid";
import { Community } from "@/components/jansathi/community";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Government services",
      "Explore guided pension assistance, PM-Kisan information, ration card services and government document guidance.",
    ),
  component: Services,
});
function Services() {
  const { t } = usePreferences();
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">JanSathi</span>
          <h1>{t.services}</h1>
          <p className="intro">{t.popularSub}</p>
        </div>
      </section>
      <section className="container page-body">
        <ServiceGrid />
        <DemoNotice />
      </section>
      <Community />
    </main>
  );
}
