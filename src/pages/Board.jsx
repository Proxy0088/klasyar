import React from 'react';
import DashboardCard07 from '../partials/dashboard/DashboardCard07';

function Board() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="relative flex flex-col flex-1">
        <main dir="rtl" className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold mb-6">تخته هوشمند</h1>
            <DashboardCard07 />
            {/* Additional board-specific cards can be added here */}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Board;
