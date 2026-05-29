import { Request, Response, NextFunction } from 'express';
import { getTransactions, createTransaction } from '../queries/transactions.queries';
import { CreateTransactionInput } from '../types';

export async function listTransactions(req: Request, res: Response, next: NextFunction) {
  try {
    const month = req.query.month ? Number(req.query.month) : null;
    const year = req.query.year ? Number(req.query.year) : null;
    const limit = Math.min(Number(req.query.limit) || 20, 100);
    const offset = Number(req.query.offset) || 0;

    const data = await getTransactions(month, year, limit, offset);
    res.json({ data, error: null });
  } catch (err) {
    next(err);
  }
}

export async function addTransaction(req: Request, res: Response, next: NextFunction) {
  try {
    const input = req.body as CreateTransactionInput;

    if (!input.category_id || !input.description || !input.amount || !input.transaction_date) {
      res.status(400).json({ data: null, error: 'category_id, description, amount, and transaction_date are required' });
      return;
    }
    if (input.amount <= 0) {
      res.status(400).json({ data: null, error: 'amount must be positive' });
      return;
    }

    const data = await createTransaction(input);
    res.status(201).json({ data, error: null });
  } catch (err) {
    next(err);
  }
}
