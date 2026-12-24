-- Contact messages: what the site's own form stores for the owner's inbox.
-- One row per submission; the owner deletes from Studio, no automatic purge.
CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  ip TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_contact_created ON shipsite_contact_messages(created_at);
CREATE INDEX IF NOT EXISTS idx_contact_ip ON shipsite_contact_messages(ip);
