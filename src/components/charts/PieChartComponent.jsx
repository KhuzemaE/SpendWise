import React, { useMemo } from 'react';
import { ResponsivePie } from '@nivo/pie';
import { AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

export const PieChartComponent = ({ theme, transactions }) => {
  const pieData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    return Object.entries(categoryTotals)
      .map(([category, amount]) => ({ 
        id: category,
        label: category,
        value: amount,
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  if (pieData.length === 0) {
     return (
       <div className="flex items-center justify-center h-full text-gray-500">
         <AlertTriangle className="h-6 w-6 mr-2" />
         No expense data to display.
       </div>
    );
  }

  return (
      <ResponsivePie
        data={pieData}
        theme={theme}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.5}
        padAngle={0.7}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        borderWidth={1}
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor={theme.textColor}
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        motionConfig="wobbly"
        legends={[
          {
            anchor: 'bottom',
            direction: 'row',
            justify: false,
            translateX: 0,
            translateY: 56,
            itemsSpacing: 0,
            itemWidth: 100,
            itemHeight: 18,
            itemTextColor: theme.textColor,
            itemDirection: 'left-to-right',
            itemOpacity: 1,
            symbolSize: 18,
            symbolShape: 'circle',
          },
        ]}
        tooltip={({ datum: { id, value, color } }) => (
          <strong style={{ color: color }}>
            {id}: {formatCurrency(value)}
          </strong>
        )}
      />
  );
};
