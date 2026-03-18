import React from 'react'
import type { Task } from '../types'

interface TaskListProps {
  tasks: Task[]
  onToggleComplete: (id: string) => void
  onDelete: (id: string) => void
}

export default function TaskList({ tasks, onToggleComplete, onDelete }: TaskListProps) {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div 
          key={task.id}
          className={`p-4 border rounded-lg transition-all shadow-sm hover:shadow-md ${
            task.completed ? 'bg-gray-50 opacity-75' : 'bg-white hover:shadow-md'
          }`}
        >
          <div className="flex items-start gap-3">
            <button
              onClick={() => onToggleComplete(task.id)}
              className={`mt-1 w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                task.completed 
                  ? 'bg-green-500 border-green-500 text-white scale-100' 
                  : 'border-gray-300 hover:border-blue-500 hover:scale-105'
              }`}
            >
              {task.completed && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            <div className="flex-1 min-w-0">
              <p 
                className={`text-base font-medium truncate ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
              >
                {task.title}
              </p>
              
              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                task.priority === 'high' ? 'bg-red-100 text-red-700 border border-red-200' :
                task.priority === 'medium' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                'bg-green-100 text-green-700 border border-green-200'
              }`}>
                {task.priority === 'high' && '高優先度'}
                {task.priority === 'medium' && '中優先度'}
                {task.priority === 'low' && '低優先度'}
              </span>

              <p className="text-xs text-gray-400 mt-2">
                作成：{new Date(task.createdAt).toLocaleString('ja-JP')}
              </p>
            </div>

            <button
              onClick={() => onDelete(task.id)}
              className="text-gray-300 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50"
              aria-label="削除"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
