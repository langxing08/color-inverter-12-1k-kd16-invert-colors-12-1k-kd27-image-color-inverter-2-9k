-- The site's own event record: the anonymous funnel counts (page_view,
-- task_start, task_complete, export) that the layout kit's SiteEvents posts
-- to /api/_site/events. Add-only; any cleanup of old rows is a separate,
-- owner-approved change, never an automatic trigger installed at setup.
CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  path TEXT NOT NULL,
  props TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  sid TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_shipsite_events_occurred ON shipsite_events(occurred_at);
