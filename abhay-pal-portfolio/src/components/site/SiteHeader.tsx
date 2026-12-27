import { useState } from "react";
import { Download, Menu, X } from "lucide-react";

import resumeFile from "@/assets/abhay-pal-resume.pdf.asset.json";
import { navItems, profile } from "@/data/resume";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${profile.name}, back to top`}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-foreground font-display text-base font-semibold text-background">
            AP
          </span>
          <span className="truncate font-display text-lg font-semibold tracking-tight">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={resumeFile.url}
            download="Abhay_Pal_Resume.pdf"
            className="hidden items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            <Download className="size-4" aria-hidden="true" />
            Download resume
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-sm border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background px-5 pb-5 sm:px-8 lg:hidden"
        >
          <ul>
            {navItems.map((item, i) => (
              <li key={item.href} className="border-b border-border">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-3.5 font-display text-xl"
                >
                  <span className="eyebrow text-muted-foreground">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={resumeFile.url}
            download="Abhay_Pal_Resume.pdf"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 py-3 text-sm font-medium text-primary-foreground sm:hidden"
          >
            <Download className="size-4" aria-hidden="true" />
            Download resume
          </a>
        </nav>
      ) : null}
    </header>
  );
}
