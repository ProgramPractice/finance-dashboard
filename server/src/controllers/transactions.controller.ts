import { Request, Response, NextFunction } from 'express';
import { getTransactions, createTransaction } from '../queries/transactions.queries';
import { CreateTransactionInput } from '../types';

export async function listTransactions(req: Request, res: Response, next: NextFunction) {
  try {
    const rawMonth = Number(req.query.month);
    const rawYear = Number(req.query.year);
    const rawLimit = Number(req.query.limit);
    const rawOffset = Number(req.query.offset);

    const month = req.query.month && !isNaN(rawMonth) ? rawMonth : null;
    const year = req.query.year && !isNaN(rawYear) ? rawYear : null;
    const limit = Math.min(!isNaN(rawLimit) && rawLimit > 0 ? rawLimit : 20, 100);
    const offset = !isNaN(rawOffset) && rawOffset >= 0 ? rawOffset : 0;

    const data = await getTransactions(month, year, limit, offset);
    res.json({ data, error: null });
  } catch (err) {
    next(err);
  }
}

export async function addTransaction(req: Request, res: Response, next: NextFunction) {
  try {
    const input = req.body as CreateTransactionInput;
    const data = await createTransaction(input);
    res.status(201).json({ data, error: null });
  } catch (err) {
    next(err);
  }
}
