-- shipsite_contact_messages in the owner's inbox contract shape: id
-- "msg_" + 16 hex, the page path, the message fields as one JSON payload,
-- created_at ISO — what Studio reads. Replaces the earlier per-column
-- shape (0001), whose rows never matched the contract.
DROP TABLE IF EXISTS shipsite_contact_messages;
CREATE TABLE shipsite_contact_messages (
  id TEXT PRIMARY KEY,
  path TEXT NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX idx_contact_created ON shipsite_contact_messages(created_at);
