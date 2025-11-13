import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useStore } from '../../store/useStore';
import { ClayWrapper } from '../../components/ui/ClayWrapper';
import { formatCurrency } from '../../lib/utils';
import { Plus, Trash2, Calendar } from 'lucide-react';

export const SubscriptionsPage = () => {
  const { subscriptions, addSubscription, deleteSubscription, getSubscriptionSummary } = useStore();
  const { register, handleSubmit, reset } = useForm();
  const monthlyBurn = useMemo(() => getSubscriptionSummary(), [getSubscriptionSummary, subscriptions]);

  const onAddSub = (data) => {
    addSubscription({
      name: data.name,
      amount: parseFloat(data.amount),
      day: parseInt(data.day, 10),
    });
    reset();
  };
  
  const getNextBillingDate = (day) => {
    const today = new Date();
    let billDate = new Date(today.getFullYear(), today.getMonth(), day);
    if (today.getDate() > day) {
      billDate.setMonth(billDate.getMonth() + 1);
    }
    return billDate.toLocaleDateString('en-GB');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Subscriptions</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ClayWrapper title="Monthly Burn Rate">
          <div className="text-center">
            <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Total Monthly Subscription Cost</div>
            <div className="text-5xl font-bold text-red-500">{formatCurrency(monthlyBurn)}</div>
          </div>
        </ClayWrapper>

        <ClayWrapper title="Add New Subscription">
          <form onSubmit={handleSubmit(onAddSub)} className="space-y-3">
            <input type="text" {...register('name', { required: true })} placeholder="Subscription Name (e.g., Netflix)" className="mt-1 block w-full bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3" />
            <div className="flex gap-3">
              <input type="number" step="0.01" {...register('amount', { required: true, valueAsNumber: true })} placeholder="Amount (₹)" className="mt-1 block w-full bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3" />
              <input type="number" min="1" max="31" {...register('day', { required: true, valueAsNumber: true })} placeholder="Billing Day (1-31)" className="mt-1 block w-1/3 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3" />
            </div>
            <motion.button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Plus className="h-5 w-5" /> Add Subscription
            </motion.button>
          </form>
        </ClayWrapper>
      </div>

      <ClayWrapper title="Active Subscriptions" className="max-h-[50vh]">
        <div className="max-h-[40vh] overflow-y-auto pr-2 space-y-3">
          <AnimatePresence>
            {subscriptions.length === 0 && (
              <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-gray-500 dark:text-gray-400 py-10">
                No subscriptions added yet.
              </motion.div>
            )}
            {subscriptions.map((sub, index) => (
              <motion.div
                key={sub.id}
                layout
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
                transition={{ delay: index * 0.05, type: 'spring', stiffness: 200, damping: 20 }}
                className="flex items-center justify-between bg-white/50 dark:bg-gray-700/50 p-4 rounded-2xl shadow-md border border-white/50 dark:border-black/50"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-white">{sub.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Next billing: {getNextBillingDate(sub.day)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="font-bold text-red-500">
                    - {formatCurrency(sub.amount)}
                  </div>
                  <motion.button
                    onClick={() => deleteSubscription(sub.id)}
                    className="p-1 text-gray-400 hover:text-red-500"
                    whileHover={{ scale: 1.2, rotate: -15 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </ClayWrapper>
    </motion.div>
  );
};
