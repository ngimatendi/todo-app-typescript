import styled from '@emotion/styled';

export const StyledTodoItems = styled.li`
  width: 432px;
  background-color: white;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 10px;
  font-family: 'Source Code Pro', monospace;
`;

export const TodoText = styled.p``;

export const TodoInput = styled.input`
  padding: 0 20px;
  background: transparent;
  border: none;
  font-family: inherit;
  font-size: inherit;
  color: inherit;
  outline: none;
`;

export const TodoActions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const ActionButton = styled.button`
  all: unset;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
`;
