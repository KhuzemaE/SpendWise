import React from 'react'; // Removed useState, useEffect
import { motion } from 'framer-motion'; // Removed animate
import { formatCurrency } from '../../lib/utils.js'; 

export const AnimatedStatCard = ({ label, value, isCurrency = true, color = 'text-gray-800 dark:text-white' }) => {
  // --- REMOVED: useState and useEffect with the animate() logic ---
  // The value is used directly for instant display.

  // Ensure value is a number for consistent formatting, even if there's an error.
  const displayValue = Number(value); 
  
  // Define content for immediate rendering
  const content = isCurrency ? formatCurrency(displayValue) : displayValue.toFixed(0);

  return (
    <motion.div
      className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-5 shadow-[0_8px_16px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-white/50 dark:border-black/50"
      // Keep hover effects for visual appeal
      whileHover={{ y: -5, shadow: "0 12px 24px rgba(0,0,0,0.12)" }} 
      transition={{ type: 'spring', stiffness: 300 }} 
    >
      <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{label}</div>
      <div className={`text-3xl font-bold ${color} overflow-hidden tabular-nums`}>
        {/* Instant display of the final value */}
        {content}
      </div>
    </motion.div>
  );
};
