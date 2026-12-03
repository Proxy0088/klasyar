import React from 'react';

function DashboardCard10() {

  const students = [
    { id: '0', name: 'سارا احمدی', email: 'یازدهم ۱', location: 'ریاضی ۲', spent: '۹۲٪', initial: 'س', color: 'bg-violet-500' },
    { id: '1', name: 'علی رضایی', email: 'یازدهم ۱', location: 'ریاضی ۲', spent: '۸۸٪', initial: 'ع', color: 'bg-sky-500' },
    { id: '2', name: 'مریم کریمی', email: 'دهم ۲', location: 'هندسه ۱', spent: '۹۵٪', initial: 'م', color: 'bg-green-500' },
    { id: '3', name: 'حسین نوری', email: 'دوازدهم ۳', location: 'فیزیک ۳', spent: '۷۹٪', initial: 'ح', color: 'bg-amber-500' },
    { id: '4', name: 'زهرا محمدی', email: 'دهم ۲', location: 'هندسه ۱', spent: '۹۱٪', initial: 'ز', color: 'bg-rose-500' },
  ];

  return (
    <div className="col-span-full xl:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">دانش‌آموزان برتر</h2>
      </header>      
      <div className="p-3">

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="table-auto w-full">
            {/* Table header */}
            <thead className="text-xs font-semibold uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50">
              <tr>
                <th className="p-2 whitespace-nowrap">
                  <div className="font-semibold text-left">نام</div>
                </th>
                <th className="p-2 whitespace-nowrap">
                  <div className="font-semibold text-left">کلاس</div>
                </th>
                <th className="p-2 whitespace-nowrap">
                  <div className="font-semibold text-left">پیشرفت</div>
                </th>
                <th className="p-2 whitespace-nowrap">
                  <div className="font-semibold text-center">درس</div>
                </th>
              </tr>
            </thead>
            {/* Table body */}
            <tbody className="text-sm divide-y divide-gray-100 dark:divide-gray-700/60">
              {
                students.map(student => {
                  return (
                    <tr key={student.id}>
                      <td className="p-2 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`w-10 h-10 shrink-0 mr-2 sm:mr-3 rounded-full ${student.color} flex items-center justify-center text-white font-bold`}>
                            {student.initial}
                          </div>
                          <div className="font-medium text-gray-800 dark:text-gray-100">{student.name}</div>
                        </div>
                      </td>
                      <td className="p-2 whitespace-nowrap">
                        <div className="text-left">{student.email}</div>
                      </td>
                      <td className="p-2 whitespace-nowrap">
                        <div className="text-left font-medium text-green-500">{student.spent}</div>
                      </td>
                      <td className="p-2 whitespace-nowrap">
                        <div className="text-center">{student.location}</div>
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table>

        </div>

      </div>
    </div>
  );
}

export default DashboardCard10;