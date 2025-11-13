import React, { useMemo } from 'react';
import { ResponsiveBar } from '@nivo/bar';
import { AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

export const BarChart = ({ theme, transactions }) => {
  const barData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    return Object.entries(categoryTotals)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  if (barData.length === 0) {
     return (
       <div className="flex items-center justify-center h-full text-gray-500">
         <AlertTriangle className="h-6 w-6 mr-2" />
         No expense data to display.
       </div>
    );
  }

  return (
      <ResponsiveBar
        data={barData}
        keys={['amount']}
        indexBy="category"
        theme={theme}
        margin={{ top: 20, right: 20, bottom: 50, left: 100 }}
        padding={0.3}
        layout="horizontal"
        valueScale={{ type: 'linear' }}
        indexScale={{ type: 'band', round: true }}
        colors={{ scheme: 'nivo' }}
        borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Amount (₹)',
          legendPosition: 'middle',
          legendOffset: 40,
          format: v => `₹${v / 1000}k`
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
        }}
        labelSkipWidth={12}
        labelSkipHeight={12}
        labelTextColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
        animate={true}
        motionStiffness={90}
        motionDamping={15}
        tooltip={({ id, value, indexValue }) => (
          <strong style={{ color: theme.tooltip.color }}>
            {indexValue}: {formatCurrency(value)}
          </strong>
        )}
      />
  );
};
