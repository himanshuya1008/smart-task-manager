import React from 'react';

export default function TaskList({ tasks, onEdit, onDelete, onToggleComplete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const isOverdue = (dueDate, completed) => {
    if (completed || !dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center">
        <p className="text-4xl mb-4">✨</p>
        <p className="text-gray-500 text-lg">No tasks yet. Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map(task => (
        <div
          key={task._id}
          className={`bg-white rounded-lg shadow-lg p-5 border-l-4 transition hover:shadow-xl ${
            task.completed
              ? 'border-l-green-500 opacity-75'
              : isOverdue(task.dueDate, task.completed)
              ? 'border-l-red-500 bg-red-50'
              : 'border-l-indigo-500'
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggleComplete(task)}
                  className="w-5 h-5 rounded cursor-pointer"
                />
                <h3
                  className={`text-lg font-semibold ${
                    task.completed ? 'line-through text-gray-500' : 'text-gray-800'
                  }`}
                >
                  {task.title}
                </h3>
              </div>

              {task.description && (
                <p className="text-gray-600 mt-2 ml-8">{task.description}</p>
              )}

              <div className="flex items-center gap-3 mt-3 ml-8">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getPriorityColor(task.priority)}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                </span>

                {task.dueDate && (
                  <span className={`text-sm ${isOverdue(task.dueDate, task.completed) ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
                    📅 {new Date(task.dueDate).toLocaleDateString()}
                    {isOverdue(task.dueDate, task.completed) && ' ⚠️ OVERDUE'}
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onEdit(task)}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-3 rounded transition"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(task._id)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded transition"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
