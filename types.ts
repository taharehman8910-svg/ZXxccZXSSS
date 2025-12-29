
export enum Category {
  FOOD = 'Food & Dining',
  TRANSPORT = 'Transport',
  HOUSING = 'Housing & Utilities',
  ENTERTAINMENT = 'Entertainment',
  SHOPPING = 'Shopping',
  HEALTH = 'Health & Wellness',
  OTHER = 'Other'
}

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: Category;
  date: string;
}

export interface AIInsight {
  title: string;
  description: string;
  type: 'saving' | 'warning' | 'advice';
}

export interface SpendingAnalysis {
  insights: AIInsight[];
  summary: string;
}
