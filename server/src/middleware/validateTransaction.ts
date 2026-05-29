import { Request, Response, NextFunction } from 'express';
import { getCategoryIds } from '../queries/categories.queries';

export async function validateTransactionBody(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const { category_id, description, amount, transaction_date } = req.body ?? {};

  if (typeof description !== 'string' || description.trim().length === 0) {
    res.status(400).json({ data: null, error: 'description must be a non-empty string' });
    return;
  }

  if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) {
    res.status(400).json({ data: null, error: 'amount must be a positive number' });
    return;
  }

  if (!transaction_date || typeof transaction_date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(transaction_date)) {
    res.status(400).json({ data: null, error: 'transaction_date must be a date string in YYYY-MM-DD format' });
    return;
  }

  if (typeof category_id !== 'number' || !Number.isInteger(category_id)) {
    res.status(400).json({ data: null, error: 'category_id must be an integer' });
    return;
  }

  const validIds = await getCategoryIds();
  if (!validIds.includes(category_id)) {
    res.status(400).json({
      data: null,
      error: `category_id must be one of: ${validIds.join(', ')}`,
    });
    return;
  }

  next();
}
