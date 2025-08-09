'use client';

import { Todo } from '@/types/todo';

const STORAGE_KEY = 'todos';

/**
 * Save todos to localStorage
 * @param todos Array of todos to save
 */
export const saveTodos = (todos: Todo[]): void => {
  try {
    // Check if we're in a browser environment
    if (typeof window !== 'undefined' && window.localStorage) {
      const todosJson = JSON.stringify(todos);
      localStorage.setItem(STORAGE_KEY, todosJson);
    }
  } catch (error) {
    console.error('Failed to save todos to localStorage:', error);
  }
};

/**
 * Load todos from localStorage
 * @returns Array of todos or empty array if none found
 */
export const loadTodos = (): Todo[] => {
  try {
    // Check if we're in a browser environment
    if (typeof window !== 'undefined' && window.localStorage) {
      const todosJson = localStorage.getItem(STORAGE_KEY);
      
      if (todosJson) {
        const todos = JSON.parse(todosJson);
        
        // Validate that the loaded data is an array
        if (Array.isArray(todos)) {
          // Validate each todo item has required properties
          return todos.filter((todo: any) => 
            todo && 
            typeof todo.id === 'number' && 
            typeof todo.text === 'string' && 
            typeof todo.completed === 'boolean'
          );
        }
      }
    }
  } catch (error) {
    console.error('Failed to load todos from localStorage:', error);
  }
  
  // Return empty array if localStorage is not available or data is invalid
  return [];
};

/**
 * Clear all todos from localStorage
 */
export const clearTodos = (): void => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (error) {
    console.error('Failed to clear todos from localStorage:', error);
  }
};

/**
 * Check if localStorage is available
 * @returns boolean indicating if localStorage is available
 */
export const isLocalStorageAvailable = (): boolean => {
  try {
    return typeof window !== 'undefined' && 
           window.localStorage !== undefined &&
           window.localStorage !== null;
  } catch (error) {
    return false;
  }
};