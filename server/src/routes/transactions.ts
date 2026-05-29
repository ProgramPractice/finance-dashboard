import { Router } from 'express';
import { listTransactions, addTransaction } from '../controllers/transactions.controller';
import { validateTransactionBody } from '../middleware/validateTransaction';

export const transactionsRouter = Router();

transactionsRouter.get('/', listTransactions);
transactionsRouter.post('/', validateTransactionBody, addTransaction);
