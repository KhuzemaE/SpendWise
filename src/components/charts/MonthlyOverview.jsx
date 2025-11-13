import React, { useMemo } from 'react';
import { ResponsiveBar } from '@nivo/bar';

export const MonthlyOverview = ({ transactions, theme }) => {
  const monthlyData = useMemo(() => {
    const grouped = {};

    transactions.forEach(t => {
      const date = new Date(t.date);
      const month = date.toLocaleString('default', { month: 'short' });
      const year = date.getFullYear();
      const key = `${month} ${year}`;

      if (!grouped[key]) grouped[key] = { month: key, income: 0, expense: 0 };

      if (t.type === 'income') grouped[key].income += t.amount;
      else grouped[key].expense += t.amount;
    });

    return Object.values(grouped).sort((a, b) => new Date(a.month) - new Date(b.month));
  }, [transactions]);

  const totalIncome = monthlyData.reduce((a, b) => a + b.income, 0);
  const totalExpense = monthlyData.reduce((a, b) => a + b.expense, 0);
  const net = totalIncome - totalExpense;

  return (
    <div className="h-full w-full flex flex-col gap-6">
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-green-100 dark:bg-green-900 rounded-2xl shadow">
          <p className="text-gray-700 dark:text-gray-200 font-medium">Total Income</p>
          <h2 className="text-2xl font-bold text-green-600 dark:text-green-300">
            ₹{totalIncome.toLocaleString()}
          </h2>
        </div>
        <div className="p-4 bg-red-100 dark:bg-red-900 rounded-2xl shadow">
          <p className="text-gray-700 dark:text-gray-200 font-medium">Total Expense</p>
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-300">
            ₹{totalExpense.toLocaleString()}
          </h2>
        </div>
        <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-2xl shadow">
          <p className="text-gray-700 dark:text-gray-200 font-medium">Net Balance</p>
          <h2
            className={`text-2xl font-bold ${
              net >= 0 ? 'text-blue-600 dark:text-blue-300' : 'text-red-600 dark:text-red-300'
            }`}
          >
            ₹{net.toLocaleString()}
          </h2>
        </div>
      </div>

      <div className="flex-1 min-h-[400px]">
        <ResponsiveBar
          data={monthlyData}
          keys={['income', 'expense']}
          indexBy="month"
          theme={theme}
          margin={{ top: 40, right: 40, bottom: 60, left: 80 }}
          padding={0.3}
          groupMode="grouped"
          colors={['#4ade80', '#f87171']}
          borderRadius={6}
          axisBottom={{ legend: 'Month', legendPosition: 'middle', legendOffset: 40 }}
          axisLeft={{ legend: 'Amount (₹)', legendPosition: 'middle', legendOffset: -60 }}
          tooltip={({ id, value, color }) => (
            <div
              style={{
                padding: '8px 12px',
                background: theme.tooltip.container.background,
                color: theme.tooltip.container.color,
                borderRadius: '8px',
              }}
            >
              <strong style={{ color }}>{id}</strong>: ₹{value.toLocaleString()}
            </div>
          )}
        />
      </div>
    </div>
  );
};
