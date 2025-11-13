import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../lib/utils';

export const BudgetBar = ({ budget }) => {
  const [isHovered, setIsHovered] = useState(false);
  const percentage = Math.max(0, Math.min(100, budget.percentage));
  const isOverBudget = percentage > 100;

  let barColor = 'bg-blue-500';
  if (percentage > 75) barColor = 'bg-yellow-500';
  if (percentage > 90) barColor = 'bg-red-500';

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      <div className="flex justify-between items-center mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">
        <span>{budget.category}</span>
        <span>{formatCurrency(budget.spent)} / {formatCurrency(budget.allocated)}</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-5 overflow-hidden shadow-inner">
        <motion.div
          className={`h-5 rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${isOverBudget ? 100 : percentage}%` }}
          transition={{ duration: 1.5, type: "spring" }}
        >
          {isOverBudget && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              OVER BUDGET!
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
