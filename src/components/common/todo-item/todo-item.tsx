import { TiTick, TiDelete } from 'react-icons/ti';
import { MdDeleteForever } from 'react-icons/md';
import { type ChangeEvent, type FC } from 'react';
import type { TodoItemProps } from '../../../types/Todo';
import { styles } from './todo-item.styles';
import useLogic from './todo-item.logic';

const TodoItem: FC<TodoItemProps> = ({
  id,
  todo,
  handleDelete,
  handleComplete,
  handleUpdate,
}) => {
  const {
    editText,
    setEditText,
    newText,
    setNewText,
    handleSave,
    handleKeyPress,
  } = useLogic({
    id,
    todo,
    handleUpdate,
  });

  return (
    <styles.StyledTodoItems key={id}>
      {editText ? (
        <styles.TodoInput
          value={newText}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setNewText(e.target.value)
          }
          onKeyDown={handleKeyPress}
          onBlur={handleSave}
          autoFocus
        />
      ) : (
        <styles.TodoText onClick={(): void => setEditText(true)}>
          {todo.text}
        </styles.TodoText>
      )}
      <styles.TodoActions>
        <styles.ActionButton>
          {todo.completed ? (
            <TiDelete
              onClick={(): void => handleComplete(id)}
              size={24}
              color="red"
            />
          ) : (
            <TiTick
              onClick={(): void => {
                handleComplete(id);
              }}
              size={24}
              color="green"
            />
          )}
        </styles.ActionButton>
        <styles.ActionButton>
          <MdDeleteForever
            onClick={(): void => handleDelete(id)}
            size={24}
            color="red"
          />
        </styles.ActionButton>
      </styles.TodoActions>
    </styles.StyledTodoItems>
  );
};

export default TodoItem;
