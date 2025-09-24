import styled from '@emotion/styled';

const ParentDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: start;
  border-radius: 20px;
`;

const TodoListHeading = styled.h2`
  font-size: 16px;
  color: white;
`;

const StyledTodoList = styled.ul`
  max-height: 342px;
  padding: 0;
  list-style-type: none;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: scroll;
  scrollbar-width: 5px;
`;

export const styles = {
  ParentDiv,
  TodoListHeading,
  StyledTodoList,
};
