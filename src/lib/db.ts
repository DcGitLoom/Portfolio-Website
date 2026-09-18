import { Pool } from "pg";
import type { Category, Handling, Lang, StoryFormat } from "./kahani";

/**
 * Storage for story submissions.
 *
 * `pg` speaks the plain Postgres wire protocol, so the same code runs against
 * Vercel Postgres / Neon's pooled connection string in production and against
 * a local postgres in development. Every query is parameterised — story text
 * is untrusted input from a public form.
 */

export const STATUSES = ["new", "accepted", "published", "declined"] as const;
export type Status = (typeof STATUSES)[number];

export type Submission = {
  id: number;
  created_at: Date;
  lang: Lang;
  format: StoryFormat;
  category: Category;
  handling: Handling;
  name: string;
  anonymous: boolean;
  email: string;
  story: string;
  status: Status;
};

export type NewSubmission = Omit<Submission, "id" | "created_at" | "status">;

let pool: Pool | null = null;

function db() {
  if (pool) return pool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");

  // Certificate verification stays on for anything remote — Vercel Postgres
  // and Neon both present publicly trusted certificates. A local postgres
  // has no TLS at all.
  const local = /@(localhost|127\.0\.0\.1)[:/]/.test(connectionString);
  pool = new Pool({ connectionString, ssl: local ? false : true });
  return pool;
}

export async function insertSubmission(input: NewSubmission): Promise<void> {
  await db().query(
    `INSERT INTO submissions (lang, format, category, handling, name, anonymous, email, story)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      input.lang,
      input.format,
      input.category,
      input.handling,
      input.name,
      input.anonymous,
      input.email,
      input.story,
    ],
  );
}

export async function listSubmissions(): Promise<Submission[]> {
  const { rows } = await db().query<Submission>(
    `SELECT id, created_at, lang, format, category, handling,
            name, anonymous, email, story, status
       FROM submissions
      ORDER BY created_at DESC`,
  );
  return rows;
}

export async function setStatus(id: number, status: Status): Promise<void> {
  await db().query(`UPDATE submissions SET status = $1 WHERE id = $2`, [status, id]);
}
