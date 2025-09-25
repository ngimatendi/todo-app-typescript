import type { Dispatch, SetStateAction } from 'react';
import type { Todo } from '../todo.utils';
export interface AddTodoProps {
  onCancel: () => void;
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}

export interface FormInputs {
  taskName: string;
}

export interface FormUseLogicProps {
  onCancel: () => void;
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}
