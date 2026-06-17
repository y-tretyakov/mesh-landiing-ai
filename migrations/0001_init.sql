CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  address TEXT NOT NULL,
  phone TEXT,
  name TEXT,
  tariff_id TEXT,
  devices INTEGER,
  notes TEXT,
  is_available INTEGER NOT NULL DEFAULT 0,
  source TEXT NOT NULL DEFAULT 'hero',
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_is_available ON leads (is_available);