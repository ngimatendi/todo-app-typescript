import styled from '@emotion/styled';

const StyledTodoItems = styled.li`
  width: 432px;
  background-color: white;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 10px;
  font-family: 'Source Code Pro', monospace;
`;

const TodoText = styled.p``;

const TodoInput = styled.input`
  padding: 0 20px;
  background: transparent;
  border: none;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  outline: none;
`;

const TodoActions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const ActionButton = styled.button`
  all: unset;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const styles = {
  StyledTodoItems,
  TodoText,
  TodoInput,
  TodoActions,
  ActionButton,
};
