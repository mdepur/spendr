export const accountData = {
  name: "Manoj Kumar",
  accountNumber: "****4821",
  balance: 24830.52,
  availableBalance: 23100.0,
  monthlyIncome: 12500.0,
  monthlySpend: 4320.75,
};

export const transactions = [
  { id: 1, merchant: "Whole Foods Market", category: "Groceries", amount: -127.43, date: "Apr 2", icon: "🛒" },
  { id: 2, merchant: "Netflix", category: "Entertainment", amount: -15.99, date: "Apr 1", icon: "🎬" },
  { id: 3, merchant: "Salary Deposit", category: "Income", amount: 6250.0, date: "Mar 31", icon: "💼" },
  { id: 4, merchant: "Uber", category: "Transport", amount: -23.5, date: "Mar 30", icon: "🚗" },
  { id: 5, merchant: "Starbucks", category: "Food & Drink", amount: -8.75, date: "Mar 29", icon: "☕" },
  { id: 6, merchant: "Amazon", category: "Shopping", amount: -89.99, date: "Mar 28", icon: "📦" },
];

export const portfolioData = {
  totalValue: 87432.18,
  dayChange: +1243.5,
  dayChangePercent: +1.44,
  holdings: [
    { symbol: "AAPL", name: "Apple Inc.", shares: 24, price: 189.3, value: 4543.2, change: +2.1 },
    { symbol: "MSFT", name: "Microsoft Corp.", shares: 15, price: 378.85, value: 5682.75, change: +1.8 },
    { symbol: "NVDA", name: "NVIDIA Corp.", shares: 10, price: 875.4, value: 8754.0, change: +3.2 },
    { symbol: "VOO", name: "Vanguard S&P 500", shares: 52, price: 487.2, value: 25334.4, change: +0.9 },
    { symbol: "BTC", name: "Bitcoin", shares: 0.42, price: 68200.0, value: 28644.0, change: -1.2 },
  ],
};

export const p2pPayments = [
  { id: 1, name: "Priya Sharma", handle: "@priya.s", avatar: "PS", amount: -2500, date: "Apr 2", note: "Rent split", color: "#6366f1" },
  { id: 2, name: "Rahul Mehta", handle: "@rahulmehta", avatar: "RM", amount: +850, date: "Mar 31", note: "Dinner repay", color: "#8b5cf6" },
  { id: 3, name: "Ananya Iyer", handle: "@ananya.i", avatar: "AI", amount: -320, date: "Mar 28", note: "Concert tickets", color: "#ec4899" },
  { id: 4, name: "Vikram Nair", handle: "@vikram_n", avatar: "VN", amount: +1200, date: "Mar 25", note: "Freelance project", color: "#14b8a6" },
  { id: 5, name: "Deepa Rao", handle: "@deeparao", avatar: "DR", amount: -450, date: "Mar 22", note: "Weekend trip", color: "#f59e0b" },
];

export const contacts = [
  { id: 1, name: "Priya Sharma", handle: "@priya.s", avatar: "PS", color: "#6366f1" },
  { id: 2, name: "Rahul Mehta", handle: "@rahulmehta", avatar: "RM", color: "#8b5cf6" },
  { id: 3, name: "Ananya Iyer", handle: "@ananya.i", avatar: "AI", color: "#ec4899" },
  { id: 4, name: "Vikram Nair", handle: "@vikram_n", avatar: "VN", color: "#14b8a6" },
  { id: 5, name: "Deepa Rao", handle: "@deeparao", avatar: "DR", color: "#f59e0b" },
  { id: 6, name: "Karan Patel", handle: "@karan.p", avatar: "KP", color: "#3b82f6" },
];
