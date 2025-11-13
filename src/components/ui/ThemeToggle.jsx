import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useStore();
  
  return (
    <motion.button
      onClick={toggleTheme}
      className="p-3 rounded-2xl text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 shadow-[0_4px_8px_rgba(0,0,0,0.08)] dark:shadow-[0_5px_10px_rgba(0,0,0,0.3)] border border-white/50 dark:border-black/50"
      whileHover={{ y: -2, shadow: "0 6px 12px rgba(0,0,0,0.12)" }}
      whileTap={{ scale: 0.9, shadow: "inset 0 2px 4px rgba(0,0,0,0.1)" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.div
            key="sun"
            initial={{ y: -20, opacity: 0, rotate: -90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 20, opacity: 0, rotate: 90 }}
            transition={{ duration: 0.3 }}
          >
            <Sun className="h-6 w-6" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ y: -20, opacity: 0, rotate: 90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 20, opacity: 0, rotate: -90 }}
            transition={{ duration: 0.3 }}
          >
            <Moon className="h-6 w-6" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
