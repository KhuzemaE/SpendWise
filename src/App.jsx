import React, { useEffect } from "react";
import { useStore } from "./store/useStore.js";
import { motion, AnimatePresence } from "framer-motion";

// Layout & UI
import { FloatingNav } from "./components/layout/FloatingNav.jsx";
import { AddTransactionFAB } from "./components/layout/AddTransactionFAB.jsx";
import { ThemeToggle } from "./components/ui/ThemeToggle.jsx";
import { TransactionModal } from "./features/transactions/TransactionModal.jsx";

// Pages
import { LandingPage } from "./features/landing/LandingPage.jsx";
import { Dashboard } from "./features/dashboard/Dashboard.jsx";
import { Transactions } from "./features/transactions/Transactions.jsx";
import { Analytics } from "./features/analytics/Analytics.jsx";
import { GoalsPage } from "./features/goals/GoalsPage.jsx";
import { SubscriptionsPage } from "./features/subscriptions/SubscriptionsPage.jsx";
import { FilterView } from './features/filters/FilterView.jsx';
import { SettingsPage } from "./features/settings/SettingsPage.jsx";
import { LoginPage } from "./features/auth/LoginPage.jsx";
import { AdminPage } from "./features/admin/AdminPage.jsx";

// Icon
import { PiggyBank } from "lucide-react";

export default function App() {
  const {
    activePage,
    theme,
    isModalOpen,
    fetchTransactions,
    fetchGoals,
    fetchSubscriptions,
    isLoggedIn,
    isLanding,
    setLanding,
  } = useStore();

  // --- TEMP: Assume all logged-in users are admin for now
  const isAdmin = isLoggedIn && true;

  // ✅ Handle theme toggle safely
  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // ✅ Fetch data only when logged in
  useEffect(() => {
    if (isLoggedIn) {
      fetchTransactions();
      fetchGoals();
      fetchSubscriptions();
    }
  }, [isLoggedIn, fetchTransactions, fetchGoals, fetchSubscriptions]);

  // ✅ Render correct page content
  const renderPage = () => {
    if (isAdmin && activePage === "admin") {
      return <AdminPage />;
    }

    switch (activePage) {
      case "dashboard":
        return <Dashboard />;
      case "transactions":
        return <Transactions />;
      case "analytics":
        return <Analytics />;
      case "goals":
        return <GoalsPage />;
      case "subscriptions":
        return <SubscriptionsPage />;
      case 'filters': 
        return <FilterView />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  // ✅ 1️⃣ Landing Page first
  if (isLanding) {
    return <LandingPage setLanding={setLanding} />;
  }

  // ✅ 2️⃣ Show Login if not logged in
  if (!isLoggedIn) {
    return <LoginPage />;
  }

  // ✅ 3️⃣ Render main app after login
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <FloatingNav isAdmin={isAdmin} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="md:hidden flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 shadow-md">
          <div className="flex items-center">
            <PiggyBank className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-gray-800 dark:text-white">
              FinTrack
            </span>
          </div>
          <ThemeToggle />
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            {React.cloneElement(renderPage(), { key: activePage })}
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {!isModalOpen && <AddTransactionFAB />}
      </AnimatePresence>

      <AnimatePresence>
        {isModalOpen && <TransactionModal />}
      </AnimatePresence>
    </div>
  );
}
