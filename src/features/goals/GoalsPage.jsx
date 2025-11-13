import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
// Corrected paths relative to src/features/goals/GoalsPage.jsx
import { useStore } from '../../store/useStore.js';
import { ClayWrapper } from '../../components/ui/ClayWrapper.jsx';
import { GoalCard } from '../../components/common/GoalCard.jsx';
import { Plus } from 'lucide-react';
// *** ADDED THIS IMPORT ***
import { formatCurrency } from '../../lib/utils.js';

export const GoalsPage = () => {
  const { goals, addGoal, deleteGoal, getMonthlyNetSavings, transactions } = useStore();
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  // Ensure monthlyNetSavings updates when transactions change
  const monthlyNetSavings = useMemo(() => {
     const savings = getMonthlyNetSavings();
     // Ensure savings is a finite number, default to 1 otherwise
     return typeof savings === 'number' && isFinite(savings) && savings > 0 ? savings : 1;
  }, [getMonthlyNetSavings, transactions]); // Depend on transactions


  const onAddGoal = (data) => {
    // Validation is handled by react-hook-form
    addGoal({
      name: data.name,
      targetAmount: data.targetAmount, // Already a number due to valueAsNumber
    });
    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Financial Goals</h1>

      <ClayWrapper title="Add New Goal">
        {/* Added noValidate */}
        <form onSubmit={handleSubmit(onAddGoal)} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start" noValidate>
          {/* Input 1: Name */}
          <div>
            <label htmlFor="goalName" className="sr-only">Goal Name</label>
            <input
              id="goalName"
              type="text"
              {...register('name', { required: "Goal name is required" })}
              placeholder="Goal Name (e.g., New Laptop)"
              className={`mt-1 block w-full bg-white dark:bg-gray-700 border ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3`} // Error styling
            />
             {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>
          {/* Input 2: Amount */}
          <div>
            <label htmlFor="goalAmount" className="sr-only">Target Amount</label>
            <input
              id="goalAmount"
              type="number"
              step="100" // Suggest increments of 100
              {...register('targetAmount', {
                  required: "Target amount is required",
                  valueAsNumber: true,
                  min: { value: 1, message: "Amount must be positive"}
              })}
              placeholder="Target Amount (₹)"
              className={`mt-1 block w-full bg-white dark:bg-gray-700 border ${errors.targetAmount ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'} rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3`} // Error styling
            />
            {errors.targetAmount && <p className="text-red-500 text-xs mt-1">{errors.targetAmount.message}</p>}
           </div>
          {/* Submit Button */}
          <motion.button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 mt-1 md:mt-1 self-start" // Align button top
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus className="h-5 w-5" /> Add Goal
          </motion.button>
        </form>
      </ClayWrapper>

      <ClayWrapper title="Your Progress" className="max-h-[60vh]">
         <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          Based on last month, you're saving ~<strong>{formatCurrency(monthlyNetSavings)}</strong> per month.
        </p>
        <div className="max-h-[calc(60vh - 100px)] overflow-y-auto pr-2 space-y-4"> {/* Adjusted max-height */}
          <AnimatePresence>
            {goals.length === 0 && (
              <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-gray-500 dark:text-gray-400 py-10">
                No goals yet. Add one to start tracking!
              </motion.div>
            )}
            {goals.map((goal, index) => (
              <GoalCard key={goal.id} goal={goal} index={index} monthlySavings={monthlyNetSavings} onDelete={() => deleteGoal(goal.id)} />
            ))}
          </AnimatePresence>
        </div>
      </ClayWrapper>
    </motion.div>
  );
};

// --- REMOVED ERRONEOUS COMMENT BLOCK ---

