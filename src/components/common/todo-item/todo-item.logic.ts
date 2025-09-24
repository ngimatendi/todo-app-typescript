import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type KeyboardEvent,
} from 'react';
import type { UseLogicProps } from '../../../types/Todo';

export default function useLogic(props: UseLogicProps) {
  // Props
  const { id, todo, handleUpdate } = props;

  // Global states

  // Local states
  const [editText, setEditText] = useState<boolean>(false);
  const [newText, setNewText] = useState<string>(todo.text);

  // Refs

  // Hooks

  // Variables

  // Functions
  const handleSave = useCallback((): void => {
    if (newText.trim() !== '') {
      handleUpdate(id, newText.trim());
      setEditText(false);
    }
  }, [newText, handleUpdate, id]);

  const handleCancel = useCallback((): void => {
    setNewText(todo.text);
    setEditText(false);
  }, [todo.text]);

  const handleKeyPress = useCallback(
    (e: KeyboardEvent<HTMLInputElement>): void => {
      if (e.key === 'Enter') {
        handleSave();
      } else if (e.key === 'Escape') {
        handleCancel();
      }
    },
    [handleSave, handleCancel]
  );

  // useEffects
  useEffect(() => {
    setNewText(todo.text);
  }, [todo.text]);

  return useMemo(
    () => ({
      editText,
      setEditText,
      newText,
      setNewText,
      handleSave,
      handleCancel,
      handleKeyPress,
    }),
    [editText, newText, handleSave, handleCancel, handleKeyPress]
  );
}
