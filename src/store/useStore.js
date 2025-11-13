import { create } from "zustand";
import api from "../lib/api"; // Import our new api helper

export const useStore = create((set, get) => ({
  // --- APP FLOW STATE (NEW) ---
  isLanding: true, // Show landing page first
  isLoggedIn: false, // Controlled after login
  setLanding: (value) => set({ isLanding: value }),
  setLoggedIn: (value) => set({ isLoggedIn: value }),

  // --- STATE ---
  transactions: [],
  budgets: [
    { id: "b1", category: "Food", allocated: 10000 },
    { id: "b2", category: "Transport", allocated: 5000 },
    { id: "b3", category: "Shopping", allocated: 7500 },
    { id: "b4", category: "Health", allocated: 3000 },
  ],
  goals: [],
  subscriptions: [],
  activePage: "dashboard",
  theme: "dark",
  isNavOpen: false,
  isModalOpen: false,

  // --- ASYNC ACTIONS ---

  // Transactions
  fetchTransactions: async () => {
    try {
      const response = await api.get("/transactions");
      const data = response.data.map((t) => ({ ...t, id: t._id }));
      set({ transactions: data });
    } catch (err) {
      console.error("Error fetching transactions:", err);
    }
  },
  addTransaction: async (transaction) => {
    try {
      const response = await api.post("/transactions", transaction);
      const newTransaction = { ...response.data, id: response.data._id };
      set((state) => ({
        transactions: [newTransaction, ...state.transactions],
      }));
    } catch (err) {
      console.error("Error adding transaction:", err);
    }
  },
  deleteTransaction: async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id),
      }));
    } catch (err) {
      console.error("Error deleting transaction:", err);
    }
  },

  // Goals
  fetchGoals: async () => {
    try {
      const response = await api.get("/goals");
      const data = response.data.map((g) => ({ ...g, id: g._id }));
      set({ goals: data });
    } catch (err) {
      console.error("Error fetching goals:", err);
    }
  },
  addGoal: async (goal) => {
    try {
      const response = await api.post("/goals", goal);
      const newGoal = { ...response.data, id: response.data._id };
      set((state) => ({
        goals: [newGoal, ...state.goals],
      }));
    } catch (err) {
      console.error("Error adding goal:", err);
    }
  },
  deleteGoal: async (id) => {
    try {
      await api.delete(`/goals/${id}`);
      set((state) => ({
        goals: state.goals.filter((g) => g.id !== id),
      }));
    } catch (err) {
      console.error("Error deleting goal:", err);
    }
  },

  // Subscriptions
  fetchSubscriptions: async () => {
    try {
      const response = await api.get("/subscriptions");
      const data = response.data.map((s) => ({ ...s, id: s._id }));
      set({ subscriptions: data });
    } catch (err) {
      console.error("Error fetching subscriptions:", err);
    }
  },
  addSubscription: async (sub) => {
    try {
      const response = await api.post("/subscriptions", sub);
      const newSub = { ...response.data, id: response.data._id };
      set((state) => ({
        subscriptions: [newSub, ...state.subscriptions],
      }));
    } catch (err) {
      console.error("Error adding subscription:", err);
    }
  },
  deleteSubscription: async (id) => {
    try {
      await api.delete(`/subscriptions/${id}`);
      set((state) => ({
        subscriptions: state.subscriptions.filter((s) => s.id !== id),
      }));
    } catch (err) {
      console.error("Error deleting subscription:", err);
    }
  },

  // --- SYNC ACTIONS ---
  setActivePage: (page) => set({ activePage: page, isNavOpen: false }),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    })),
  toggleNav: () => set((state) => ({ isNavOpen: !state.isNavOpen })),
  openModal: () => set({ isModalOpen: true }),
  closeModal: () => set({ isModalOpen: false }),

  // --- SELECTORS ---
  getSummary: () => {
    const { transactions } = get();
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);
    return {
      totalIncome,
      totalExpenses,
      netSavings: totalIncome - totalExpenses,
    };
  },

  getMonthlyNetSavings: () => {
    const { transactions } = get();
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    const recentTransactions = transactions.filter(
      (t) => new Date(t.date) > oneMonthAgo
    );
    const totalIncome = recentTransactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = recentTransactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);
    return Math.max(1, totalIncome - totalExpenses);
  },

  getBudgetSummary: () => {
    const { budgets, transactions } = get();
    return budgets.map((budget) => {
      const spent = transactions
        .filter(
          (t) => t.type === "expense" && t.category === budget.category
        )
        .reduce((acc, t) => acc + t.amount, 0);
      return {
        ...budget,
        spent,
        remaining: budget.allocated - spent,
        percentage: (spent / budget.allocated) * 100,
      };
    });
  },

  getSubscriptionSummary: () => {
    const { subscriptions } = get();
    return subscriptions.reduce((acc, s) => acc + s.amount, 0);
  },
}));
