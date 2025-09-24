import { useMemo, useState } from 'react';
import type { Todo } from '../../types/Todo';

export default function useLogic() {
  // Global states

  // Local states
  const [todos, setTodos] = useState<Todo[]>([]);
  const [showForm, setShowForm] = useState<boolean>(false);

  // Refs

  // Hooks

  // Variables

  // Functions

  // useEffects

  return useMemo(
    () => ({
      todos,
      setTodos,
      showForm,
      setShowForm,
    }),
    [showForm, todos]
  );
}
