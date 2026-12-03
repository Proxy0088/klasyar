import React from 'react';
import { Plus } from '@untitledui/icons';
import DashboardCard01 from '../partials/dashboard/DashboardCard01';
import DashboardCard02 from '../partials/dashboard/DashboardCard02';
import DashboardCard03 from '../partials/dashboard/DashboardCard03';

function Generator() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="relative flex flex-col flex-1">
        <main dir="rtl" className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold mb-6">نمونه‌سؤال‌ساز</h1>

            <div className="grid grid-cols-12 gap-6">
              <DashboardCard01 />
              <DashboardCard02 />
              <DashboardCard03 />
            </div>

            <div className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-xs">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">ساخت سریع نمونه‌سؤال</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                پایه، مبحث و سطح را انتخاب کنید. پاسخ‌ها و پیش‌نمایش را قبل از استفاده در کلاس مرور کنید.
              </p>
              <button className="btn bg-gray-900 text-gray-100 hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-800 dark:hover:bg-white mt-3">
                <Plus className="size-4 shrink-0 xs:hidden" aria-hidden="true" />
                <span className="max-xs:sr-only">ساخت سریع</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Generator;
