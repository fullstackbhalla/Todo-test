'use client';

import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import AddTodoForm from '@/components/AddTodoForm'; // Make sure this path is correct
import TodoItem from '@/components/TodoItem';
import TodoStats from '@/components/TodoStats';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load todos from localStorage on initial render
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error('Failed to parse todos from localStorage:', error);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isInitialized]);

  const addTodo = (text: string) => {
    console.log('Adding todo:', text); // Debug log
    if (text.trim()) {
      const newTodo: Todo = {
        id: uuidv4(),
        text: text.trim(),
        completed: false,
      };
      setTodos([...todos, newTodo]);
    }
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => {
      if (todo.id === id && !todo.completed) {
        return { ...todo, completed: true };
      }
      else if (todo.id === id && todo.completed) {
        return { ...todo, completed: false };
      }
      else {
        return { ...todo, completed: false };
      }
    }));
  };

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Todo List
        </h1>
        
        <TodoStats todos={todos} />
        <AddTodoForm onAdd={addTodo} />
        
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {todos.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No todos yet. Add one above!
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onDelete={deleteTodo}
                  onToggle={toggleTodo}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}