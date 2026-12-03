import React from 'react';
import { Plus } from '@untitledui/icons';

function Classes() {
  const classes = [
    { id: 1, name: 'یازدهم ۱ — ریاضی ۲', code: 'K11-4281', students: 28, notices: 4, last: 'امروز', color: 'from-violet-500 to-indigo-600' },
    { id: 2, name: 'دهم ۲ — هندسه ۱', code: 'K10-7753', students: 27, notices: 2, last: 'دیروز', color: 'from-sky-500 to-blue-600' },
    { id: 3, name: 'دوازدهم ۳ — فیزیک ۳', code: 'K12-9012', students: 27, notices: 1, last: '۲ روز پیش', color: 'from-[#3d4551] to-[#1c1d1f]' },
  ];

  return (
    <div className="flex-1 flex flex-col">
      <div className="relative flex flex-col flex-1">
        <main dir="rtl" className="grow">
          <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
              <div className="mb-4 sm:mb-0">
                <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">کلاس‌های من</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">مدیریت کلاس‌ها، دانش‌آموزان و اطلاعیه‌ها</p>
              </div>
              <button className="btn px-4 py-2 min-h-[38px] rounded-xl bg-gray-900 text-gray-100 hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-800 dark:hover:bg-white">
                <Plus className="size-4 shrink-0 xs:hidden" aria-hidden="true" />
                <span className="max-xs:sr-only">کلاس جدید</span>
              </button>
            </div>

            <div className="grid grid-cols-12 gap-6">
              {classes.map(cls => (
                <div key={cls.id} className="col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl overflow-hidden">
                  <div className={`h-24 bg-gradient-to-r ${cls.color} p-5 flex items-end`}>
                    <h2 className="text-white font-bold text-lg">{cls.name}</h2>
                  </div>
                  <div className="p-5">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">کد کلاس: <span className="font-semibold text-gray-700 dark:text-gray-200">{cls.code}</span></p>
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
                      <span>{cls.students} دانش‌آموز</span>
                      <span>{cls.notices} اطلاعیه</span>
                      <span>{cls.last}</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 flex items-center justify-center min-h-[180px] cursor-pointer hover:border-violet-400 transition">
                <div className="text-center p-5">
                  <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center mx-auto mb-3">
                    <Plus className="size-6" aria-hidden="true" />
                  </div>
                  <div className="font-semibold text-gray-800 dark:text-gray-100">ساخت کلاس جدید</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">یا با کد دعوت بپیوندید</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Classes;
