import React from 'react';
import { motion } from 'framer-motion';
import { ClayWrapper } from '../../components/ui/ClayWrapper';
import { ThemeToggle } from '../../components/ui/ThemeToggle';
import { FileText } from 'lucide-react';

export const SettingsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Settings</h1>
      <ClayWrapper title="App Settings">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-lg text-gray-800 dark:text-white">Dark Mode</span>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg text-gray-800 dark:text-white">Currency</span>
            <span className="text-lg font-semibold text-gray-600 dark:text-gray-300">INR (₹)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg text-gray-800 dark:text-white">Export Data</span>
            <motion.button
              className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-2xl shadow-[0_4px_8px_rgba(59,130,246,0.3)] hover:bg-blue-700 transition-all flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText className="h-4 w-4" />
              Export .CSV
            </motion.button>
          </div>
        </div>
      </ClayWrapper>
    </motion.div>
  );
};
