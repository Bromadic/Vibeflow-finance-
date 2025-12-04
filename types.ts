
export type TransactionType = 'EXPENSE' | 'INCOME' | 'TRANSFER';

export enum AccountType {
  CASH = 'CASH',
  SAVINGS = 'SAVINGS',
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
  WALLET = 'WALLET'
}

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: string;
  color?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  isCustom?: boolean;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  date: string; // ISO string
  merchant: string;
  categoryId: string;
  accountId: string;
  notes?: string;
  isRecurring?: boolean;
  receiptUrl?: string;
  source?: 'MANUAL' | 'SMS' | 'IMPORT' | 'AI_SCAN';
}

export interface RecurringExpense {
  id: string;
  merchant: string;
  amount: number;
  frequency: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY' | 'YEARLY';
  nextDueDate: string;
  categoryId: string;
  accountId: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  limit: number;
  spent: number;
  period: 'MONTHLY';
}

export type BackupFrequency = 'OFF' | 'HOURLY' | '12H' | 'DAILY';

export interface Currency {
  code: string;
  symbol: string;
  name: string;
}

// AI Response Type
export interface ParsedReceipt {
  merchant?: string;
  amount?: number;
  date?: string;
  categoryGuess?: string;
  summary?: string;
}

// Gamification Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  condition: string;
}

export interface UserGamification {
  enabled: boolean;
  currentStreak: number;
  lastActiveDate: string | null; // ISO Date string
  totalPoints: number;
  earnedBadges: string[]; // Badge IDs
}

export interface UserProfile {
  name: string;
  avatar: string; // URL or Emoji char or Gradient ID
  type: 'IMAGE' | 'EMOJI';
  gradient?: string;
}
