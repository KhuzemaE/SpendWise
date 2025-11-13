import React from 'react';
import { motion } from 'framer-motion';
import { ClayWrapper } from '../../components/ui/ClayWrapper.jsx'; // Corrected path
import { ShieldCheck, Users, BarChartHorizontal, Calendar } from 'lucide-react'; // <-- ADDED Calendar HERE

// Placeholder data - replace with actual admin data fetched from backend
const adminStats = [
  { label: 'Total Users', value: 152, icon: <Users className="h-8 w-8 text-blue-500"/> },
  { label: 'Total Transactions Logged', value: 12873, icon: <BarChartHorizontal className="h-8 w-8 text-green-500"/> },
  { label: 'Active Subscriptions', value: 450, icon: <Calendar className="h-8 w-8 text-purple-500"/> }, // Now Calendar is defined
];

export const AdminPage = () => {
  // TODO: Add logic to fetch admin-specific data from protected backend routes

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
         <ShieldCheck className="h-10 w-10 text-red-600 dark:text-red-400" />
         <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
      </div>
      <p className="text-lg text-gray-600 dark:text-gray-400">Overview and management tools.</p>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {adminStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 flex items-center gap-4"
            >
              <div className="flex-shrink-0">{stat.icon}</div>
              <div>
                 <div className="text-3xl font-bold text-gray-800 dark:text-white">{stat.value.toLocaleString()}</div>
                 <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</div>
              </div>
            </motion.div>
         ))}
      </div>

      {/* Placeholder sections */}
      <ClayWrapper title="User Management (Placeholder)">
        <p className="text-gray-500 dark:text-gray-400">List, edit, or delete users here...</p>
        {/* TODO: Add user table/list component */}
      </ClayWrapper>

      <ClayWrapper title="App Settings (Placeholder)">
        <p className="text-gray-500 dark:text-gray-400">Global application settings here...</p>
        {/* TODO: Add settings form */}
      </ClayWrapper>

    </motion.div>
  );
};

