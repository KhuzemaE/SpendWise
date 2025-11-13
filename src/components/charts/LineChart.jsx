import React, { useMemo } from 'react';
import { ResponsiveLine } from '@nivo/line';
import { AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

export const LineChart = ({ theme, transactions }) => {
  const lineData = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const incomeData = {};
    const expenseData = {};

    sorted.forEach(t => {
      const month = t.date.substring(0, 7); // 'YYYY-MM'
      if (t.type === 'income') {
        incomeData[month] = (incomeData[month] || 0) + t.amount;
      } else {
        expenseData[month] = (expenseData[month] || 0) + t.amount;
      }
    });

    return [
      {
        id: 'Income',
        data: Object.entries(incomeData).map(([x, y]) => ({ x, y })),
      },
      {
        id: 'Expenses',
        data: Object.entries(expenseData).map(([x, y]) => ({ x, y })),
      },
    ];
  }, [transactions]);

  if (lineData.every(d => d.data.length === 0)) {
     return (
       <div className="flex items-center justify-center h-full text-gray-500">
         <AlertTriangle className="h-6 w-6 mr-2" />
         Not enough data to display trend chart.
       </div>
    );
  }

  return (
      <ResponsiveLine
        data={lineData}
        theme={theme}
        colors={{ scheme: 'set1' }}
        margin={{ top: 20, right: 20, bottom: 60, left: 80 }}
        xScale={{ type: 'point' }}
        yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: false, reverse: false }}
        yFormat=" >-,"
        axisTop={null}
        axisRight={null}
        axisBottom={{
          orient: 'bottom',
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Month',
          legendOffset: 46,
          legendPosition: 'middle',
        }}
        axisLeft={{
          orient: 'left',
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Amount (₹)',
          legendOffset: -70,
          legendPosition: 'middle',
          format: v => `₹${v / 1000}k`
        }}
        pointSize={10}
        pointColor={{ theme: 'background' }}
        pointBorderWidth={2}
        pointBorderColor={{ from: 'serieColor' }}
        useMesh={true}
        legends={[
          {
            anchor: 'bottom',
            direction: 'row',
            justify: false,
            translateX: 0,
            translateY: 50,
            itemsSpacing: 100,
            itemDirection: 'left-to-right',
            itemWidth: 80,
            itemHeight: 20,
            itemOpacity: 0.75,
            symbolSize: 12,
            symbolShape: 'circle',
          },
        ]}
      />
  );
};
