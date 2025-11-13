import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore.js';
import { ClayWrapper } from '../../components/ui/ClayWrapper.jsx';
import { AnimatedStatCard } from '../../components/ui/AnimatedStatCard.jsx';
import { BudgetBar } from '../../components/common/BudgetBar.jsx';
import { TransactionItem } from '../../components/common/TransactionItem.jsx';
import GridMotion from '../../components/backgrounds/GridMotion.jsx';
// --- REMOVED unused imports ---
// import { formatCurrency } from '../../lib/utils.js';
// import { PiggyBank, Briefcase, Target, Utensils } from 'lucide-react';
// --- END REMOVED ---

export const Dashboard = () => {
  const transactions = useStore(state => state.transactions);
  const budgetsRaw = useStore(state => state.budgets);
  // REMOVED goals import - wasn't used here except for background
  const getSummary = useStore(state => state.getSummary);
  const getBudgetSummary = useStore(state => state.getBudgetSummary);
  const theme = useStore(state => state.theme);

  const { totalIncome, totalExpenses, netSavings } = useMemo(() => getSummary(), [getSummary, transactions]);
  const budgets = useMemo(() => getBudgetSummary(), [getBudgetSummary, transactions, budgetsRaw]);
  const recentTransactions = useMemo(() => transactions.slice(0, 5), [transactions]);

   // --- REMOVED gridItems definition ---

  // Background color based on theme
  const gridGradientColor = theme === 'dark' ? 'rgba(17, 24, 39, 0.8)' : 'rgba(243, 244, 246, 0.8)'; // Adjusted colors for overlay effect

  return (
    // Make the main container relative to position the background
    <div className="relative w-full h-full">
      {/* GridMotion Background - Now renders EMPTY cells */}
      {/* --- REMOVED items prop --- */}
      <GridMotion gradientColor={gridGradientColor} />

      {/* Dashboard Content - positioned above background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="relative z-10 space-y-6" // Ensures content is above background (z-0)
      >
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">SpendWise</h1>

        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Using ClayWrapper for consistent styling */}
          <ClayWrapper title="" className="p-0 overflow-hidden">
             <AnimatedStatCard label="Total Income" value={totalIncome} color="text-green-500" />
          </ClayWrapper>
           <ClayWrapper title="" className="p-0 overflow-hidden">
             <AnimatedStatCard label="Total Expenses" value={totalExpenses} color="text-red-500" />
           </ClayWrapper>
           <ClayWrapper title="" className="p-0 overflow-hidden">
            <AnimatedStatCard label="Net Savings" value={netSavings} color={netSavings >= 0 ? 'text-blue-500' : 'text-red-500'} />
           </ClayWrapper>
        </div>

        {/* Budget & Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
           {/* Add background opacity/blur for better readability over the animation */}
          <ClayWrapper title="Budget Monitor" className="h-[450px] bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <div className="space-y-4 pt-2">
              {budgets.map(budget => (
                <BudgetBar key={budget.id} budget={budget} />
              ))}
            </div>
          </ClayWrapper>

          <ClayWrapper title="Recent Transactions" className="h-[450px] bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <div className="space-y-3 overflow-y-auto h-[calc(450px-4rem)] pr-1"> {/* Adjusted height and added padding right */}
              <AnimatePresence>
                {recentTransactions.map((t, index) => (
                  <TransactionItem key={t.id} transaction={t} index={index} isCardDeck={true} />
                ))}
                 {recentTransactions.length === 0 && (
                     <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1}} className="text-center text-gray-500 dark:text-gray-400 py-10">
                         No recent transactions.
                     </motion.div>
                 )}
              </AnimatePresence>
            </div>
          </ClayWrapper>
        </div>
      </motion.div>
    </div>
  );
};

