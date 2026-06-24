PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS sales_conversations (
  id TEXT PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  source TEXT DEFAULT 'site',
  page_url TEXT,
  status TEXT NOT NULL DEFAULT 'bot_active',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  finished_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_sales_conversations_visitor_id
  ON sales_conversations (visitor_id);

CREATE INDEX IF NOT EXISTS idx_sales_conversations_status
  ON sales_conversations (status);

CREATE INDEX IF NOT EXISTS idx_sales_conversations_created_at
  ON sales_conversations (created_at);

CREATE TABLE IF NOT EXISTS sales_messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  sender TEXT NOT NULL,
  message TEXT NOT NULL,
  metadata TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sales_messages_conversation_id
  ON sales_messages (conversation_id);

CREATE INDEX IF NOT EXISTS idx_sales_messages_created_at
  ON sales_messages (created_at);

CREATE TABLE IF NOT EXISTS sales_leads (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  name TEXT,
  whatsapp TEXT,
  email TEXT,
  interest TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sales_leads_conversation_id
  ON sales_leads (conversation_id);

CREATE INDEX IF NOT EXISTS idx_sales_leads_email
  ON sales_leads (email);

CREATE TABLE IF NOT EXISTS sales_crm_cards (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  lead_id TEXT,
  lead_name TEXT,
  lead_whatsapp TEXT,
  lead_email TEXT,
  interest TEXT,
  summary TEXT,
  temperature TEXT,
  status TEXT NOT NULL DEFAULT 'novo',
  next_action TEXT,
  owner TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id) ON DELETE CASCADE,
  FOREIGN KEY (lead_id) REFERENCES sales_leads(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_sales_crm_cards_status
  ON sales_crm_cards (status);

CREATE INDEX IF NOT EXISTS idx_sales_crm_cards_created_at
  ON sales_crm_cards (created_at);

CREATE TABLE IF NOT EXISTS sales_audit_logs (
  id TEXT PRIMARY KEY,
  conversation_id TEXT,
  action TEXT NOT NULL,
  actor TEXT,
  metadata TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_sales_audit_logs_conversation_id
  ON sales_audit_logs (conversation_id);

CREATE INDEX IF NOT EXISTS idx_sales_audit_logs_created_at
  ON sales_audit_logs (created_at);
