
import { Account, AccountType, Category, Transaction, RecurringExpense, Budget, Badge, UserGamification, UserProfile, Currency } from './types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Vibe User',
  avatar: 'https://picsum.photos/100/100',
  type: 'IMAGE'
};

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
  { code: 'IDR', symbol: 'Rp', name: 'Indonesian Rupiah' },
  { code: 'MYR', symbol: 'RM', name: 'Malaysian Ringgit' },
  { code: 'THB', symbol: '฿', name: 'Thai Baht' },
  { code: 'PHP', symbol: '₱', name: 'Philippine Peso' },
  { code: 'VND', symbol: '₫', name: 'Vietnamese Dong' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
  { code: 'HKD', symbol: 'HK$', name: 'Hong Kong Dollar' },
  { code: 'TWD', symbol: 'NT$', name: 'New Taiwan Dollar' },
  { code: 'KRW', symbol: '₩', name: 'South Korean Won' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  { code: 'NZD', symbol: 'NZ$', name: 'New Zealand Dollar' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc' },
  { code: 'SEK', symbol: 'kr', name: 'Swedish Krona' },
  { code: 'NOK', symbol: 'kr', name: 'Norwegian Krone' },
  { code: 'DKK', symbol: 'kr', name: 'Danish Krone' },
  { code: 'PLN', symbol: 'zł', name: 'Polish Złoty' },
  { code: 'CZK', symbol: 'Kč', name: 'Czech Koruna' },
  { code: 'HUF', symbol: 'Ft', name: 'Hungarian Forint' },
  { code: 'BRL', symbol: 'R$', name: 'Brazilian Real' },
  { code: 'MXN', symbol: '$', name: 'Mexican Peso' },
  { code: 'CLP', symbol: '$', name: 'Chilean Peso' },
  { code: 'COP', symbol: '$', name: 'Colombian Peso' },
  { code: 'ARS', symbol: '$', name: 'Argentine Peso' },
  { code: 'PEN', symbol: 'S/', name: 'Peruvian Sol' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand' },
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
  { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
  { code: 'EGP', symbol: 'E£', name: 'Egyptian Pound' },
  { code: 'SAR', symbol: '﷼', name: 'Saudi Riyal' },
  { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
  { code: 'TRY', symbol: '₺', name: 'Turkish Lira' },
  { code: 'RUB', symbol: '₽', name: 'Russian Ruble' },
  { code: 'ILS', symbol: '₪', name: 'Israeli New Shekel' },
  { code: 'PKR', symbol: 'Rs', name: 'Pakistani Rupee' },
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka' },
  { code: 'LKR', symbol: 'Rs', name: 'Sri Lankan Rupee' },
  { code: 'KWD', symbol: 'KD', name: 'Kuwaiti Dinar' },
  { code: 'UAH', symbol: '₴', name: 'Ukrainian Hryvnia' }
];

export const INITIAL_ACCOUNTS: Account[] = [
  { id: '1', name: 'Main Checking', type: AccountType.DEBIT, balance: 2450.50, currency: 'USD', color: '#06B6D4' }, // Cyan Neon
  { id: '2', name: 'Amex Gold', type: AccountType.CREDIT, balance: -450.20, currency: 'USD', color: '#D946EF' }, // Fuchsia Neon
  { id: '3', name: 'Cash Wallet', type: AccountType.CASH, balance: 120.00, currency: 'USD', color: '#10B981' }, // Emerald Neon
];

export const CATEGORIES: Category[] = [
  { id: 'cat_food', name: '🍔 Dining', icon: 'Utensils', color: '#F87171' },
  { id: 'cat_groceries', name: '🛒 Groceries', icon: 'ShoppingCart', color: '#34D399' },
  { id: 'cat_transport', name: '🚕 Transport', icon: 'Car', color: '#60A5FA' },
  { id: 'cat_utilities', name: '⚡ Utilities', icon: 'Zap', color: '#FBBF24' },
  { id: 'cat_entertainment', name: '🎬 Fun', icon: 'Film', color: '#A78BFA' },
  { id: 'cat_shopping', name: '🛍️ Shopping', icon: 'ShoppingBag', color: '#F472B6' },
  { id: 'cat_health', name: '❤️ Health', icon: 'HeartPulse', color: '#EF4444' },
  { id: 'cat_travel', name: '✈️ Travel', icon: 'Plane', color: '#0EA5E9' },
  { id: 'cat_education', name: '🎓 Education', icon: 'GraduationCap', color: '#8B5CF6' },
  { id: 'cat_pets', name: '🐾 Pets', icon: 'Cat', color: '#FB923C' },
  { id: 'cat_misc', name: '📦 Misc', icon: 'MoreHorizontal', color: '#9CA3AF' },
  { id: 'cat_income', name: '💰 Income', icon: 'DollarSign', color: '#10B981' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', amount: 12.50, type: 'EXPENSE', date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), merchant: 'Starbucks', categoryId: 'cat_food', accountId: '1', source: 'MANUAL' },
  { id: 't2', amount: 45.00, type: 'EXPENSE', date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), merchant: 'Trader Joes', categoryId: 'cat_groceries', accountId: '2', source: 'MANUAL' },
  { id: 't3', amount: 15.00, type: 'EXPENSE', date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), merchant: 'Uber', categoryId: 'cat_transport', accountId: '2', source: 'SMS' },
  { id: 't4', amount: 2500.00, type: 'INCOME', date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), merchant: 'Salary', categoryId: 'cat_income', accountId: '1', source: 'IMPORT' },
];

export const MOCK_RECURRING: RecurringExpense[] = [
  { id: 'r1', merchant: 'Netflix', amount: 15.99, frequency: 'MONTHLY', nextDueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(), categoryId: 'cat_entertainment', accountId: '2' },
  { id: 'r2', merchant: 'Rent', amount: 1200.00, frequency: 'MONTHLY', nextDueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 12).toISOString(), categoryId: 'cat_utilities', accountId: '1' },
];

export const MOCK_BUDGETS: Budget[] = [
  { id: 'b1', categoryId: 'cat_food', limit: 500, spent: 350, period: 'MONTHLY' },
  { id: 'b2', categoryId: 'cat_transport', limit: 200, spent: 45, period: 'MONTHLY' },
];

export const BADGES: Badge[] = [
  { id: 'first_step', name: 'First Step', description: 'Log your first transaction', icon: 'Footprints', condition: '1 transaction' },
  { id: 'week_warrior', name: 'Week Warrior', description: '7-day active streak', icon: 'Flame', condition: '7 day streak' },
  { id: 'month_master', name: 'Month Master', description: '30-day active streak', icon: 'Crown', condition: '30 day streak' },
  { id: 'early_bird', name: 'Early Bird', description: 'Log an expense before 8 AM', icon: 'Sunrise', condition: 'Tx < 8AM' },
  { id: 'night_owl', name: 'Night Owl', description: 'Log an expense after 10 PM', icon: 'Moon', condition: 'Tx > 10PM' },
  { id: 'big_spender', name: 'Big Spender', description: 'Log a transaction over $500', icon: 'Gem', condition: 'Tx > $500' },
];

export const INITIAL_GAMIFICATION_STATE: UserGamification = {
  enabled: true,
  currentStreak: 0,
  lastActiveDate: null,
  totalPoints: 0,
  earnedBadges: [],
};
