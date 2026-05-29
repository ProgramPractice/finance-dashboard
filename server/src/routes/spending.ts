import { Router } from 'express';
import { requireMonthYear } from '../middleware/validateQuery';
import { spendingByCategory } from '../controllers/spending.controller';

export const spendingRouter = Router();

spendingRouter.get('/by-category', requireMonthYear, spendingByCategory);
