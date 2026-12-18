import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  BatteryCharging,
  ClipboardCheck,
  Cog,
  Disc3,
  Droplets,
  Gauge,
  MapPin,
  Phone,
  Snowflake,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import brakeImg from "@/assets/brake-work.jpg";
import engineImg from "@/assets/engine-diagnostics.jpg";
import heroImg from "@/assets/hero-garage.jpg";
import { BookingForm } from "@/components/BookingForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BUSINESS, PHONE_HREF } from "@/lib/business";
import { CONTENT, type Lang } from "@/lib/content";

const SERVICE_ICONS: LucideIcon[] = [
  Gauge,
  Disc3,
  Droplets,
  Cog,
  BatteryCharging,
  Snowflake,
  Wrench,
  ClipboardCheck,
];

function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-primary font-display text-xl leading-none text-primary-foreground"
      >
        M
      </span>
      <span className="truncate font-display text-lg uppercase tracking-wide">
        Monty <span className="text-primary">Auto Repair</span>
      </span>
    </a>
  );
}

function CallButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={PHONE_HREF}
      className={`inline-flex items-center justify-center gap-3 rounded-sm bg-primary px-6 py-4 font-display text-xl uppercase tracking-wide text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
    >
      <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
      {label} {BUSINESS.phoneDisplay}
    </a>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
      <span aria-hidden="true" className="h-px w-10 bg-primary" />
      {children}
    </p>
  );
}

function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const base =
    "px-2.5 py-1.5 text-xs font-bold uppercase tracking-widest transition-colors";
  const on = "bg-primary text-primary-foreground";
  const off = "text-muted-foreground hover:text-foreground";
  return (
    <div
      role="group"
      aria-label={label}
      className="flex shrink-0 overflow-hidden rounded-sm border border-border"
    >
      <Link
        to="/"
        hrefLang="en"
        aria-current={lang === "en" ? "page" : undefined}
        className={`${base} ${lang === "en" ? on : off}`}
      >
        EN
      </Link>
      <Link
        to="/es"
        hrefLang="es"
        aria-current={lang === "es" ? "page" : undefined}
        className={`${base} ${lang === "es" ? on : off}`}
      >
        ES
      </Link>
    </div>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = CONTENT[lang];
  const nav = [
    { href: "#services", label: t.nav.services },
    { href: "#process", label: t.nav.process },
    { href: "#book", label: t.nav.book },
    { href: "#faq", label: t.nav.faq },
  ];
  return (
    <div id="top" className="min-h-screen bg-background pb-20 text-foreground md:pb-0">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <LangSwitch lang={lang} label={t.switchLabel} />
            <a
              href={PHONE_HREF}
              className="hidden shrink-0 items-center gap-2 rounded-sm border border-primary px-4 py-2 text-sm font-bold tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <img
            src={heroImg}
            alt={t.heroAlt}
            width={1792}
            height={1008}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
          />
          <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/60 md:hidden" />
          <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-5 pb-16 pt-28 lg:px-8 lg:pb-24">
            <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-sm border border-border bg-background/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {t.heroBadge}
            </p>
            <h1 className="max-w-4xl font-display text-6xl uppercase leading-[0.92] sm:text-7xl lg:text-9xl">
              {t.heroLine1}
              <br />
              <span className="text-primary">{t.heroLine2}</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground sm:text-xl">
              {t.heroText}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <CallButton label={t.callCta} />
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-background/40 px-6 py-4 text-sm font-bold uppercase tracking-widest backdrop-blur-sm transition-colors hover:border-foreground"
              >
                {t.heroSecondary}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div aria-hidden="true" className="hazard-stripes h-3 w-full" />
        </section>

        {/* Services */}
        <section id="services" className="grid-lines border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <SectionLabel>{t.servicesLabel}</SectionLabel>
                <h2 className="mt-5 font-display text-5xl uppercase leading-none sm:text-6xl lg:text-7xl">
                  {t.servicesTitleA} <span className="text-primary">{t.servicesTitleB}</span>
                </h2>
              </div>
              <p className="max-w-md text-lg text-muted-foreground lg:justify-self-end">
                {t.servicesIntro}
              </p>
            </div>

            <ul className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {t.services.map((service, index) => {
                const Icon = SERVICE_ICONS[index] ?? Wrench;
                return (
                <li
                  key={service.title}
                  className="group relative flex flex-col bg-card p-7 transition-colors hover:bg-accent"
                >
                  <div className="flex items-start justify-between">
                    <Icon
                      className="h-9 w-9 text-primary transition-transform group-hover:-rotate-12"
                      aria-hidden="true"
                    />
                    <span className="font-display text-2xl text-border transition-colors group-hover:text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-b border-border">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-[5fr_6fr] lg:gap-20 lg:px-8 lg:py-28">
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src={brakeImg}
                alt={t.brakeAlt}
                width={1152}
                height={1440}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-sm object-cover"
              />
              <img
                src={engineImg}
                alt={t.engineAlt}
                width={1152}
                height={1440}
                loading="lazy"
                className="mt-12 aspect-[4/5] w-full rounded-sm object-cover"
              />
              <div
                aria-hidden="true"
                className="hazard-stripes absolute -bottom-4 left-0 h-2 w-1/2"
              />
            </div>

            <div>
              <SectionLabel>{t.processLabel}</SectionLabel>
              <h2 className="mt-5 font-display text-5xl uppercase leading-none sm:text-6xl">
                {t.processTitleA} <span className="text-primary">{t.processTitleB}</span>
              </h2>
              <ol className="mt-12 space-y-10">
                {t.steps.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-6">
                    <span className="flex h-14 w-14 items-center justify-center rounded-sm border border-primary font-display text-2xl text-primary">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl uppercase tracking-wide">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-muted-foreground">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Call band */}
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em]">{t.bandLabel}</p>
              <a
                href={PHONE_HREF}
                className="mt-3 block font-display text-6xl leading-none underline-offset-8 hover:underline sm:text-8xl lg:text-9xl"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </div>
            <a
              href={PHONE_HREF}
              className="inline-flex w-fit items-center gap-3 rounded-sm bg-ink px-7 py-5 font-display text-xl uppercase tracking-wide text-foreground transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
              {t.bandCta}
            </a>
          </div>
        </section>

        {/* Booking */}
        <section id="book" className="grid-lines border-b border-border">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8 lg:py-28">
            <div>
              <SectionLabel>{t.bookLabel}</SectionLabel>
              <h2 className="mt-5 font-display text-5xl uppercase leading-none sm:text-6xl">
                {t.bookTitleA} <span className="text-primary">{t.bookTitleB}</span>
              </h2>
              <p className="mt-6 max-w-md text-lg text-muted-foreground">{t.bookIntro}</p>
              <p className="mt-10 text-sm text-muted-foreground">{t.bookOr}</p>
              <a
                href={PHONE_HREF}
                className="mt-2 inline-flex items-center gap-3 font-display text-4xl tracking-wide transition-colors hover:text-primary"
              >
                <Phone className="h-7 w-7 text-primary" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
            <BookingForm lang={lang} t={t.form} />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-border">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[2fr_3fr] lg:px-8 lg:py-28">
            <div>
              <SectionLabel>{t.faqLabel}</SectionLabel>
              <h2 className="mt-5 font-display text-5xl uppercase leading-none sm:text-6xl">
                {t.faqTitleA} <span className="text-primary">{t.faqTitleB}</span>
              </h2>
              <p className="mt-6 max-w-sm text-muted-foreground">
                {t.faqIntro}
              </p>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {t.faqs.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q} className="border-border">
                  <AccordionTrigger className="py-6 text-left font-display text-xl uppercase tracking-wide hover:text-primary hover:no-underline sm:text-2xl">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-6 text-base text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <footer className="bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <Logo />
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              {t.footerLine}
            </p>
          </div>
          <a
            href={PHONE_HREF}
            className="font-display text-3xl tracking-wide transition-colors hover:text-primary"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </div>
        <div className="border-t border-border">
          <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-muted-foreground lg:px-8">
            © {BUSINESS.name}. {t.rights}
          </p>
        </div>
      </footer>

      {/* Mobile call bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-3 backdrop-blur-md md:hidden">
        <CallButton label={t.callCta} className="w-full py-3.5 text-lg" />
      </div>
    </div>
  );
}
