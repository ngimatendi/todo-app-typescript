import type { Dispatch, SetStateAction } from 'react';
import type { Todo } from './Todo';

export interface FormInputs {
  taskName: string;
}

export interface AddTodoProps {
  onCancel: () => void;
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}
