import React from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { getCategoryIcon } from '../../lib/icons';

export const TransactionItem = ({ transaction, index, onDelete, isCardDeck = false }) => {
  const isExpense = transaction.type === 'expense';
  
  const animationProps = isCardDeck ? {
    initial: { opacity: 0, y: -50, rotateX: -90 },
    animate: { opacity: 1, y: 0, rotateX: 0 },
    transition: { delay: index * 0.1, type: 'spring', stiffness: 150, damping: 20 }
  } : {
    layout: true,
    initial: { opacity: 0, y: 50, scale: 0.8 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, x: -100, transition: { duration: 0.3 } },
    transition: { delay: index * 0.05, type: 'spring', stiffness: 200, damping: 20 }
  };

  return (
    <motion.div
      {...animationProps}
      className="flex items-center justify-between bg-white/50 dark:bg-gray-700/50 p-4 rounded-2xl shadow-md border border-white/50 dark:border-black/50"
    >
      <div className="flex items-center gap-4">
        <div className={`p-2 rounded-full ${isExpense ? 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-300' : 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-300'}`}>
          {getCategoryIcon(transaction.category)}
        </div>
        <div>
          <div className="font-semibold text-gray-800 dark:text-white">{transaction.category}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">{transaction.notes || new Date(transaction.date).toLocaleDateString('en-GB')}</div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className={`font-bold ${isExpense ? 'text-red-500' : 'text-green-500'}`}>
          {isExpense ? '-' : '+'} {formatCurrency(transaction.amount)}
        </div>
        {onDelete && (
          <motion.button
            onClick={onDelete}
            className="p-1 text-gray-400 hover:text-red-500"
            whileHover={{ scale: 1.2, rotate: -15 }}
            whileTap={{ scale: 0.9 }}
          >
            <Trash2 className="h-4 w-4" />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};
