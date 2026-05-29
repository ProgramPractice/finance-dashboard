import { Router } from 'express';
import { listTransactions, addTransaction } from '../controllers/transactions.controller';

export const transactionsRouter = Router();

transactionsRouter.get('/', listTransactions);
transactionsRouter.post('/', addTransaction);
