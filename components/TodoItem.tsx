import { Todo } from '@/app/page';
import { Trash2, CheckCircle, Circle } from 'lucide-react';

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export default function TodoItem({ todo, onDelete, onToggle }: TodoItemProps) {
  return (
    <li className="flex items-center gap-3 p-4 hover:bg-gray-50 transition group">
      <button
        onClick={() => onToggle(todo.id)}
        className="focus:outline-none"
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed ? (
          <CheckCircle className="w-6 h-6 text-green-500" />
        ) : (
          <Circle className="w-6 h-6 text-gray-400 hover:text-indigo-500" />
        )}
      </button>
      
      <span
        className={`flex-1 text-lg ${
          todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
        }`}
      >
        {todo.text}
      </span>
      
      <button
        onClick={() => onDelete(todo.id)}
        className="text-gray-400 hover:text-red-500 focus:outline-none opacity-0 group-hover:opacity-100 transition"
        aria-label="Delete todo"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </li>
  );
}