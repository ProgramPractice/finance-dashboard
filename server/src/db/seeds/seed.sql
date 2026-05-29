-- Truncate in dependency order to allow re-running
TRUNCATE budgets, transactions, categories RESTART IDENTITY CASCADE;

INSERT INTO categories (name, color) VALUES
  ('Housing',       '#6366f1'),
  ('Food',          '#f59e0b'),
  ('Transport',     '#10b981'),
  ('Entertainment', '#ef4444'),
  ('Utilities',     '#8b5cf6');

-- March 2026 (~$2,380 total — Entertainment over budget)
INSERT INTO transactions (category_id, description, amount, transaction_date) VALUES
  (1, 'Rent',              1500.00, '2026-03-01'),
  (1, 'Renters insurance',   22.00, '2026-03-02'),
  (2, 'Grocery store',       78.50, '2026-03-03'),
  (2, 'Restaurant',          55.00, '2026-03-07'),
  (2, 'Coffee shop',         22.00, '2026-03-10'),
  (2, 'Takeout',             35.00, '2026-03-14'),
  (2, 'Grocery store',       82.30, '2026-03-18'),
  (3, 'Transit pass',        95.00, '2026-03-04'),
  (3, 'Rideshare',           14.50, '2026-03-12'),
  (3, 'Gas',                 48.00, '2026-03-20'),
  (4, 'Streaming',           15.99, '2026-03-05'),
  (4, 'Movie tickets',       24.00, '2026-03-15'),
  (4, 'Concert tickets',     90.00, '2026-03-22'),
  (4, 'Video game',          39.99, '2026-03-28'),
  (5, 'Electric bill',      105.00, '2026-03-06'),
  (5, 'Internet',            59.99, '2026-03-08'),
  (5, 'Water bill',          38.00, '2026-03-09'),
  (5, 'Phone bill',          75.00, '2026-03-11'),
  (2, 'Farmers market',      42.00, '2026-03-25'),
  (3, 'Parking',             11.00, '2026-03-29');

-- April 2026 (~$2,650 total — Transport spike from car repair)
INSERT INTO transactions (category_id, description, amount, transaction_date) VALUES
  (1, 'Rent',              1500.00, '2026-04-01'),
  (1, 'Renters insurance',   22.00, '2026-04-02'),
  (2, 'Grocery store',       91.20, '2026-04-04'),
  (2, 'Restaurant',          48.00, '2026-04-08'),
  (2, 'Coffee shop',         19.50, '2026-04-11'),
  (2, 'Takeout',             31.00, '2026-04-16'),
  (2, 'Grocery store',       77.40, '2026-04-21'),
  (3, 'Transit pass',        95.00, '2026-04-03'),
  (3, 'Car repair',         320.00, '2026-04-10'),
  (3, 'Gas',                 52.00, '2026-04-18'),
  (3, 'Rideshare',           22.00, '2026-04-25'),
  (4, 'Streaming',           15.99, '2026-04-05'),
  (4, 'Movie tickets',       28.00, '2026-04-14'),
  (4, 'Board game',          35.00, '2026-04-20'),
  (5, 'Electric bill',       98.00, '2026-04-06'),
  (5, 'Internet',            59.99, '2026-04-07'),
  (5, 'Water bill',          33.00, '2026-04-09'),
  (5, 'Phone bill',          75.00, '2026-04-12'),
  (2, 'Farmers market',      38.00, '2026-04-26'),
  (3, 'Parking',              9.00, '2026-04-29');

-- May 2026 (~$2,490 total — Food over budget)
INSERT INTO transactions (category_id, description, amount, transaction_date) VALUES
  (1, 'Rent',              1500.00, '2026-05-01'),
  (1, 'Renters insurance',   22.00, '2026-05-02'),
  (2, 'Grocery store',      107.30, '2026-05-03'),
  (2, 'Restaurant',          72.00, '2026-05-07'),
  (2, 'Coffee shop',         28.50, '2026-05-10'),
  (2, 'Takeout',             45.00, '2026-05-13'),
  (2, 'Grocery store',       98.60, '2026-05-19'),
  (2, 'Farmers market',      55.00, '2026-05-24'),
  (3, 'Transit pass',        95.00, '2026-05-04'),
  (3, 'Gas',                 50.00, '2026-05-15'),
  (3, 'Rideshare',           16.00, '2026-05-22'),
  (4, 'Streaming',           15.99, '2026-05-05'),
  (4, 'Movie tickets',       24.00, '2026-05-16'),
  (4, 'Concert tickets',     60.00, '2026-05-23'),
  (5, 'Electric bill',      112.00, '2026-05-06'),
  (5, 'Internet',            59.99, '2026-05-08'),
  (5, 'Water bill',          36.00, '2026-05-09'),
  (5, 'Phone bill',          75.00, '2026-05-11'),
  (3, 'Parking',             12.00, '2026-05-28'),
  (2, 'Restaurant',          58.00, '2026-05-29');

-- Budgets: 3 months × 5 categories
INSERT INTO budgets (category_id, year, month, amount) VALUES
  (1, 2026, 3, 1600.00), (2, 2026, 3, 350.00), (3, 2026, 3, 180.00),
  (4, 2026, 3, 100.00),  (5, 2026, 3, 280.00),
  (1, 2026, 4, 1600.00), (2, 2026, 4, 350.00), (3, 2026, 4, 180.00),
  (4, 2026, 4, 100.00),  (5, 2026, 4, 280.00),
  (1, 2026, 5, 1600.00), (2, 2026, 5, 350.00), (3, 2026, 5, 180.00),
  (4, 2026, 5, 100.00),  (5, 2026, 5, 280.00);
