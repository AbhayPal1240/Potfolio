import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/site/Hero";
import {
  About,
  Contact,
  Education,
  Experience,
  Projects,
  Skills,
} from "@/components/site/Sections";
import { SiteHeader } from "@/components/site/SiteHeader";

const title = "Abhay Pal — Aspiring Data Analyst in Bhopal";
const description =
  "Abhay Pal is an aspiring data analyst with an accounting background, skilled in Advanced Excel, SQL, Power BI and Python. View projects, skills and contact details.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
