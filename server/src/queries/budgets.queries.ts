import { pool } from '../db/pool';
import { BudgetComparison, CreateBudgetInput } from '../types';

export async function getBudgetsWithActual(
  year: number,
  month: number
): Promise<BudgetComparison[]> {
  const { rows } = await pool.query<BudgetComparison>(
    `SELECT
       c.id    AS category_id,
       c.name  AS category_name,
       c.color AS category_color,
       COALESCE(b.amount, 0)::text        AS budget_amount,
       COALESCE(SUM(t.amount), 0)::text   AS actual_amount,
       (COALESCE(b.amount, 0) - COALESCE(SUM(t.amount), 0))::text AS variance,
       CASE
         WHEN COALESCE(b.amount, 0) = 0 THEN 0
         ELSE ROUND((COALESCE(SUM(t.amount), 0) / b.amount) * 100, 1)
       END AS utilization_pct
     FROM categories c
     LEFT JOIN budgets b
       ON  b.category_id = c.id
       AND b.year  = $1
       AND b.month = $2
     LEFT JOIN transactions t
       ON  t.category_id = c.id
       AND EXTRACT(YEAR  FROM t.transaction_date) = $1
       AND EXTRACT(MONTH FROM t.transaction_date) = $2
     GROUP BY c.id, c.name, c.color, b.amount
     ORDER BY c.name`,
    [year, month]
  );
  return rows;
}

export async function upsertBudget(input: CreateBudgetInput): Promise<BudgetComparison> {
  const { rows } = await pool.query(
    `INSERT INTO budgets (category_id, year, month, amount, updated_at)
     VALUES ($1, $2, $3, $4, NOW())
     ON CONFLICT (category_id, year, month)
     DO UPDATE SET amount = EXCLUDED.amount, updated_at = NOW()
     RETURNING *`,
    [input.category_id, input.year, input.month, input.amount]
  );
  return rows[0];
}
