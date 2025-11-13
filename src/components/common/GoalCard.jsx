import React from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

export const GoalCard = ({ goal, index, monthlySavings, onDelete }) => {
  const progressPercent = (goal.savedAmount / goal.targetAmount) * 100;
  const remainingAmount = goal.targetAmount - goal.savedAmount;
  const monthsLeft = Math.max(0, remainingAmount / monthlySavings);
  
  const formattedTime = monthsLeft > 0 && isFinite(monthsLeft)
    ? `${monthsLeft.toFixed(0)} months left`
    : (progressPercent >= 100 ? "Complete!" : "Calculating...");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 200, damping: 20 }}
      className="bg-white/50 dark:bg-gray-700/50 p-4 rounded-2xl shadow-md border border-white/50 dark:border-black/50"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-lg text-gray-800 dark:text-white">{goal.name}</span>
        <motion.button
          onClick={onDelete}
          className="p-1 text-gray-400 hover:text-red-500"
          whileHover={{ scale: 1.2, rotate: -15 }}
          whileTap={{ scale: 0.9 }}
        >
          <Trash2 className="h-4 w-4" />
        </motion.button>
      </div>
      <div className="flex justify-between items-end mb-1">
        <span className="text-sm text-green-600 dark:text-green-400 font-medium">{formatCurrency(goal.savedAmount)}</span>
        <span className="text-sm text-gray-600 dark:text-gray-400">{formatCurrency(goal.targetAmount)}</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-4 overflow-hidden shadow-inner">
        <motion.div
          className="h-4 rounded-full bg-green-500"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 1.5, type: "spring" }}
        />
      </div>
      <div className="text-right text-sm font-medium text-blue-600 dark:text-blue-400 mt-2">
        {formattedTime}
      </div>
    </motion.div>
  );
};
