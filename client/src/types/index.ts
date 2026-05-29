export interface Category {
  id: number;
  name: string;
  color: string;
}

export interface TransactionRow {
  id: number;
  category_id: number;
  description: string;
  amount: string;
  transaction_date: string;
  created_at: string;
  category_name: string;
  category_color: string;
}

export interface CreateTransactionInput {
  category_id: number;
  description: string;
  amount: number;
  transaction_date: string;
}

export interface CategorySpend {
  category_id: number;
  category_name: string;
  category_color: string;
  total_spent: string;
}

export interface BudgetComparison {
  category_id: number;
  category_name: string;
  category_color: string;
  budget_amount: string;
  actual_amount: string;
  variance: string;
  utilization_pct: number;
}

export interface CreateBudgetInput {
  category_id: number;
  year: number;
  month: number;
  amount: number;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

export interface MonthFilter {
  month: number;
  year: number;
}
