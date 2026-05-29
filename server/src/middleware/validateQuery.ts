import { Request, Response, NextFunction } from 'express';

export function requireMonthYear(req: Request, res: Response, next: NextFunction): void {
  const { month, year } = req.query;
  const m = Number(month);
  const y = Number(year);

  if (!month || !year || isNaN(m) || isNaN(y) || m < 1 || m > 12 || y < 2000) {
    res.status(400).json({ data: null, error: 'Valid month (1-12) and year are required' });
    return;
  }
  next();
}
