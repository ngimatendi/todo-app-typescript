import { useMemo } from 'react';
import type { TodoListUseLogicProps } from '../../../types/Todo';

export default function useLogic(props: TodoListUseLogicProps) {
  // Props
  const { setTodos } = props;

  // Global states

  // Local states

  // Refs

  // Hooks

  // Variables

  // Functions
  const handleDelete = (id: number): void => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleComplete = (id: number): void => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleUpdate = (id: number, newText: string): void => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  // useEffects

  return useMemo(() => ({ handleDelete, handleComplete, handleUpdate }), []);
}
