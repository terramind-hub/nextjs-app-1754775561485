'use client';

import { useState, useEffect } from 'react';
import { Todo, TodoFilter } from '@/types/todo';
import { loadTodos, saveTodos } from '@/lib/localStorage';
import { seedTodos } from '@/lib/data';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilters from '@/components/TodoFilters';
import TodoStats from '@/components/TodoStats';

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = loadTodos();
    if (savedTodos.length > 0) {
      setTodos(savedTodos);
    } else {
      // Use seed data if no saved todos
      setTodos(seedTodos);
    }
    setIsLoaded(true);
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    if (isLoaded) {
      saveTodos(todos);
    }
  }, [todos, isLoaded]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.completed).length;

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-8">
            <h1 className="text-3xl font-bold text-white text-center">
              Todo App
            </h1>
            <p className="text-blue-100 text-center mt-2">
              Stay organized and get things done
            </p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Add Todo Input */}
            <TodoInput onAddTodo={addTodo} />

            {/* Stats */}
            <TodoStats
              activeTodosCount={activeTodosCount}
              completedTodosCount={completedTodosCount}
              totalTodosCount={todos.length}
            />

            {/* Filters */}
            <TodoFilters
              currentFilter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
              hasCompletedTodos={completedTodosCount > 0}
            />

            {/* Todo List */}
            <TodoList
              todos={filteredTodos}
              onToggleTodo={toggleTodo}
              onDeleteTodo={deleteTodo}
            />

            {/* Empty State */}
            {todos.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 dark:text-gray-500 text-lg">
                  No todos yet. Add one above to get started!
                </div>
              </div>
            )}

            {/* Filtered Empty State */}
            {todos.length > 0 && filteredTodos.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 dark:text-gray-500 text-lg">
                  No {filter} todos found.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 dark:text-gray-400 text-sm">
          Built with Next.js and Tailwind CSS
        </div>
      </div>
    </div>
  );
}