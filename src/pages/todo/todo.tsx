import { IoMdAddCircleOutline } from 'react-icons/io';
import { ToastContainer } from 'react-toastify';
import { styles } from './todo.styles';
import AddTodo from './add-todo/add-todo';
import TodoList from './todo-list/todo-list';
import useLogic from './todo.logic';

function Todo() {
  const { todos, setTodos, showForm, setShowForm } = useLogic();

  return (
    <styles.ParentDiv>
      <ToastContainer />
      {showForm && (
        <AddTodo
          setTodos={setTodos}
          onCancel={(): void => setShowForm(false)}
        />
      )}
      <styles.ContentDiv>
        <styles.HeaderDiv>
          <styles.Header>Todo App</styles.Header>
          <styles.AddButton onClick={(): void => setShowForm(!showForm)}>
            <IoMdAddCircleOutline /> Add
          </styles.AddButton>
        </styles.HeaderDiv>
        <TodoList
          todos={todos}
          setTodos={setTodos}
        />
      </styles.ContentDiv>
    </styles.ParentDiv>
  );
}

export default Todo;
