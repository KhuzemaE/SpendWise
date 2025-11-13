import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  ArrowRightLeft,
  BarChart3,
  Settings,
  Menu,
  X,
  Calendar,
  Target,
  ShieldCheck,
  CalendarRange,
  Filter as FilterIcon
} from 'lucide-react';
import { useStore } from '../../store/useStore';

export const FloatingNav = ({ isAdmin }) => {
  const { isNavOpen, toggleNav, activePage, setActivePage } = useStore();

  let navItems = [
    { name: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard /> },
    { name: 'transactions', label: 'Transactions', icon: <ArrowRightLeft /> },
    { name: 'analytics', label: 'Analytics', icon: <BarChart3 /> },
    { name: 'monthly', label: 'Monthly Overview', icon: <CalendarRange /> },
    { name: 'goals', label: 'Goals', icon: <Target /> },
    { name: 'subscriptions', label: 'Subscriptions', icon: <Calendar /> },
    { name: 'filters', label: 'Filter', icon: <FilterIcon /> }, // ✅ added back filter
    { name: 'settings', label: 'Settings', icon: <Settings /> },
  ];

  if (isAdmin) {
    navItems.push({ name: 'admin', label: 'Admin', icon: <ShieldCheck /> });
  }

  const orbVariants = {
    closed: { scale: 1, rotate: 0 },
    open: { scale: 0.9, rotate: 135 },
  };

  const itemVariants = {
    closed: { y: 0, opacity: 0, scale: 0.5 },
    open: (i) => ({
      y: -(i + 1) * 65,
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 300, damping: 15, delay: i * 0.05 },
    }),
    exit: (i) => ({
      y: 0,
      opacity: 0,
      scale: 0.5,
      transition: { duration: 0.2, delay: i * 0.05 },
    }),
  };

  return (
    <div className="fixed z-50 bottom-10 left-10" role="navigation" aria-label="Main Navigation">
      <AnimatePresence>
        {isNavOpen &&
          navItems.map((item, i) => (
            <motion.button
              key={item.name}
              custom={i}
              variants={itemVariants}
              initial="closed"
              animate="open"
              exit="exit"
              onClick={() => setActivePage(item.name)}
              className={`absolute bottom-0 left-0 w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-colors
                ${
                  activePage === item.name
                    ? item.name === 'admin'
                      ? 'bg-red-600 text-white'
                      : 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              whileHover={{ scale: 1.1, y: -(i + 1) * 65 - 5 }}
              aria-label={item.label}
              aria-current={activePage === item.name ? 'page' : undefined}
            >
              {item.icon}
            </motion.button>
          ))}
      </AnimatePresence>

      <motion.button
        onClick={toggleNav}
        className="relative z-10 w-16 h-16 rounded-full bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
        variants={orbVariants}
        animate={isNavOpen ? 'open' : 'closed'}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        whileHover={{ scale: 1.1 }}
        aria-expanded={isNavOpen}
        aria-label={isNavOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
      >
        {isNavOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
      </motion.button>
    </div>
  );
};
