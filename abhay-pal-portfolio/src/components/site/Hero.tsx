import { ArrowDown, ArrowUpRight, Download, Mail, MapPin } from "lucide-react";

import photo from "@/assets/abhay-pal.png.asset.json";
import resumeFile from "@/assets/abhay-pal-resume.pdf.asset.json";
import { profile } from "@/data/resume";

const ledger = [
  { label: "Now", value: "Data Analytics training", meta: "Cybrom Technology" },
  { label: "Before", value: "Junior Accountant", meta: "Shiv Electronics · 2023–26" },
  { label: "Studying", value: "MBA", meta: "Barkatullah University · 2027" },
] as const;

export function Hero() {
  return (
    <section id="top" className="ledger-lines relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center lg:gap-16 lg:py-28">
        <div className="min-w-0">
          <p className="eyebrow animate-rise flex flex-wrap items-center gap-x-3 gap-y-1 text-primary">
            <span className="inline-block h-px w-8 bg-primary" aria-hidden="true" />
            {profile.role}
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden="true" />
              Bhopal, India
            </span>
          </p>

          <h1
            className="animate-rise mt-6 font-display text-6xl leading-[0.95] font-semibold tracking-tight sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "80ms" }}
          >
            {profile.name}
          </h1>

          <p
            className="animate-rise mt-6 max-w-xl font-display text-2xl leading-snug text-foreground/85 italic sm:text-3xl"
            style={{ animationDelay: "160ms" }}
          >
            From balancing the books to finding the{" "}
            <span className="bg-highlight/50 px-1 not-italic">story in the numbers</span>.
          </p>

          <p
            className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            An accountant turned aspiring data analyst, working with Advanced Excel, SQL, Power BI
            and Python to clean, analyze and visualize business data.
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-primary"
            >
              <Mail className="size-4" aria-hidden="true" />
              Get in touch
            </a>
            <a
              href={resumeFile.url}
              download="Abhay_Pal_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-sm border border-foreground/25 bg-card px-6 py-3.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              <Download className="size-4" aria-hidden="true" />
              Download resume
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2 py-3.5 text-sm font-medium underline decoration-highlight decoration-2 underline-offset-4 transition-colors hover:text-primary"
            >
              LinkedIn
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="animate-rise mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end"
          style={{ animationDelay: "200ms" }}
        >
          <div className="rounded-md border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="eyebrow text-muted-foreground">Profile</span>
              <span className="eyebrow inline-flex items-center gap-2 text-primary">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                Open to opportunities
              </span>
            </div>
            <div className="mx-auto mt-6 size-44 overflow-hidden rounded-full bg-primary-foreground ring-1 ring-border sm:size-52">
              <img
                src={photo.url}
                alt="Portrait of Abhay Pal"
                width={600}
                height={600}
                fetchPriority="high"
                className="size-full scale-[1.08] object-cover"
              />
            </div>
            <dl className="mt-6">
              {ledger.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 border-t border-dashed border-border py-3"
                >
                  <dt className="eyebrow pt-0.5 text-muted-foreground">{row.label}</dt>
                  <dd className="min-w-0">
                    <span className="block font-medium">{row.value}</span>
                    <span className="block text-sm text-muted-foreground">{row.meta}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="eyebrow absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-muted-foreground transition-colors hover:text-primary lg:inline-flex"
      >
        Scroll
        <ArrowDown className="size-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
