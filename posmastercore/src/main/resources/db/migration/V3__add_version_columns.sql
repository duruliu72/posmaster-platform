-- Optimistic locking: every UPDATE checks and increments "version",
-- so a client that saves a stale copy gets 409 Conflict instead of silently overwriting.
ALTER TABLE articles       ADD COLUMN version BIGINT NOT NULL DEFAULT 0;
ALTER TABLE child_articles ADD COLUMN version BIGINT NOT NULL DEFAULT 0;
