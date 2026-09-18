"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { LANGS, channel, copy, languageNames, type Lang } from "@/lib/kahani";

/**
 * Language is the gate: nothing else on the page renders until one is picked.
 *
 * The choice lives in sessionStorage rather than localStorage — this is a
 * public page with no accounts, so it should hold for the visit and then
 * forget. Every storage access is wrapped: a private window or blocked site
 * data throws on read, and the page must still work.
 */
const STORAGE_KEY = "kahani-lang";

type LanguageValue = {
  lang: Lang;
  t: (typeof copy)[Lang];
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageGate");
  return value;
}

/*
  sessionStorage is read through useSyncExternalStore rather than an effect:
  the server has no idea what this visitor picked, so it must render the
  picker, and this is the one hook that lets the client swap in the stored
  answer as part of hydration instead of after a second render.
*/
const listeners = new Set<() => void>();

/** Holds the choice when storage itself is unavailable (private windows). */
let inMemory: Lang | null = null;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function getSnapshot(): Lang | null {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(stored as Lang)) return stored as Lang;
  } catch {
    // Blocked site data throws on read; fall through to the in-memory value.
  }
  return inMemory;
}

function getServerSnapshot(): Lang | null {
  return null;
}

function store(next: Lang) {
  inMemory = next;
  try {
    sessionStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage unavailable — inMemory carries the choice for this visit.
  }
  for (const onChange of listeners) onChange();
}

export function LanguageGate({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (lang) document.documentElement.lang = lang;
  }, [lang]);

  if (!lang) return <LanguagePicker onPick={store} />;

  return (
    <LanguageContext.Provider value={{ lang, t: copy[lang], setLang: store }}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Shown to a visitor who has not told us which language they read, so its own
 * wording cannot assume one: the channel name, the three native language
 * names, and the prompt repeated in all three.
 */
function LanguagePicker({ onPick }: { onPick: (lang: Lang) => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-md text-center">
        <p className="kahani-display text-xs uppercase tracking-[0.3em] text-accent">
          {channel.name}
        </p>

        <div className="mt-10 space-y-1.5">
          {LANGS.map((code) => (
            <p key={code} className="text-sm text-muted">
              {copy[code].entry.prompt}
            </p>
          ))}
        </div>

        <ul className="mt-10 space-y-3">
          {LANGS.map((code) => (
            <li key={code}>
              <button
                type="button"
                onClick={() => onPick(code)}
                lang={code}
                className="kahani-display w-full cursor-pointer rounded-xl border border-border-strong bg-surface px-6 py-4 text-xl text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                {languageNames[code]}
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs leading-relaxed text-muted">
          {copy.en.entry.note}
        </p>
      </div>
    </div>
  );
}

/** Small inline switcher, repeated in the header and the footer. */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`flex items-center gap-1 ${className}`}
      role="group"
      aria-label={t.footer.language}
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          onClick={() => setLang(code)}
          aria-current={code === lang ? "true" : undefined}
          className={
            "cursor-pointer rounded-full px-3 py-1.5 text-xs transition-colors duration-200 " +
            (code === lang
              ? "bg-accent text-on-accent"
              : "text-muted hover:text-accent")
          }
        >
          {languageNames[code]}
        </button>
      ))}
    </div>
  );
}
