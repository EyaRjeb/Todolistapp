import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import TodoItems from './TodoItems';
import AddTodo from './AddTodo';
 
const TodoList = () => {
  const todos = useSelector(state => state.todo.todolist);
  console.log(todos);

  const [showdone, setshowdone] = useState(false);

  // Filtrer les tâches
  const filteredTodos = showdone 
    ? todos.filter(todo => todo.isDone === true)
    : todos.filter(todo => todo.isDone === false);

  return (
    <div className='todo-list'>
      <AddTodo />
      <button onClick={() => setshowdone(!showdone)}>
        {showdone ? "Show undone" : "Show done"}
      </button>
      {filteredTodos.map((todo) => (
        <TodoItems key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
 
export default TodoList;
