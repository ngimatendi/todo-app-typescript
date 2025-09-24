import type { Dispatch, SetStateAction } from 'react';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface TodoListProps {
  todos: Todo[];
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}

export interface TodoItemProps {
  id: number;
  todo: Todo;
  handleDelete: (id: number) => void;
  handleComplete: (id: number) => void;
  handleUpdate: (id: number, newText: string) => void;
}

export interface UseLogicProps {
  id: number;
  todo: Todo;
  handleUpdate: (id: number, newText: string) => void;
}

export interface TodoListUseLogicProps {
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}

export interface FormUseLogicProps {
  onCancel: () => void;
  setTodos: Dispatch<SetStateAction<Todo[]>>;
}
