import { Todo } from '@/app/page';

interface TodoStatsProps {
  todos: Todo[];
}

export default function TodoStats({ todos }: TodoStatsProps) {
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const pendingTodos = totalTodos - completedTodos;

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-white rounded-lg shadow p-4 text-center">
        <div className="text-sm text-gray-600 mb-1">Total</div>
        <div className="text-3xl font-bold text-indigo-600">{totalTodos}</div>
      </div>
      <div className="bg-white rounded-lg shadow p-4 text-center">
        <div className="text-sm text-gray-600 mb-1">Completed</div>
        <div className="text-3xl font-bold text-green-600">{completedTodos}</div>
      </div>
      <div className="bg-white rounded-lg shadow p-4 text-center">
        <div className="text-sm text-gray-600 mb-1">Pending</div>
        <div className="text-3xl font-bold text-yellow-600">{pendingTodos}</div>
      </div>
    </div>
  );
}