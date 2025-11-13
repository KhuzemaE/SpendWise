import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm, Controller } from 'react-hook-form';
import { useStore } from '../../store/useStore';
import { X, Plus, Camera, Loader2 } from 'lucide-react';

export const TransactionModal = () => {
  const { closeModal, addTransaction } = useStore();
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef(null);
  
  const defaultValues = {
      type: 'expense',
      amount: 0,
      category: 'Food',
      date: new Date().toISOString().split('T')[0],
      notes: '',
  };
  
  const { register, handleSubmit, reset, control, formState: { errors } } = useForm({
    defaultValues
  });

  const onSubmit = (data) => {
    addTransaction({
      ...data,
      amount: parseFloat(data.amount)
    });
    reset(defaultValues);
    closeModal();
  };
  
  const handleScanReceipt = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    
    // --- SIMULATION ---
    setTimeout(() => {
      reset({
        type: 'expense',
        amount: 1350.75, // Mock scanned data
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
        notes: 'Scanned from receipt (Swiggy)', // Mock scanned data
      });
      setIsScanning(false);
    }, 2000);
  };
  
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={closeModal}
    >
      <motion.div
        layoutId="fab-to-modal"
        className="relative w-full max-w-md bg-gray-50 dark:bg-gray-800 rounded-3xl shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <AnimatePresence>
          {isScanning && (
            <motion.div
              className="absolute inset-0 z-20 bg-black/70 flex flex-col items-center justify-center rounded-3xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              >
                <Loader2 className="h-12 w-12 text-white" />
              </motion.div>
              <p className="text-white text-lg font-semibold mt-4">Scanning Receipt...</p>
            </motion.div>
          )}
        </AnimatePresence>
      
        <motion.button
          onClick={closeModal}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700"
          whileHover={{ scale: 1.1, rotate: 90 }}
        >
          <X className="h-6 w-6" />
        </motion.button>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Add Transaction</h2>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-2 bg-gray-200 dark:bg-gray-700 p-1 rounded-lg">
                <button type="button" onClick={() => field.onChange('expense')} className={`py-2 px-4 rounded-md font-semibold transition-all ${ field.value === 'expense' ? 'bg-red-500 text-white shadow-md' : 'text-gray-600 dark:text-gray-300' }`}>Expense</button>
                <button type="button" onClick={() => field.onChange('income')} className={`py-2 px-4 rounded-md font-semibold transition-all ${ field.value === 'income' ? 'bg-green-500 text-white shadow-md' : 'text-gray-600 dark:text-gray-300' }`}>Income</button>
              </div>
            )}
          />
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Amount (₹)</label>
            <input type="number" step="0.01" {...register('amount', { required: 'Amount is required', valueAsNumber: true, min: { value: 0.01, message: "Amount must be positive"} })} className="mt-1 block w-full bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3" placeholder="₹ 0.00" />
            {errors.amount && <span className="text-red-500 text-xs mt-1">{errors.amount.message}</span>}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
            <select {...register('category', { required: 'Category is required' })} className="mt-1 block w-full bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3">
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Shopping">Shopping</option>
              <option value="Rent">Rent</option>
              <option value="Health">Health</option>
              <option value="Subscriptions">Subscriptions</option>
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Gifts">Gifts</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Date</label>
            <input type="date" {...register('date', { required: 'Date is required' })} className="mt-1 block w-full bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-3" />
          </div>
          
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            onChange={handleScanReceipt} 
            className="hidden" 
          />
          <motion.button 
            type="button" 
            onClick={triggerFileInput}
            className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold py-3 px-4 rounded-lg shadow-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-all flex items-center justify-center gap-2" 
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }}
          >
            <Camera className="h-5 w-5" /> Scan Receipt
          </motion.button>
          
          <motion.button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Plus className="h-5 w-5" /> Add Transaction
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
};
