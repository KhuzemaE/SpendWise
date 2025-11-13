import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { ClayWrapper } from '../../components/ui/ClayWrapper';
import { TransactionItem } from '../../components/common/TransactionItem';

export const Transactions = () => {
  const { transactions, deleteTransaction } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
       <h1 className="text-4xl font-bold text-gray-800 dark:text-white">All Transactions</h1>
      
      <ClayWrapper title="Transaction History" className="max-h-[80vh]">
        <div className="max-h-[70vh] overflow-y-auto pr-2 space-y-3">
          <AnimatePresence>
            {transactions.length === 0 && (
              <motion.div 
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center text-gray-500 dark:text-gray-400 py-10"
              >
                No transactions yet. Add one to get started!
              </motion.div>
            )}
            {transactions.map((t, index) => (
              <TransactionItem key={t.id} transaction={t} index={index} onDelete={() => deleteTransaction(t.id)} />
            ))}
          </AnimatePresence>
        </div>
      </ClayWrapper>
    </motion.div>
  );
};
