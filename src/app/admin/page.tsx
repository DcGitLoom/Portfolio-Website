import { isAdmin } from "@/auth";
import { STATUSES, listSubmissions, type Submission } from "@/lib/db";
import { copy, languageNames } from "@/lib/kahani";
import { endSession, startSignIn, updateStatus } from "./actions";

/**
 * Every story that has been submitted, readable by one Google account and
 * nobody else. Dynamic by definition — it reads a session cookie, and a
 * cached copy of this page is the one thing it must never produce.
 */
export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  if (!(await isAdmin())) {
    const { error } = await searchParams;
    return <SignIn refused={error !== undefined} />;
  }

  const submissions = await listSubmissions();

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Story submissions</h1>
          <p className="mt-1 text-sm text-muted">
            {submissions.length} total ·{" "}
            {submissions.filter((s) => s.status === "new").length} unread
          </p>
        </div>
        <form action={endSession}>
          <button
            type="submit"
            className="cursor-pointer rounded-full border border-border px-4 py-2 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
          >
            Sign out
          </button>
        </form>
      </header>

      {submissions.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted">
          Nothing submitted yet. Stories sent through /kahani land here.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {submissions.map((submission) => (
            <SubmissionRow key={submission.id} submission={submission} />
          ))}
        </ul>
      )}
    </div>
  );
}

function SubmissionRow({ submission }: { submission: Submission }) {
  // Categories are stored as stable keys, so they read back in any language —
  // English here, since this page has one reader.
  const category = copy.en.form.categories[submission.category];

  return (
    <li className="py-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted">
        <span className="rounded-full bg-surface px-2.5 py-1 text-fg">
          {languageNames[submission.lang]}
        </span>
        <span>{category}</span>
        <span>·</span>
        <span>{submission.format === "write" ? "Written" : "Voice note"}</span>
        <span>·</span>
        <span>{submission.handling === "exact" ? "Use exactly" : "May adapt"}</span>
        <span>·</span>
        <time dateTime={submission.created_at.toISOString()}>
          {submission.created_at.toISOString().slice(0, 16).replace("T", " ")}
        </time>
      </div>

      <p className="mt-3 text-sm">
        <span className="text-muted">From </span>
        {submission.anonymous || !submission.name ? (
          <span className="italic text-muted">anonymous</span>
        ) : (
          submission.name
        )}
        <span className="text-muted"> · </span>
        <a
          href={`mailto:${submission.email}`}
          className="text-accent underline underline-offset-2"
        >
          {submission.email}
        </a>
      </p>

      {submission.story ? (
        <p lang={submission.lang} className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">
          {submission.story}
        </p>
      ) : (
        <p className="mt-3 text-sm italic text-muted">
          Voice note — the audio file arrives separately by email or WhatsApp.
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {STATUSES.map((status) => (
          <form key={status} action={updateStatus}>
            <input type="hidden" name="id" value={submission.id} />
            <input type="hidden" name="status" value={status} />
            <button
              type="submit"
              disabled={status === submission.status}
              className={
                "cursor-pointer rounded-full px-3 py-1.5 text-xs transition-colors " +
                (status === submission.status
                  ? "cursor-default bg-accent text-on-accent"
                  : "border border-border text-muted hover:border-accent hover:text-accent")
              }
            >
              {status}
            </button>
          </form>
        ))}
      </div>
    </li>
  );
}

function SignIn({ refused }: { refused: boolean }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-lg font-semibold tracking-tight">Story submissions</h1>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
        {refused
          ? "That account cannot open this page."
          : "Private. One account can read this page."}
      </p>
      <form action={startSignIn} className="mt-8">
        <button
          type="submit"
          className="min-h-11 cursor-pointer rounded-full bg-accent px-6 py-3 text-sm font-medium text-on-accent"
        >
          Continue with Google
        </button>
      </form>
    </div>
  );
}
