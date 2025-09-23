import { TiTick, TiDelete } from 'react-icons/ti';
import { MdDeleteForever } from 'react-icons/md';
import {
  ActionButton,
  StyledTodoItems,
  TodoActions,
  TodoText,
  TodoInput,
} from '../styles/TodoItem';
import { useState, type ChangeEvent, type FC, type KeyboardEvent } from 'react';
import type { TodoItemProps } from '../types/Todo';

const TodoItem: FC<TodoItemProps> = ({
  id,
  todo,
  handleDelete,
  handleComplete,
  handleUpdate,
}) => {
  const [editText, setEditText] = useState<boolean>(false);
  const [newText, setNewText] = useState<string>(todo.text);

  const handleSave = (): void => {
    if (newText.trim() !== '') {
      handleUpdate(id, newText.trim());
      setEditText(false);
    }
  };

  const handleCancel = (): void => {
    setNewText(todo.text);
    setEditText(false);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <StyledTodoItems key={id}>
      {editText ? (
        <TodoInput
          value={newText}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setNewText(e.target.value)
          }
          onKeyDown={handleKeyPress}
          onBlur={handleSave}
          autoFocus
        />
      ) : (
        <TodoText onClick={(): void => setEditText(true)}>{todo.text}</TodoText>
      )}
      <TodoActions>
        <ActionButton>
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
        </ActionButton>
        <ActionButton>
          <MdDeleteForever
            onClick={(): void => handleDelete(id)}
            size={24}
            color="red"
          />
        </ActionButton>
      </TodoActions>
    </StyledTodoItems>
  );
};

export default TodoItem;
