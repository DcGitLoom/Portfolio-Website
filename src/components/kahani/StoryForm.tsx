"use client";

import { useState } from "react";
import { CATEGORIES, channel, type Category, type Handling, type StoryFormat } from "@/lib/kahani";
import { useLanguage } from "./LanguageGate";
import { VoiceRecorder } from "./VoiceRecorder";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-[15px] text-fg " +
  "placeholder:text-muted/70 outline-none transition-colors duration-200 focus:border-accent";
const label = "block text-sm font-medium text-fg";

export function StoryForm() {
  const { lang, t } = useLanguage();

  const [format, setFormat] = useState<StoryFormat | null>(null);
  const [story, setStory] = useState("");
  const [name, setName] = useState("");
  const [anonymous, setAnonymous] = useState(true);
  const [handling, setHandling] = useState<Handling>("exact");
  const [category, setCategory] = useState<Category>("relationship");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  // A voice submission carries no text, so only the written path requires one.
  const complete =
    format !== null &&
    (format === "voice" || story.trim() !== "") &&
    email.trim() !== "" &&
    consent;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!complete || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          format,
          story: story.trim(),
          name: anonymous ? "" : name.trim(),
          anonymous,
          handling,
          category,
          email: email.trim(),
          consent,
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="kahani-panel rounded-2xl border border-accent/40 bg-surface p-6 text-center">
        <p className="kahani-display text-xl text-accent">{t.form.sent}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{t.form.promise}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      <fieldset className="space-y-3">
        <legend className={label}>{t.form.formatLabel}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <ChoiceCard
            checked={format === "write"}
            name="format"
            onSelect={() => setFormat("write")}
            text={t.form.formatWrite}
          />
          <ChoiceCard
            checked={format === "voice"}
            name="format"
            onSelect={() => setFormat("voice")}
            text={t.form.formatVoice}
          />
        </div>
      </fieldset>

      {format === "write" && (
        <div className="kahani-panel space-y-2">
          <label htmlFor="story" className={label}>
            {t.form.storyLabel}
          </label>
          <textarea
            id="story"
            rows={10}
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder={t.form.storyPlaceholder}
            className={`${field} resize-y leading-relaxed`}
            required
          />
        </div>
      )}

      {format === "voice" && (
        <div className="kahani-panel space-y-2">
          <p className={label}>{t.form.formatVoice}</p>
          <VoiceRecorder />
        </div>
      )}

      <div className="space-y-3">
        <label htmlFor="name" className={label}>
          {t.form.nameLabel}{" "}
          <span className="font-normal text-muted">({t.form.nameOptional})</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          {t.form.anonymousToggle}
        </label>
        {!anonymous && (
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.form.namePlaceholder}
            autoComplete="name"
            className={field}
          />
        )}
      </div>

      <fieldset className="space-y-3">
        <legend className={label}>{t.form.handlingLabel}</legend>
        <div className="space-y-3">
          <ChoiceCard
            checked={handling === "exact"}
            name="handling"
            onSelect={() => setHandling("exact")}
            text={t.form.handlingExact}
          />
          <ChoiceCard
            checked={handling === "adapt"}
            name="handling"
            onSelect={() => setHandling("adapt")}
            text={t.form.handlingAdapt}
          />
        </div>
      </fieldset>

      <div className="space-y-2">
        <label htmlFor="category" className={label}>
          {t.form.categoryLabel}
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className={field}
        >
          {CATEGORIES.map((value) => (
            <option key={value} value={value}>
              {t.form.categories[value]}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className={label}>
          {t.form.emailLabel}
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          className={field}
          required
        />
        <p className="text-xs leading-relaxed text-muted">{t.form.emailHint}</p>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm leading-relaxed text-fg">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]"
          required
        />
        {t.form.consent}
      </label>

      <div className="space-y-3">
        <button
          type="submit"
          disabled={!complete || status === "sending"}
          className="min-h-12 w-full cursor-pointer rounded-full bg-accent px-6 py-3 text-base text-on-accent transition-colors duration-200 hover:bg-accent-dim disabled:cursor-not-allowed disabled:opacity-40"
        >
          {status === "sending" ? t.form.sending : t.form.submit}
        </button>
        <p className="text-center text-sm text-muted">{t.form.promise}</p>
        {status === "error" && (
          <p className="text-center text-sm leading-relaxed text-accent">
            {t.form.failed}{" "}
            <a href={`mailto:${channel.email}`} className="underline underline-offset-2">
              {channel.email}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}

/** Radio styled as a tappable card — the tap targets have to survive a thumb. */
function ChoiceCard({
  checked,
  name,
  onSelect,
  text,
}: {
  checked: boolean;
  name: string;
  onSelect: () => void;
  text: string;
}) {
  return (
    <label
      className={
        "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm leading-relaxed transition-colors duration-200 " +
        (checked ? "border-accent bg-surface text-fg" : "border-border bg-surface text-muted hover:border-border-strong")
      }
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        className="h-4 w-4 shrink-0 accent-[var(--accent)]"
      />
      {text}
    </label>
  );
}
