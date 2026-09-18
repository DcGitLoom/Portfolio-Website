"use client";

import { channel } from "@/lib/kahani";
import { LanguageSwitcher, useLanguage } from "./LanguageGate";
import { StoryForm } from "./StoryForm";

/**
 * Everything the visitor sees after picking a language. It is a client tree
 * because every string on it depends on that choice, which only the browser
 * knows.
 *
 * Measures stay narrow throughout (max-w-xl on prose): Devanagari and
 * Gujarati set taller than Latin, and long lines of either are punishing to
 * read on a phone.
 */
export function KahaniPage() {
  const { t } = useLanguage();

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3">
          <span className="kahani-display text-sm tracking-tight text-fg">{channel.name}</span>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-20">
        <section className="py-14 sm:py-20">
          <p className="kahani-display text-xs uppercase tracking-[0.3em] text-accent">
            {channel.name}
          </p>
          <h1 className="kahani-display mt-5 text-3xl leading-[1.25] text-balance text-fg sm:text-4xl">
            {t.hero.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
            {t.hero.explainer}
          </p>
          <p className="mt-6 inline-flex rounded-full border border-accent/40 bg-surface px-4 py-2 text-sm leading-relaxed text-accent">
            {t.hero.trust}
          </p>
          <div className="mt-8">
            <a
              href="#form"
              className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 py-3 text-base text-on-accent transition-colors duration-200 hover:bg-accent-dim"
            >
              {t.hero.cta}
            </a>
          </div>
        </section>

        <Section title={t.how.title}>
          <ol className="space-y-4">
            {t.how.steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border border-border bg-surface p-5"
              >
                <span className="kahani-display grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm text-on-accent">
                  {index + 1}
                </span>
                <div>
                  <p className="kahani-display text-lg leading-snug text-fg">{step.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title={t.money.title}>
          <div className="rounded-2xl border border-border-strong bg-surface p-6">
            <p className="kahani-display text-2xl leading-snug text-accent">{t.money.share}</p>
            <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-fg">
              <li>{t.money.floor}</li>
              <li>{t.money.timeline}</li>
              <li>{t.money.noDetails}</li>
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted">
              {t.money.honest}
            </p>
          </div>
        </Section>

        <Section id="form" title={t.form.title} lead={t.form.lead}>
          <StoryForm />
        </Section>

        <Section title={t.proof.title}>
          <p className="rounded-2xl border border-dashed border-border-strong bg-surface-2 p-6 text-sm leading-relaxed text-muted">
            {t.proof.empty}
          </p>
        </Section>

        <Section title={t.faq.title}>
          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group p-5">
                <summary className="kahani-display cursor-pointer list-none text-lg leading-snug text-fg marker:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-3xl space-y-6 px-5 py-10">
          <p className="kahani-display text-sm tracking-tight text-fg">{channel.name}</p>
          <ul className="space-y-2 text-sm">
            <li>
              <span className="text-muted">{t.footer.email}: </span>
              <a
                href={`mailto:${channel.email}`}
                className="text-accent underline underline-offset-2"
              >
                {channel.email}
              </a>
            </li>
            {channel.whatsapp && (
              <li>
                <span className="text-muted">{t.footer.whatsapp}: </span>
                <a
                  href={`https://wa.me/${channel.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent underline underline-offset-2"
                >
                  +{channel.whatsapp}
                </a>
              </li>
            )}
            {channel.youtube && (
              <li>
                <a
                  href={channel.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent underline underline-offset-2"
                >
                  {t.footer.youtube}
                </a>
              </li>
            )}
          </ul>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">
              {t.footer.language}
            </p>
            <LanguageSwitcher className="-ml-3" />
          </div>
        </div>
      </footer>
    </>
  );
}

function Section({
  id,
  title,
  lead,
  children,
}: {
  id?: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-12 sm:py-16">
      <h2 className="kahani-display text-2xl leading-snug text-fg sm:text-[1.75rem]">{title}</h2>
      {lead && <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{lead}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}
