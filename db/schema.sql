-- Schema for the /kahani story submissions, read back by /admin.
--
-- Apply it once against the database in DATABASE_URL:
--   npm run db:setup
--
-- There is no migration tool here on purpose: one table, and re-running the
-- file is a no-op.

CREATE TABLE IF NOT EXISTS submissions (
  id          bigserial   PRIMARY KEY,
  created_at  timestamptz NOT NULL DEFAULT now(),
  -- Which of the three languages the contributor wrote in. This is the tag
  -- that decides which narrator voice the story needs.
  lang        text        NOT NULL,
  format      text        NOT NULL,
  category    text        NOT NULL,
  handling    text        NOT NULL,
  -- Empty whenever the contributor chose to stay anonymous.
  name        text        NOT NULL DEFAULT '',
  anonymous   boolean     NOT NULL,
  email       text        NOT NULL,
  -- Empty for a voice submission: the audio arrives separately, by email or
  -- WhatsApp, because an anonymous public form has nowhere to put a file.
  story       text        NOT NULL DEFAULT '',
  status      text        NOT NULL DEFAULT 'new'
);

-- The admin view reads newest first and nothing else.
CREATE INDEX IF NOT EXISTS submissions_created_at_idx
  ON submissions (created_at DESC);
