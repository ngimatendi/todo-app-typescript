import type { FC } from 'react';
import { ParentDiv, StyledTodoList, TodoListHeading } from '../styles/TodoList';
import TodoItem from './TodoItem';
import type { TodoListProps } from '../types/Todo';

const TodoList: FC<TodoListProps> = ({ todos, setTodos }) => {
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

  return (
    <ParentDiv>
      <TodoListHeading>
        Tasks to do - {todos.filter((todo) => !todo.completed).length}
      </TodoListHeading>
      <StyledTodoList>
        {todos
          .filter((todo) => !todo.completed)
          .map((todo) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              todo={todo}
              handleDelete={handleDelete}
              handleComplete={handleComplete}
              handleUpdate={handleUpdate}
            />
          ))}
      </StyledTodoList>
      <TodoListHeading>
        Completed - {todos.filter((todo) => todo.completed).length}
      </TodoListHeading>
      <StyledTodoList>
        {todos
          .filter((todo) => todo.completed)
          .map((todo) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              todo={todo}
              handleDelete={handleDelete}
              handleComplete={handleComplete}
              handleUpdate={handleUpdate}
            />
          ))}
      </StyledTodoList>
    </ParentDiv>
  );
};

export default TodoList;
