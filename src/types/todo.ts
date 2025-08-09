// Todo interface representing a single todo item
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

// Filter types for todo list filtering
export type FilterType = 'all' | 'active' | 'completed';

// Todo statistics interface
export interface TodoStats {
  total: number;
  active: number;
  completed: number;
}

// Todo action types for state management
export type TodoAction = 
  | { type: 'ADD_TODO'; payload: { text: string } }
  | { type: 'TOGGLE_TODO'; payload: { id: number } }
  | { type: 'DELETE_TODO'; payload: { id: number } }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'SET_TODOS'; payload: { todos: Todo[] } };

// Todo context type for React context
export interface TodoContextType {
  todos: Todo[];
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  clearCompleted: () => void;
  stats: TodoStats;
}