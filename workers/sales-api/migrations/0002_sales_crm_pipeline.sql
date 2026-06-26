ALTER TABLE sales_crm_cards ADD COLUMN title TEXT;
ALTER TABLE sales_crm_cards ADD COLUMN stage TEXT NOT NULL DEFAULT 'novo_lead';
ALTER TABLE sales_crm_cards ADD COLUMN stage_updated_at TEXT;
ALTER TABLE sales_crm_cards ADD COLUMN lost_reason TEXT;
ALTER TABLE sales_crm_cards ADD COLUMN won_at TEXT;

CREATE INDEX IF NOT EXISTS idx_sales_crm_cards_stage
  ON sales_crm_cards (stage);

CREATE INDEX IF NOT EXISTS idx_sales_crm_cards_stage_updated_at
  ON sales_crm_cards (stage_updated_at);
