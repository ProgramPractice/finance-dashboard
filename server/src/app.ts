import express from 'express';
import cors from 'cors';
import { transactionsRouter } from './routes/transactions';
import { spendingRouter } from './routes/spending';
import { budgetsRouter } from './routes/budgets';
import { errorHandler } from './middleware/errorHandler';

export function createApp() {
  const app = express();

  app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }));
  app.use(express.json());

  app.use('/api/transactions', transactionsRouter);
  app.use('/api/spending', spendingRouter);
  app.use('/api/budgets', budgetsRouter);

  app.use(errorHandler);

  return app;
}
