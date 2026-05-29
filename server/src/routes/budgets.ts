import { Router } from 'express';
import { requireMonthYear } from '../middleware/validateQuery';
import { listBudgets, saveBudget } from '../controllers/budgets.controller';

export const budgetsRouter = Router();

budgetsRouter.get('/', requireMonthYear, listBudgets);
budgetsRouter.post('/', saveBudget);
