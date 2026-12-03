import React from 'react';

function DashboardCard12() {
  return (
    <div className="col-span-full xl:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">آخرین فعالیت‌ها</h2>
      </header>
      <div className="p-3">

        {/* Card content */}
        <div>
          <header className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs font-semibold p-2">امروز</header>
          <ul className="my-1">
            <li className="flex px-2">
              <div className="w-9 h-9 rounded-full shrink-0 bg-violet-500 my-2 mr-3 flex items-center justify-center text-white">
                <svg className="fill-current" width="16" height="16" viewBox="0 0 16 16"><path d="M8 0a8 8 0 100 16A8 8 0 008 0zm1 11H7V7h2v4zm0-5H7V4h2v2z"/></svg>
              </div>
              <div className="grow flex items-center border-b border-gray-100 dark:border-gray-700/60 text-sm py-2">
                <div className="grow flex justify-between">
                  <div className="self-center"><a className="font-medium text-gray-800 hover:text-gray-900 dark:text-gray-100 dark:hover:text-white" href="#0">سارا احمدی</a> یک پرسش جدید در <a className="font-medium text-gray-800 hover:text-gray-900 dark:text-gray-100 dark:hover:text-white" href="#0">ریاضی ۲</a> ارسال کرد</div>
                  <div className="shrink-0 self-end ml-2">
                    <span className="font-medium text-violet-500">۱۰ دقیقه پیش</span>
                  </div>
                </div>
              </div>
            </li>
            <li className="flex px-2">
              <div className="w-9 h-9 rounded-full shrink-0 bg-green-500 my-2 mr-3 flex items-center justify-center text-white">
                <svg className="fill-current" width="16" height="16" viewBox="0 0 16 16"><path d="M6.5 13L1 7.5 2.5 6l4 4 7-7L15 4.5z"/></svg>
              </div>
              <div className="grow flex items-center border-b border-gray-100 dark:border-gray-700/60 text-sm py-2">
                <div className="grow flex justify-between">
                  <div className="self-center">نمونه‌سؤال <a className="font-medium text-gray-800 hover:text-gray-900 dark:text-gray-100 dark:hover:text-white" href="#0">مشتق فصل ۴</a> ساخته شد</div>
                  <div className="shrink-0 self-end ml-2">
                    <span className="font-medium text-violet-500">۱ ساعت پیش</span>
                  </div>
                </div>
              </div>
            </li>
            <li className="flex px-2">
              <div className="w-9 h-9 rounded-full shrink-0 bg-sky-500 my-2 mr-3 flex items-center justify-center text-white">
                <svg className="fill-current" width="16" height="16" viewBox="0 0 16 16"><path d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm0 12c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm1-3H7V4h2v5z"/></svg>
              </div>
              <div className="grow flex items-center text-sm py-2">
                <div className="grow flex justify-between">
                  <div className="self-center"><a className="font-medium text-gray-800 hover:text-gray-900 dark:text-gray-100 dark:hover:text-white" href="#0">اطلاعیه آزمون</a> برای کلاس یازدهم ۱ ارسال شد</div>
                  <div className="shrink-0 self-end ml-2">
                    <span className="font-medium text-violet-500">۳ ساعت پیش</span>
                  </div>
                </div>
              </div>
            </li>
          </ul>
          <header className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs font-semibold p-2">دیروز</header>
          <ul className="my-1">
            <li className="flex px-2">
              <div className="w-9 h-9 rounded-full shrink-0 bg-amber-500 my-2 mr-3 flex items-center justify-center text-white">
                <svg className="fill-current" width="16" height="16" viewBox="0 0 16 16"><path d="M14 2H2c-.6 0-1 .4-1 1v10c0 .6.4 1 1 1h12c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1zM2 0h12c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H2c-1.7 0-3-1.3-3-3V3c0-1.7 1.3-3 3-3z"/></svg>
              </div>
              <div className="grow flex items-center border-b border-gray-100 dark:border-gray-700/60 text-sm py-2">
                <div className="grow flex justify-between">
                  <div className="self-center">پاسخ جدیدی در <a className="font-medium text-gray-800 hover:text-gray-900 dark:text-gray-100 dark:hover:text-white" href="#0">بازار پرسش</a> ثبت شد</div>
                  <div className="shrink-0 self-end ml-2">
                    <span className="font-medium text-violet-500">دیروز</span>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard12;