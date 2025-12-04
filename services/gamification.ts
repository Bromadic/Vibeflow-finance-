import { UserGamification, Transaction, Badge } from '../types';
import { BADGES } from '../constants';

export const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

export const isYesterday = (today: Date, checkDate: Date) => {
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  return isSameDay(yesterday, checkDate);
};

export const updateStreakOnLoad = (currentState: UserGamification): UserGamification => {
  if (!currentState.enabled || !currentState.lastActiveDate) return currentState;

  const today = new Date();
  const lastActive = new Date(currentState.lastActiveDate);

  // If last active was yesterday or today, streak is safe.
  // If last active was before yesterday, streak is broken.
  if (!isSameDay(today, lastActive) && !isYesterday(today, lastActive)) {
    return {
      ...currentState,
      currentStreak: 0
    };
  }
  return currentState;
};

export const processTransactionGamification = (
  currentState: UserGamification,
  newTransaction: Transaction,
  allTransactionsCount: number
): { newState: UserGamification; newBadges: Badge[] } => {
  if (!currentState.enabled) return { newState: currentState, newBadges: [] };

  const today = new Date();
  const txDate = new Date(newTransaction.date);
  
  // Only update streak if the transaction is for TODAY
  // (Adding past transactions shouldn't boost streak improperly)
  const isTxToday = isSameDay(today, txDate);

  let nextState = { ...currentState };
  let pointsToAdd = 0;

  // 1. Streak Logic
  if (isTxToday) {
    if (!nextState.lastActiveDate) {
      // First ever
      nextState.currentStreak = 1;
      nextState.lastActiveDate = today.toISOString();
      pointsToAdd += 10;
    } else {
      const lastActive = new Date(nextState.lastActiveDate);
      if (isYesterday(today, lastActive)) {
        // Continue streak
        nextState.currentStreak += 1;
        nextState.lastActiveDate = today.toISOString();
        pointsToAdd += 10;
        
        // Streak bonuses
        if (nextState.currentStreak === 7) pointsToAdd += 100;
        if (nextState.currentStreak === 30) pointsToAdd += 500;
      } else if (isSameDay(today, lastActive)) {
        // Already logged today, just add points for activity if you want, or cap it.
        // Let's cap daily login points to once per day, but maybe 1 pt per extra tx
        pointsToAdd += 1; 
      } else {
        // Streak broken (should have been reset by updateStreakOnLoad, but handle just in case)
        nextState.currentStreak = 1;
        nextState.lastActiveDate = today.toISOString();
        pointsToAdd += 10;
      }
    }
  }

  // 2. Badge Logic
  const newlyUnlocked: Badge[] = [];
  const earnedSet = new Set(nextState.earnedBadges);

  // First Step
  if (!earnedSet.has('first_step') && allTransactionsCount === 0) { // count is before this one is added
    earnedSet.add('first_step');
    newlyUnlocked.push(BADGES.find(b => b.id === 'first_step')!);
    pointsToAdd += 50;
  }

  // Week Warrior
  if (!earnedSet.has('week_warrior') && nextState.currentStreak >= 7) {
    earnedSet.add('week_warrior');
    newlyUnlocked.push(BADGES.find(b => b.id === 'week_warrior')!);
    pointsToAdd += 100;
  }

  // Month Master
  if (!earnedSet.has('month_master') && nextState.currentStreak >= 30) {
    earnedSet.add('month_master');
    newlyUnlocked.push(BADGES.find(b => b.id === 'month_master')!);
    pointsToAdd += 500;
  }

  // Early Bird
  if (!earnedSet.has('early_bird')) {
    const hour = txDate.getHours();
    if (hour < 8) {
      earnedSet.add('early_bird');
      newlyUnlocked.push(BADGES.find(b => b.id === 'early_bird')!);
      pointsToAdd += 50;
    }
  }

  // Night Owl
  if (!earnedSet.has('night_owl')) {
    const hour = txDate.getHours();
    if (hour >= 22) {
      earnedSet.add('night_owl');
      newlyUnlocked.push(BADGES.find(b => b.id === 'night_owl')!);
      pointsToAdd += 50;
    }
  }

  // Big Spender
  if (!earnedSet.has('big_spender') && Math.abs(newTransaction.amount) > 500) {
    earnedSet.add('big_spender');
    newlyUnlocked.push(BADGES.find(b => b.id === 'big_spender')!);
    pointsToAdd += 50;
  }

  nextState.earnedBadges = Array.from(earnedSet);
  nextState.totalPoints += pointsToAdd;

  return { newState: nextState, newBadges: newlyUnlocked };
};