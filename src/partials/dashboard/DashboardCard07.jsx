import React from 'react';

function DashboardCard07() {
  const classes = [
    { id: 1, name: 'یازدهم ۱ — ریاضی ۲', students: 28, questions: 45, activity: 'امروز', status: 'فعال', statusColor: 'bg-green-500/20 text-green-700' },
    { id: 2, name: 'دهم ۲ — هندسه ۱', students: 27, questions: 32, activity: 'دیروز', status: 'فعال', statusColor: 'bg-green-500/20 text-green-700' },
    { id: 3, name: 'دوازدهم ۳ — فیزیک ۳', students: 27, questions: 18, activity: '۲ روز پیش', status: 'فعال', statusColor: 'bg-green-500/20 text-green-700' },
  ];

  return (
    <div className="col-span-full xl:col-span-8 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">کلاس‌های من</h2>
      </header>
      <div className="p-3">
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="table-auto w-full dark:text-gray-300">
            {/* Table header */}
            <thead className="text-xs uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50 rounded-xs">
              <tr>
                <th className="p-2">
                  <div className="font-semibold text-left">کلاس</div>
                </th>
                <th className="p-2">
                  <div className="font-semibold text-center">دانش‌آموزان</div>
                </th>
                <th className="p-2">
                  <div className="font-semibold text-center">سؤال‌ها</div>
                </th>
                <th className="p-2">
                  <div className="font-semibold text-center">آخرین فعالیت</div>
                </th>
                <th className="p-2">
                  <div className="font-semibold text-center">وضعیت</div>
                </th>
              </tr>
            </thead>
            {/* Table body */}
            <tbody className="text-sm font-medium divide-y divide-gray-100 dark:divide-gray-700/60">
              {classes.map((cls) => (
                <tr key={cls.id}>
                  <td className="p-2">
                    <div className="flex items-center">
                      <div className="shrink-0 mr-2 sm:mr-3 w-9 h-9 rounded-lg bg-violet-500/20 text-violet-500 flex items-center justify-center font-bold text-sm">
                        {cls.name.charAt(0)}
                      </div>
                      <div className="text-gray-800 dark:text-gray-100">{cls.name}</div>
                    </div>
                  </td>
                  <td className="p-2">
                    <div className="text-center">{cls.students}</div>
                  </td>
                  <td className="p-2">
                    <div className="text-center">{cls.questions}</div>
                  </td>
                  <td className="p-2">
                    <div className="text-center">{cls.activity}</div>
                  </td>
                  <td className="p-2">
                    <div className="text-center">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${cls.statusColor}`}>{cls.status}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DashboardCard07;