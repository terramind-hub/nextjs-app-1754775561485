import type { Metadata } from 'next';
import TodoApp from '@/components/TodoApp';

export const metadata: Metadata = {
  title: 'Todo App - Manage Your Tasks',
  description: 'A modern, responsive todo application built with Next.js and TypeScript. Add, complete, and organize your tasks with local storage persistence.',
  keywords: ['todo', 'tasks', 'productivity', 'nextjs', 'typescript'],
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Todo App
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Stay organized and get things done
          </p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6">
          <TodoApp />
        </div>
      </div>
    </main>
  );
}