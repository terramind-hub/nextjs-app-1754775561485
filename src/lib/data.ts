import { Todo } from '@/types/todo';

// Sample todos for initial state and fallback data
export const sampleTodos: Todo[] = [
  {
    id: 1,
    text: 'Learn Next.js fundamentals',
    completed: true,
    createdAt: new Date('2024-01-15T10:00:00Z'),
  },
  {
    id: 2,
    text: 'Build a todo application',
    completed: false,
    createdAt: new Date('2024-01-16T14:30:00Z'),
  },
  {
    id: 3,
    text: 'Implement local storage persistence',
    completed: false,
    createdAt: new Date('2024-01-17T09:15:00Z'),
  },
  {
    id: 4,
    text: 'Add filtering and search functionality',
    completed: false,
    createdAt: new Date('2024-01-17T16:45:00Z'),
  },
  {
    id: 5,
    text: 'Style with Tailwind CSS',
    completed: true,
    createdAt: new Date('2024-01-18T11:20:00Z'),
  },
];

// Export alias for consistency with other data patterns
export { sampleTodos as seedTodos };

// Helper function to get initial todos
export const getInitialTodos = (): Todo[] => {
  return sampleTodos;
};

// Helper function to generate a new todo ID
export const generateTodoId = (): number => {
  return Date.now() + Math.random();
};

// Default filter options
export const filterOptions = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
] as const;

export type FilterOption = typeof filterOptions[number]['value'];