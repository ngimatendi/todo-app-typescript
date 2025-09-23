import { useForm, type SubmitHandler } from 'react-hook-form';
import type { AddTodoProps, FormInputs } from '../types/Form';
import {
  ButtonDiv,
  CancelButton,
  FormHeader,
  FormParentDiv,
  FormSecondParentDiv,
  InputDiv,
  StyledForm,
  StyledInput,
  StyledLabel,
  SubmitButton,
} from '../styles/AddTodo';
import type { FC } from 'react';
import { toast } from 'react-toastify';

const AddTodo: FC<AddTodoProps> = ({ onCancel, setTodos }) => {
  const { register, handleSubmit } = useForm<FormInputs>();
  const onSubmit: SubmitHandler<FormInputs> = (data): void => {
    setTodos((prev) => [
      ...prev,
      { id: prev.length + 1, text: data.taskName, completed: false },
    ]);
    toast.success('Task added successfully!');
    onCancel();
  };

  const handleCancel = (): void => {
    onCancel();
  };

  return (
    <FormParentDiv>
      <FormSecondParentDiv>
        <FormHeader>Add Task</FormHeader>
        <StyledForm onSubmit={handleSubmit(onSubmit)}>
          <InputDiv>
            <StyledLabel>Task Name:</StyledLabel>
            <StyledInput {...register('taskName')} />
          </InputDiv>

          <ButtonDiv>
            <CancelButton
              onClick={handleCancel}
              type="button"
            >
              Cancel
            </CancelButton>
            <SubmitButton type="submit" />
          </ButtonDiv>
        </StyledForm>
      </FormSecondParentDiv>
    </FormParentDiv>
  );
};

export default AddTodo;
