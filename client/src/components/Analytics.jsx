import React from 'react';

export default function Analytics({ analytics }) {
  const getCompletionColor = (rate) => {
    if (rate >= 75) return 'text-green-600';
    if (rate >= 50) return 'text-blue-600';
    if (rate >= 25) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {/* Total Tasks */}
      <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
        <div className="text-3xl mb-2">📊</div>
        <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
        <p className="text-3xl font-bold text-indigo-600">{analytics.totalTasks}</p>
      </div>

      {/* Completed Tasks */}
      <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
        <div className="text-3xl mb-2">✅</div>
        <p className="text-gray-600 text-sm font-medium">Completed</p>
        <p className="text-3xl font-bold text-green-600">{analytics.completedTasks}</p>
      </div>

      {/* Pending Tasks */}
      <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
        <div className="text-3xl mb-2">⏳</div>
        <p className="text-gray-600 text-sm font-medium">Pending</p>
        <p className="text-3xl font-bold text-blue-600">{analytics.pendingTasks}</p>
      </div>

      {/* Overdue Tasks */}
      <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
        <div className="text-3xl mb-2">⚠️</div>
        <p className="text-gray-600 text-sm font-medium">Overdue</p>
        <p className="text-3xl font-bold text-red-600">{analytics.overdueTasks}</p>
      </div>

      {/* Completion Rate */}
      <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
        <div className="text-3xl mb-2">🎯</div>
        <p className="text-gray-600 text-sm font-medium">Completion Rate</p>
        <p className={`text-3xl font-bold ${getCompletionColor(analytics.completionRate)}`}>
          {analytics.completionRate}%
        </p>
      </div>

      {/* Priority Breakdown */}
      <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition md:col-span-2 lg:col-span-5">
        <p className="text-gray-800 font-bold mb-4">📈 Priority Breakdown</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-red-50 rounded">
            <p className="text-red-600 font-bold text-2xl">{analytics.priorityBreakdown.high}</p>
            <p className="text-red-600 text-sm font-medium">High</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded">
            <p className="text-yellow-600 font-bold text-2xl">{analytics.priorityBreakdown.medium}</p>
            <p className="text-yellow-600 text-sm font-medium">Medium</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded">
            <p className="text-green-600 font-bold text-2xl">{analytics.priorityBreakdown.low}</p>
            <p className="text-green-600 text-sm font-medium">Low</p>
          </div>
        </div>
      </div>
    </div>
  );
}
