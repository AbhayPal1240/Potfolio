import type { ReactNode } from "react";
import { ArrowUpRight, Download, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import resumeFile from "@/assets/abhay-pal-resume.pdf.asset.json";
import {
  behavioralSkills,
  education,
  profile,
  projects,
  skillGroups,
  timeline,
  toolkit,
} from "@/data/resume";
import { ProjectChart } from "./ProjectChart";
import { Reveal } from "./Reveal";

function Section({
  id,
  index,
  label,
  title,
  children,
  tinted = false,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: ReactNode;
  tinted?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={tinted ? "border-y border-border bg-secondary/60" : undefined}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="eyebrow text-primary">{index}</span>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
            <span className="eyebrow text-muted-foreground">{label}</span>
          </div>
          <h2
            id={`${id}-title`}
            className="mt-6 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl"
          >
            {title}
          </h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" index="01" label="About" title="Career objective">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <Reveal>
          <p className="text-lg leading-relaxed text-foreground/85 sm:text-xl sm:leading-relaxed">
            {profile.objective}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p className="eyebrow text-muted-foreground">Core toolkit</p>
          <ul className="mt-4">
            {toolkit.map((tool, i) => (
              <li
                key={tool.name}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-t border-border py-4 last:border-b"
              >
                <span className="eyebrow pt-1.5 text-primary">0{i + 1}</span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-semibold">{tool.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{tool.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title="Training and work experience"
      tinted
    >
      <ol className="space-y-6">
        {timeline.map((entry, i) => (
          <li key={entry.title}>
            <Reveal delay={i * 80}>
              <article className="grid gap-6 rounded-md border border-border bg-card p-6 shadow-card sm:p-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
                <div>
                  <p className="eyebrow text-primary">{entry.kind}</p>
                  <p className="mt-3 font-mono text-sm">{entry.period}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {entry.place}
                  </p>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-medium text-primary">{entry.org}</p>
                  <ul className="mt-5 space-y-3">
                    {entry.points.map((point) => (
                      <li
                        key={point}
                        className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3 leading-relaxed text-foreground/80"
                      >
                        <span className="mt-3 h-0.5 w-3 bg-highlight" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="03" label="Projects" title="Selected projects">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 90} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card shadow-card transition-transform duration-300 hover:-translate-y-1">
              <div className="border-b border-border bg-secondary/50 p-5">
                <ProjectChart id={project.id} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow text-muted-foreground">Project 0{i + 1}</p>
                <h3 className="mt-3 font-display text-2xl leading-snug font-semibold tracking-tight">
                  {project.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-sm bg-accent px-2.5 py-1 font-mono text-xs text-accent-foreground"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-foreground/80">
                  {project.points.map((point) => (
                    <li key={point} className="border-l-2 border-highlight pl-3">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="Technical and behavioral skills" tinted>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.name} delay={i * 60}>
            <div className="flex items-baseline justify-between gap-4 border-b border-foreground/80 pb-2">
              <h3 className="font-display text-xl font-semibold">{group.name}</h3>
              <span className="eyebrow shrink-0 text-muted-foreground">
                {String(group.items.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-sm border border-border bg-card px-3 py-1.5 text-sm font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <div className="rounded-md bg-foreground p-6 text-background sm:p-8">
          <h3 className="eyebrow text-highlight">Behavioral skills</h3>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-display text-xl sm:text-2xl">
            {behavioralSkills.map((skill, i) => (
              <li key={skill} className="flex items-center gap-6">
                {skill}
                {i < behavioralSkills.length - 1 ? (
                  <span className="text-highlight" aria-hidden="true">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="05" label="Education" title="Education">
      <Reveal>
        <ol className="border-t border-foreground/80">
          {education.map((item) => (
            <li
              key={item.degree}
              className="grid gap-x-8 gap-y-1 border-b border-border py-6 sm:grid-cols-[8rem_minmax(0,1fr)_auto] sm:items-baseline"
            >
              <span className="font-mono text-sm text-primary">{item.year}</span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {item.degree}
                </h3>
                <p className="mt-1 text-muted-foreground">{item.school} · Bhopal</p>
              </div>
              {"status" in item ? (
                <span className="eyebrow mt-2 w-fit rounded-sm bg-highlight/40 px-2.5 py-1 sm:mt-0">
                  {item.status}
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

const contactRows = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: `+91 ${profile.phone}`, href: profile.phoneHref },
  { icon: Linkedin, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
] as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="eyebrow text-highlight">06</span>
            <span className="h-px flex-1 bg-background/20" aria-hidden="true" />
            <span className="eyebrow text-background/60">Contact</span>
          </div>
          <h2
            id="contact-title"
            className="mt-6 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-6xl"
          >
            Let's work with <span className="text-highlight italic">data</span> together.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-background/70">
            I'm looking for a data analyst opportunity where I can apply my skills and keep
            learning. The quickest way to reach me is by email or phone.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <ul className="border-t border-background/20">
            {contactRows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="border-b border-background/20">
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors hover:text-highlight sm:grid-cols-[10rem_minmax(0,1fr)_auto]"
                >
                  <span className="eyebrow hidden items-center gap-2 text-background/60 sm:inline-flex">
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </span>
                  <span className="min-w-0 font-display text-xl break-words sm:text-3xl">
                    <span className="sr-only sm:hidden">{label}: </span>
                    {value}
                  </span>
                  <ArrowUpRight
                    className="size-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
            <p className="inline-flex items-center gap-2 text-background/70">
              <MapPin className="size-4" aria-hidden="true" />
              {profile.location}
            </p>
            <a
              href={resumeFile.url}
              download="Abhay_Pal_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-sm bg-highlight px-6 py-3.5 text-sm font-medium text-highlight-foreground transition-opacity hover:opacity-90"
            >
              <Download className="size-4" aria-hidden="true" />
              Download resume (PDF)
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-background/15">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 sm:px-8">
          <p className="eyebrow text-background/50">© 2026 {profile.name}</p>
          <a
            href="#top"
            className="eyebrow text-background/50 transition-colors hover:text-highlight"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
