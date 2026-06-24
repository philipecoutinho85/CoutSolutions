CREATE TABLE IF NOT EXISTS sales_conversations (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'bot_active',
  visitor_id TEXT,
  source TEXT NOT NULL DEFAULT 'site_chat',
  page_url TEXT,
  current_intent TEXT,
  assigned_to TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  finished_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_sales_conversations_status
  ON sales_conversations(status);

CREATE INDEX IF NOT EXISTS idx_sales_conversations_updated_at
  ON sales_conversations(updated_at);

CREATE TABLE IF NOT EXISTS sales_messages (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  sender TEXT NOT NULL,
  message TEXT NOT NULL,
  metadata_json TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id)
);

CREATE INDEX IF NOT EXISTS idx_sales_messages_conversation_id
  ON sales_messages(conversation_id);

CREATE TABLE IF NOT EXISTS sales_leads (
  id TEXT PRIMARY KEY,
  conversation_id TEXT,
  name TEXT,
  whatsapp TEXT,
  email TEXT,
  service_interest TEXT,
  service_detail TEXT,
  start_timeline TEXT,
  best_time TEXT,
  status_note TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id)
);

CREATE INDEX IF NOT EXISTS idx_sales_leads_conversation_id
  ON sales_leads(conversation_id);

CREATE TABLE IF NOT EXISTS sales_crm_cards (
  id TEXT PRIMARY KEY,
  conversation_id TEXT NOT NULL,
  lead_id TEXT,
  title TEXT NOT NULL,
  summary TEXT,
  temperature TEXT,
  status TEXT NOT NULL,
  next_action TEXT,
  owner TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id),
  FOREIGN KEY (lead_id) REFERENCES sales_leads(id)
);

CREATE INDEX IF NOT EXISTS idx_sales_crm_cards_status
  ON sales_crm_cards(status);

CREATE TABLE IF NOT EXISTS sales_audit_logs (
  id TEXT PRIMARY KEY,
  conversation_id TEXT,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  details_json TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (conversation_id) REFERENCES sales_conversations(id)
);

CREATE INDEX IF NOT EXISTS idx_sales_audit_logs_conversation_id
  ON sales_audit_logs(conversation_id);
