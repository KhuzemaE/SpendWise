import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const AddTransactionFAB = () => {
  const openModal = useStore(state => state.openModal);
  return (
    <motion.button
      onClick={openModal}
      className="fixed z-50 bottom-10 right-10 w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg"
      layoutId="fab-to-modal"
      whileHover={{ scale: 1.1, rotate: 90 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
    >
      <Plus className="h-8 w-8" />
    </motion.button>
  );
};
