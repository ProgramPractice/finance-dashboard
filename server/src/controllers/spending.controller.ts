import { Request, Response, NextFunction } from 'express';
import { getSpendingByCategory } from '../queries/spending.queries';

export async function spendingByCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const month = Number(req.query.month);
    const year = Number(req.query.year);
    const data = await getSpendingByCategory(year, month);
    res.json({ data, error: null });
  } catch (err) {
    next(err);
  }
}
