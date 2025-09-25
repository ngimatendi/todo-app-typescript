import type { Todo } from '../../../pages/todo/todo.utils';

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
