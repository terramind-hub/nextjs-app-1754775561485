'use client';

import { Button } from '@/components/ui/button';

interface TodoStatsProps {
  activeCount: number;
  onClearCompleted: () => void;
}

function TodoStats({ activeCount, onClearCompleted }: TodoStatsProps) {
  return (
    <div className="flex items-center justify-between p-4 border-t bg-gray-50 dark:bg-gray-800">
      <span className="text-sm text-gray-600 dark:text-gray-400">
        {activeCount === 0 
          ? 'No active items' 
          : `${activeCount} item${activeCount === 1 ? '' : 's'} left`
        }
      </span>
      
      <Button
        variant="outline"
        size="sm"
        onClick={onClearCompleted}
        className="text-sm"
      >
        Clear completed
      </Button>
    </div>
  );
}

export default TodoStats;