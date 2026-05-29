CREATE TABLE IF NOT EXISTS categories (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL UNIQUE,
  color      VARCHAR(7)   NOT NULL DEFAULT '#6366f1',
  created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
  id               SERIAL PRIMARY KEY,
  category_id      INTEGER        NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  description      VARCHAR(255)   NOT NULL,
  amount           NUMERIC(12,2)  NOT NULL CHECK (amount > 0),
  transaction_date DATE           NOT NULL,
  created_at       TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_transactions_date      ON transactions (transaction_date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_category  ON transactions (category_id);

CREATE TABLE IF NOT EXISTS budgets (
  id          SERIAL PRIMARY KEY,
  category_id INTEGER        NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  year        SMALLINT       NOT NULL CHECK (year >= 2000 AND year <= 2100),
  month       SMALLINT       NOT NULL CHECK (month >= 1 AND month <= 12),
  amount      NUMERIC(12,2)  NOT NULL CHECK (amount >= 0),
  created_at  TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
  CONSTRAINT budgets_category_year_month_unique UNIQUE (category_id, year, month)
);

CREATE INDEX IF NOT EXISTS idx_budgets_year_month ON budgets (year, month);
