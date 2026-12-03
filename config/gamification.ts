export const gamificationConfig = {
  streak: {
    minimumFocusMinutes: 20,
    monthlyFreezes: 2,
  },
  coins: {
    focusSession: 10,
    taskCompleted: 5,
    passingQuiz: 20,
    passingFeynman: 15,
    maxFocusRewardsPerDay: 12,
    maxTaskRewardsPerDay: 10,
    maxQuizRewardsPerDay: 3,
    maxFeynmanRewardsPerDay: 3,
    minimumSessionCompletionPercent: 80,
  },
  streakBonuses: [
    { days: 3, coins: 30 },
    { days: 7, coins: 100 },
    { days: 30, coins: 500 },
    { days: 100, coins: 2000 },
  ],
  aiDailyRequestLimit: 30,
} as const;
