import type { Dispatch, SetStateAction } from 'react';
import type { Todo } from '../todo.utils';

export interface TodoListProps {
  todos: Todo[];
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}

export interface TodoListUseLogicProps {
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}
