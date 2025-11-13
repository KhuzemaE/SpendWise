import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { ClayWrapper } from '../../components/ui/ClayWrapper.jsx';
import { useStore } from '../../store/useStore.js';
import { Plus, Trash2, Edit, Save, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

const BudgetManager = () => {
  const categories = useStore(state => state.categories);
  const budgets = useStore(state => state.budgets);
  const addBudget = useStore(state => state.addBudget);
  const deleteBudget = useStore(state => state.deleteBudget);
  const updateBudget = useStore(state => state.updateBudget);

  const expenseCategories = categories.filter(c => c.type === 'expense');

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form for adding/editing
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const handleAddSubmit = (data) => {
    // Check if a budget already exists for this category
    const existingBudget = budgets.find(b => b.category === data.category);
    if (existingBudget) {
      alert(`A budget for the category "${data.category}" already exists. Please edit the existing one.`);
      return;
    }

    addBudget({
      id: crypto.randomUUID(),
      category: data.category,
      amount: parseFloat(data.amount),
      period: 'monthly' // Fixed period for simplicity
    });
    reset();
    setIsAdding(false);
  };

  const handleEdit = (budget) => {
    setEditingId(budget.id);
    setValue('edit_amount', budget.amount);
  };

  const handleUpdate = (data) => {
    const amount = parseFloat(data.edit_amount);
    if (isNaN(amount) || amount <= 0) {
      // In a real app, use a modal/toast, but using console.error as per instructions
      console.error("Invalid amount provided for budget update.");
      return;
    }
    updateBudget(editingId, { amount });
    setEditingId(null);
  };
  
  const handleDelete = (id) => {
      // MANDATORY: Use a custom modal/dialog in a real app
      if (window.confirm("Are you sure you want to delete this budget?")) {
           deleteBudget(id);
      }
  }

  // Helper component for the Budget Card
  const BudgetCard = ({ budget }) => {
    const isEditing = editingId === budget.id;
    const categoryIcon = expenseCategories.find(c => c.name === budget.category)?.icon || 'Tag';

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between p-4 bg-white dark:bg-gray-700 rounded-xl shadow-md border border-gray-200 dark:border-gray-600"
      >
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400">
            {/* Using Lucide icons or simple placeholders */}
            {categoryIcon && <i className={`lucide lucide-${categoryIcon.toLowerCase()} h-5 w-5`}></i>}
            {!categoryIcon && <i className={`lucide lucide-tag h-5 w-5`}></i>}
          </div>
          <span className="font-semibold text-gray-800 dark:text-gray-100">{budget.category}</span>
        </div>

        <div className="flex items-center space-x-4">
          {isEditing ? (
            <form onSubmit={handleSubmit(handleUpdate)} className="flex items-center space-x-2">
              <input
                type="number"
                step="0.01"
                {...register('edit_amount', {
                  required: "Amount is required",
                  min: { value: 0.01, message: "Amount must be positive" }
                })}
                className="w-32 p-2 border border-blue-400 rounded-lg dark:bg-gray-800 text-right"
              />
              <motion.button
                type="submit"
                className="p-2 text-white bg-green-500 rounded-full hover:bg-green-600 transition-colors shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Save className="h-5 w-5" />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => setEditingId(null)}
                className="p-2 text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="h-5 w-5" />
              </motion.button>
            </form>
          ) : (
            <>
              <span className="font-bold text-lg text-gray-900 dark:text-white">
                {formatCurrency(budget.amount)}
              </span>
              <motion.button
                onClick={() => handleEdit(budget)}
                className="text-blue-500 hover:text-blue-600 transition-colors p-1"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Edit className="h-5 w-5" />
              </motion.button>
              <motion.button
                onClick={() => handleDelete(budget.id)}
                className="text-red-500 hover:text-red-600 transition-colors p-1"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 className="h-5 w-5" />
              </motion.button>
            </>
          )}
        </div>
      </motion.div>
    );
  };


  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Budget Manager</h1>
      
      {/* Add New Budget Button/Form */}
      <ClayWrapper title="Define New Budget">
        <AnimatePresence mode="wait">
          {!isAdding ? (
            <motion.button
              key="addButton"
              onClick={() => setIsAdding(true)}
              className="w-full flex items-center justify-center p-3 text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Plus className="h-5 w-5 mr-2" /> Add Budget Target
            </motion.button>
          ) : (
            <motion.form
              key="addForm"
              onSubmit={handleSubmit(handleAddSubmit)}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div>
                <label className="text-sm font-medium dark:text-gray-300">Category</label>
                <select
                  {...register('category', { required: 'Category is required' })}
                  className="w-full p-2 border rounded-lg dark:bg-gray-800"
                >
                  <option value="">Select Category...</option>
                  {expenseCategories.map(c => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>
                {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium dark:text-gray-300">Monthly Limit ($)</label>
                <input
                  type="number"
                  step="0.01"
                  {...register('amount', {
                    required: 'Amount is required',
                    min: { value: 0.01, message: "Amount must be positive" }
                  })}
                  className="w-full p-2 border rounded-lg dark:bg-gray-800"
                  placeholder="e.g. 500.00"
                />
                 {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount.message}</p>}
              </div>
              <div className="flex items-end space-x-2">
                <motion.button
                  type="submit"
                  className="w-full p-2 text-white bg-green-500 rounded-xl hover:bg-green-600 transition-colors shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Save className="h-5 w-5 mx-auto" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => { setIsAdding(false); reset(); }}
                  className="w-full p-2 text-white bg-red-500 rounded-xl hover:bg-red-600 transition-colors shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <X className="h-5 w-5 mx-auto" />
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </ClayWrapper>

      {/* Existing Budgets List */}
      <ClayWrapper title={`Current Budgets (${budgets.length})`}>
        {budgets.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-4">No budgets defined yet.</p>
        ) : (
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {budgets.map(budget => (
                <BudgetCard key={budget.id} budget={budget} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </ClayWrapper>
    </div>
  );
};

export default BudgetManager;
