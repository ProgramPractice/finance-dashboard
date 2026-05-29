import { Request, Response, NextFunction } from 'express';
import { getBudgetsWithActual, upsertBudget } from '../queries/budgets.queries';
import { CreateBudgetInput } from '../types';

export async function listBudgets(req: Request, res: Response, next: NextFunction) {
  try {
    const month = Number(req.query.month);
    const year = Number(req.query.year);
    const data = await getBudgetsWithActual(year, month);
    res.json({ data, error: null });
  } catch (err) {
    next(err);
  }
}

export async function saveBudget(req: Request, res: Response, next: NextFunction) {
  try {
    const input = req.body as CreateBudgetInput;

    if (!input.category_id || !input.year || !input.month || input.amount === undefined) {
      res.status(400).json({ data: null, error: 'category_id, year, month, and amount are required' });
      return;
    }
    if (input.amount < 0) {
      res.status(400).json({ data: null, error: 'amount must be non-negative' });
      return;
    }

    const data = await upsertBudget(input);
    res.status(200).json({ data, error: null });
  } catch (err) {
    next(err);
  }
}
