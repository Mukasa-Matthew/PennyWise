// Frontend-only demonstration data. Replace this module with API responses later.
export const dashboardSummaryDemo = {
  totalSaved: 10170000,
  activeGoals: 3,
  monthlySaved: 1240000,
  completedGoals: 2,
}

export const savingsActivityDemo = [
  { month: 'May', saved: 540000 },
  { month: 'Jun', saved: 760000 },
  { month: 'Jul', saved: 680000 },
  { month: 'Aug', saved: 920000 },
  { month: 'Sep', saved: 1080000 },
  { month: 'Oct', saved: 1240000 },
]

export const savingsGoalsDemo = [
  { id: 1, name: 'Laptop', description: 'A reliable setup for work and creative projects.', target: 3500000, saved: 2450000, progress: 70, targetDate: 'March 15, 2027', createdDate: 'June 12, 2026', status: 'On track', icon: 'L' },
  { id: 2, name: 'Emergency Fund', description: 'Six months of essential living expenses.', target: 12000000, saved: 6240000, progress: 52, targetDate: 'August 30, 2027', createdDate: 'January 8, 2026', status: 'In progress', icon: 'E' },
  { id: 3, name: 'Vacation', description: 'A relaxing coastal trip at the end of the year.', target: 4000000, saved: 1480000, progress: 37, targetDate: 'December 10, 2027', createdDate: 'August 21, 2026', status: 'In progress', icon: 'V' },
]

export const recentTransactionsDemo = [
  { id: 1, goalId: 2, description: 'Monthly contribution', type: 'Deposit', goal: 'Emergency Fund', date: 'Oct 4, 2026', amount: 500000, method: 'MTN MoMo', reference: 'PW-10482', status: 'Successful' },
  { id: 2, goalId: 1, description: 'Weekly savings', type: 'Deposit', goal: 'Laptop', date: 'Oct 3, 2026', amount: 120000, method: 'Bank transfer', reference: 'PW-10467', status: 'Successful' },
  { id: 3, goalId: 3, description: 'Extra contribution', type: 'Deposit', goal: 'Vacation', date: 'Oct 2, 2026', amount: 200000, method: 'Airtel Money', reference: 'PW-10451', status: 'Pending' },
  { id: 4, goalId: 1, description: 'Goal expense', type: 'Withdrawal', goal: 'Laptop', date: 'Oct 1, 2026', amount: 80000, method: 'Bank transfer', reference: 'PW-10439', status: 'Successful' },
  { id: 5, goalId: 2, description: 'Weekly savings', type: 'Deposit', goal: 'Emergency Fund', date: 'Sep 28, 2026', amount: 150000, method: 'MTN MoMo', reference: 'PW-10412', status: 'Failed' },
  { id: 6, goalId: 3, description: 'Trip booking', type: 'Withdrawal', goal: 'Vacation', date: 'Sep 21, 2026', amount: 300000, method: 'Bank transfer', reference: 'PW-10388', status: 'Pending' },
  { id: 7, goalId: 2, description: 'Monthly contribution', type: 'Deposit', goal: 'Emergency Fund', date: 'Sep 15, 2026', amount: 400000, method: 'MTN MoMo', reference: 'PW-10342', status: 'Successful' },
]
