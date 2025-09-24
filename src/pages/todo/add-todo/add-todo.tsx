import type { FC } from 'react';
import type { AddTodoProps } from '../../../types/Form';
import { styles } from './add-todo.styles';
import useLogic from './add-todo.logic';

const AddTodo: FC<AddTodoProps> = ({ onCancel, setTodos }) => {
  const { register, handleSubmit, onSubmit, handleCancel } = useLogic({
    onCancel,
    setTodos,
  });

  return (
    <styles.FormParentDiv>
      <styles.FormSecondParentDiv>
        <styles.FormHeader>Add Task</styles.FormHeader>
        <styles.StyledForm onSubmit={handleSubmit(onSubmit)}>
          <styles.InputDiv>
            <styles.StyledLabel>Task Name:</styles.StyledLabel>
            <styles.StyledInput {...register('taskName')} />
          </styles.InputDiv>

          <styles.ButtonDiv>
            <styles.CancelButton
              onClick={handleCancel}
              type="button"
            >
              Cancel
            </styles.CancelButton>
            <styles.SubmitButton type="submit" />
          </styles.ButtonDiv>
        </styles.StyledForm>
      </styles.FormSecondParentDiv>
    </styles.FormParentDiv>
  );
};

export default AddTodo;
