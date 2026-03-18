import React from 'react'
import type { FilterType } from '../types'

interface FilterBarProps {
  currentFilter: FilterType
  onChangeFilter: (filter: FilterType) => void
  taskCount: number
}

export default function FilterBar({ 
  currentFilter, 
  onChangeFilter, 
  taskCount 
}: FilterBarProps) {
  const filterLabels: Record<FilterType, string> = {
    all: '全件',
    active: '未完了',
    completed: '完了済み'
  }

  return (
    <div className="px-6 py-4 bg-gray-50 border-b flex items-center justify-between">
      <span className="text-sm font-medium text-gray-700">
        {taskCount}件のタスク
      </span>

      <nav className="flex gap-2" aria-label="フィルタ">
        {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
          <button
            key={f}
            onClick={() => onChangeFilter(f)}
            className={`px-4 py-2 text-sm rounded-lg transition-all font-medium ${
              currentFilter === f 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-100 bg-white border border-gray-200'
            }`}
          >
            {filterLabels[f]}
          </button>
        ))}
      </nav>
    </div>
  )
}
