import { pool } from '../db/pool';
import { Category } from '../types';

export async function getCategoryIds(): Promise<number[]> {
  const { rows } = await pool.query<Pick<Category, 'id'>>('SELECT id FROM categories');
  return rows.map((r) => r.id);
}
