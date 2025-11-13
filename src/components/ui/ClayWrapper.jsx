import React from 'react';
import { motion } from 'framer-motion';

export const ClayWrapper = ({ title, children, className = "" }) => (
  <motion.div
    className={`bg-gray-50 dark:bg-gray-800 rounded-3xl shadow-[0_8px_16px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-white/50 dark:border-black/50 p-4 md:p-6 ${className}`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <h3 className="text-lg md:text-xl font-semibold mb-4 text-gray-800 dark:text-white">{title}</h3>
    <div className="h-full">{children}</div>
  </motion.div>
);
