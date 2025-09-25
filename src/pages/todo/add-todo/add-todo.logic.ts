import { useMemo, useCallback } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { toast } from 'react-toastify';
import type { FormInputs, FormUseLogicProps } from './add-todo.utils';

export default function useLogic(props: FormUseLogicProps) {
  // Props
  const { onCancel, setTodos } = props;

  // Global states

  // Local states
  const { register, handleSubmit } = useForm<FormInputs>();

  // Refs

  // Hooks

  // Variables

  // Functions
  const onSubmit: SubmitHandler<FormInputs> = useCallback(
    (data): void => {
      setTodos((prev) => [
        ...prev,
        { id: prev.length + 1, text: data.taskName, completed: false },
      ]);
      toast.success('Task added successfully!');
      onCancel();
    },
    [setTodos, onCancel]
  );

  const handleCancel = useCallback((): void => {
    onCancel();
  }, [onCancel]);

  // useEffects

  return useMemo(
    () => ({
      register,
      handleSubmit,
      onSubmit,
      handleCancel,
    }),
    [handleCancel, handleSubmit, onSubmit, register]
  );
}
