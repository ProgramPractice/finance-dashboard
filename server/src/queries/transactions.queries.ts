import { pool } from '../db/pool';
import { TransactionRow, CreateTransactionInput } from '../types';

export async function getTransactions(
  month: number | null,
  year: number | null,
  limit: number,
  offset: number
): Promise<TransactionRow[]> {
  const { rows } = await pool.query<TransactionRow>(
    `SELECT
       t.id, t.description, t.amount, t.transaction_date, t.created_at,
       c.id    AS category_id,
       c.name  AS category_name,
       c.color AS category_color
     FROM transactions t
     JOIN categories c ON c.id = t.category_id
     WHERE ($1::int IS NULL OR EXTRACT(YEAR  FROM t.transaction_date) = $1)
       AND ($2::int IS NULL OR EXTRACT(MONTH FROM t.transaction_date) = $2)
     ORDER BY t.transaction_date DESC
     LIMIT $3 OFFSET $4`,
    [year, month, limit, offset]
  );
  return rows;
}

export async function createTransaction(
  input: CreateTransactionInput
): Promise<TransactionRow> {
  const { rows } = await pool.query<TransactionRow>(
    `INSERT INTO transactions (category_id, description, amount, transaction_date)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [input.category_id, input.description, input.amount, input.transaction_date]
  );
  return rows[0];
}
