-- Daglig räknare för AI-anrop (skydd mot skenande kostnader). Dag = UTC-datum, ÅÅÅÅ-MM-DD.

CREATE TABLE ai_usage (
  day TEXT PRIMARY KEY,
  calls INTEGER NOT NULL DEFAULT 0
);
