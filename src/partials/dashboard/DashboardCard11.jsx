import React from 'react';
import BarChart from '../../charts/BarChart03';

// Import utilities
import { getCssVariable } from '../../utils/Utils';

function DashboardCard11() {

  const chartData = {
    labels: ['دلایل'],
    datasets: [
      {
        label: 'مشکل در درک مفهوم',
        data: [38],
        backgroundColor: getCssVariable('--color-violet-500'),
        hoverBackgroundColor: getCssVariable('--color-violet-600'),
        barPercentage: 1,
        categoryPercentage: 1,
      },
      {
        label: 'نیاز به تمرین بیشتر',
        data: [26],
        backgroundColor: getCssVariable('--color-violet-700'),
        hoverBackgroundColor: getCssVariable('--color-violet-800'),
        barPercentage: 1,
        categoryPercentage: 1,
      },
      {
        label: 'اشتباه محاسباتی',
        data: [20],
        backgroundColor: getCssVariable('--color-sky-500'),
        hoverBackgroundColor: getCssVariable('--color-sky-600'),
        barPercentage: 1,
        categoryPercentage: 1,
      },
      {
        label: 'سایر موارد',
        data: [16],
        backgroundColor: getCssVariable('--color-green-500'),
        hoverBackgroundColor: getCssVariable('--color-green-600'),
        barPercentage: 1,
        categoryPercentage: 1,
      },
    ],
  };

  return (
    <div className="flex flex-col col-span-full sm:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60 flex items-center">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">دلیل پاسخ‌های نادرست</h2>
      </header>
      <div className="px-5 py-3">
        <div className="flex items-start">
          <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mr-2">۴۵</div>
          <div className="text-sm font-medium text-red-700 px-1.5 bg-red-500/20 rounded-full">این هفته</div>
        </div>
      </div>
      {/* Chart built with Chart.js 3 */}
      <div className="grow">
        {/* Change the height attribute to adjust the chart height */}
        <BarChart data={chartData} width={595} height={48} />
      </div>
    </div>
  );
}

export default DashboardCard11;