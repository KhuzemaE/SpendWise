import React from 'react';
import { motion } from 'framer-motion';

export const AnalyticsCard = ({ icon, label, onClick }) => (
  <motion.button
    onClick={onClick}
    className="w-full h-48 bg-gray-50 dark:bg-gray-800 rounded-3xl shadow-[0_8px_16px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_20px_rgba(0,0,0,0.3)] border border-white/50 dark:border-black/50
               flex flex-col items-center justify-center gap-4 text-gray-700 dark:text-gray-300 text-center p-4"
    whileHover={{ y: -5, shadow: "0 12px 24px rgba(0,0,0,0.12)", backgroundColor: 'rgb(255 255 255)', color: 'rgb(59 130 246)' }}
    transition={{ type: 'spring', stiffness: 300 }}
  >
    {icon}
    <span className="text-lg font-semibold">{label}</span>
  </motion.button>
);
