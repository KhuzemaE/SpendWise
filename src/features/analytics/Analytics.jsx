import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { ClayWrapper } from '../../components/ui/ClayWrapper';
import { AnalyticsCard } from '../../components/common/AnalyticsCard';
import { LineChart } from '../../components/charts/LineChart';
import { BarChart } from '../../components/charts/BarChart';
import { PieChartComponent } from '../../components/charts/PieChartComponent';
import { MonthlyOverview } from '../../components/charts/MonthlyOverview'; // 🆕 new component
import { ArrowLeft, BarChart3, PiggyBank, PieChart, Calendar } from 'lucide-react';

export const Analytics = () => {
  const [selectedChart, setSelectedChart] = useState(null); // 'trends', 'category', 'breakdown', 'monthly'
  const theme = useStore(state => state.theme);
  const transactions = useStore(state => state.transactions);

  const nivoTheme = {
    textColor: theme === 'dark' ? '#fff' : '#333',
    tooltip: { container: { background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#333' } },
    grid: { line: { stroke: theme === 'dark' ? '#555' : '#ddd' } },
    legends: { text: { fill: theme === 'dark' ? '#fff' : '#333' } },
    axis: {
      ticks: { text: { fill: theme === 'dark' ? '#bbb' : '#777' } },
      legend: { text: { fill: theme === 'dark' ? '#fff' : '#333' } },
    },
  };

  const charts = [
    {
      id: 'trends',
      label: 'Cash Flow Trends',
      icon: <BarChart3 className="h-8 w-8" />,
      component: <LineChart theme={nivoTheme} transactions={transactions} />,
    },
    {
      id: 'category',
      label: 'By Category',
      icon: <PiggyBank className="h-8 w-8" />,
      component: <BarChart theme={nivoTheme} transactions={transactions} />,
    },
    {
      id: 'breakdown',
      label: 'Expense Breakdown',
      icon: <PieChart className="h-8 w-8" />,
      component: <PieChartComponent theme={nivoTheme} transactions={transactions} />,
    },
    {
      id: 'monthly',
      label: 'Monthly Overview',
      icon: <Calendar className="h-8 w-8" />,
      component: <MonthlyOverview theme={nivoTheme} transactions={transactions} />,
    },
  ];

  const CurrentChart = charts.find(c => c.id === selectedChart)?.component;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 h-full"
    >
      <AnimatePresence mode="wait">
        {selectedChart ? (
          <motion.div
            key="chart-detail"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="h-full"
          >
            <ClayWrapper
              title={charts.find(c => c.id === selectedChart)?.label || 'Analytics'}
              className="h-full relative"
            >
              <button
                onClick={() => setSelectedChart(null)}
                className="absolute top-6 left-6 text-gray-500 dark:text-gray-400 hover:text-blue-500"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>
              <div className="h-[90%] pt-8">{CurrentChart}</div>
            </ClayWrapper>
          </motion.div>
        ) : (
          <motion.div
            key="chart-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Advanced Analytics</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Select a report to explore your data.</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {charts.map((chart, index) => (
                <motion.div
                  key={chart.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <AnalyticsCard
                    icon={chart.icon}
                    label={chart.label}
                    onClick={() => setSelectedChart(chart.id)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
