import { useState } from 'react';
import React from 'react'
import type { Priority, Task } from '../types'

interface TaskFormProps {
  onAdd: (title: string, priority: Priority, date?: string, time?: string) => void
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  
  // Helper to round minutes to nearest 5-minute increment
  const roundTimeToFiveMinutes = (timeStr: string): string => {
    const [hours, minutes] = timeStr.split(':').map(Number)
    const roundedMinutes = Math.round(minutes / 5) * 5
    return `${String(hours).padStart(2, '0')}:${String(roundedMinutes).padStart(2, '0')}`
  }

  // Initialize with current time rounded to 5-minute increments
  const [time, setTime] = useState<string>(() => {
    const now = new Date()
    return roundTimeToFiveMinutes(now.toTimeString().slice(0, 5))
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    
    // Format date and time for Task creation
    const taskDate = new Date(`${date}T${time}`)
    const formattedDate = taskDate.toISOString().split('T')[0]
    
    onAdd(title.trim(), priority, formattedDate, time)
    setTitle('')
    setPriority('medium')
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 border-b bg-white">
      <div className="mb-5">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タスクを入力..."
          className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex gap-6 mb-5">
        <div className="flex-1">
          <label htmlFor="date-input" className="block text-sm font-medium text-gray-700 mb-2">日付</label>
          <input
            id="date-input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        <div className="flex-1">
          <label htmlFor="time-input" className="block text-sm font-medium text-gray-700 mb-2">時刻</label>
          <input
            id="time-input"
            type="time"
            value={time}
            onChange={(e) => setTime(roundTimeToFiveMinutes(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        {(['high', 'medium', 'low'] as Priority[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPriority(p)}
            className={`px-4 py-2 text-sm rounded-lg transition-all font-medium ${
              priority === p 
                ? p === 'high' ? 'bg-red-500 text-white shadow-md' 
                : p === 'medium' ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-green-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-300'
            }`}
          >
            {p === 'high' && '高'}
            {p === 'medium' && '中'}
            {p === 'low' && '低'}
          </button>
        ))}
      </div>

      <button
        type="submit"
        disabled={!title.trim()}
        className="w-full bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium shadow-sm"
      >
        タスクを追加
      </button>
    </form>
  )
}
