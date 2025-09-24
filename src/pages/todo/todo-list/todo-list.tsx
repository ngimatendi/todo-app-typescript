import type { FC } from 'react';
import type { TodoListProps } from '../../../types/Todo';
import { styles } from './todo-list.styles';
import TodoItem from '../../../components/common/todo-item/todo-item';
import useLogic from './todo-list.logic';

const TodoList: FC<TodoListProps> = ({ todos, setTodos }) => {
  const { handleDelete, handleComplete, handleUpdate } = useLogic({ setTodos });

  return (
    <styles.ParentDiv>
      <styles.TodoListHeading>
        Tasks to do - {todos.filter((todo) => !todo.completed).length}
      </styles.TodoListHeading>
      <styles.StyledTodoList>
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
      </styles.StyledTodoList>
      <styles.TodoListHeading>
        Completed - {todos.filter((todo) => todo.completed).length}
      </styles.TodoListHeading>
      <styles.StyledTodoList>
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
      </styles.StyledTodoList>
    </styles.ParentDiv>
  );
};

export default TodoList;
