import { pool } from '../db/pool';
import { CategorySpend } from '../types';

export async function getSpendingByCategory(
  year: number,
  month: number
): Promise<CategorySpend[]> {
  const { rows } = await pool.query<CategorySpend>(
    `SELECT
       c.id    AS category_id,
       c.name  AS category_name,
       c.color AS category_color,
       COALESCE(SUM(t.amount), 0)::text AS total_spent
     FROM categories c
     LEFT JOIN transactions t
       ON  t.category_id = c.id
       AND EXTRACT(YEAR  FROM t.transaction_date) = $1
       AND EXTRACT(MONTH FROM t.transaction_date) = $2
     GROUP BY c.id, c.name, c.color
     ORDER BY COALESCE(SUM(t.amount), 0) DESC`,
    [year, month]
  );
  return rows;
}
