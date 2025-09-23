import { IoMdAddCircleOutline } from 'react-icons/io';
import TodoList from './components/TodoList';
import {
  AddButton,
  ContentDiv,
  Header,
  HeaderDiv,
  ParentDiv,
} from './styles/AppStyles';
import { useState } from 'react';
import AddTodo from './components/AddTodo';
import type { Todo } from './types/Todo';
import { ToastContainer } from 'react-toastify';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [showForm, setShowForm] = useState<boolean>(false);

  return (
    <ParentDiv>
      <ToastContainer />
      {showForm && (
        <AddTodo
          setTodos={setTodos}
          onCancel={(): void => setShowForm(false)}
        />
      )}
      <ContentDiv>
        <HeaderDiv>
          <Header>Todo App</Header>
          <AddButton onClick={(): void => setShowForm(!showForm)}>
            <IoMdAddCircleOutline /> Add
          </AddButton>
        </HeaderDiv>
        <TodoList
          todos={todos}
          setTodos={setTodos}
        />
      </ContentDiv>
    </ParentDiv>
  );
}

export default App;
