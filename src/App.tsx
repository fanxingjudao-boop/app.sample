import { useState, useMemo } from 'react';
import React from 'react'
import { Task, Priority, filterTasks, sortTasksByPriority, generateId } from './types'
import type { FilterType } from './types'
import FilterBar from './components/FilterBar'
import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<FilterType>('all')

  const handleAddTask = (title: string, priority: Priority, date?: string, time?: string) => {
    // Use provided date/time or generate current timestamp if not provided
    let createdAt: string;
    if (date && time) {
      const taskDate = new Date(`${date}T${time}`);
      createdAt = taskDate.toISOString();
    } else {
      createdAt = new Date().toISOString();
    }

    const newTask: Task = {
      id: generateId(),
      title,
      completed: false,
      priority,
      createdAt,
    }
    setTasks(prev => [...prev, newTask])
  }

  const handleToggleComplete = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  const filteredAndSortedTasks = React.useMemo(() => {
    let result = filterTasks(tasks, filter)
    return sortTasksByPriority(result)
  }, [tasks, filter])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-[640px] bg-white rounded-lg shadow-md overflow-hidden">
        <header className="bg-blue-500 text-white px-6 py-4">
          <h1 className="text-xl font-bold">タスク管理アプリ</h1>
        </header>

        <TaskForm onAdd={handleAddTask} />

        <FilterBar 
          currentFilter={filter} 
          onChangeFilter={setFilter} 
          taskCount={tasks.length}
        />

        <div className="px-6 py-4">
          {filteredAndSortedTasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">タスクがありません</p>
          ) : (
            <TaskList 
              tasks={filteredAndSortedTasks} 
              onToggleComplete={handleToggleComplete} 
              onDelete={handleDeleteTask} 
            />
          )}
        </div>

        {tasks.length > 0 && (
          <footer className="bg-gray-50 px-6 py-3 text-sm text-gray-600 border-t">
            タスク数：{tasks.length} | 完了：{tasks.filter(t => t.completed).length}
          </footer>
        )}
      </div>
    </div>
  )
}
