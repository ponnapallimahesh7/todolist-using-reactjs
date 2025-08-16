import { useState } from 'react';
import './App.css';
import {v4 as uuid}from "uuid";
function App() {

  const [todo,setTodo]=useState();
  const [todoList,setTodoList]=useState([]);

  const ontodoInputChange=(e)=>{
   setTodo(e.target.value);
  }
  const onclickChange=()=>{
   setTodoList([...todoList,{id:uuid(),todo:todo,isCompleted:false}])
    setTodo('');
    }
  const onclickDelete=(id)=>{
    const updatedTodoList=todoList.filter(val=>val.id!==id);
    setTodoList(updatedTodoList);
  }
  const oncheckChange=(id)=>{
    const updatedTodoList=todoList.map(todo=>todo.id===id?{...todo,isCompleted:!todo.isCompleted}:todo)
    setTodoList(updatedTodoList);
  }
  console.log(todoList)
  return(
    <>
    <div className='App main-decorate'>
    <div className='main1-decorate'>
      <h1>My wishlist</h1>
      <div className="input-container">
  <input
    className="input-decorate"
    value={todo}
    onChange={ontodoInputChange}
    placeholder="Add your wishlist here.."
  />
  <button
    className="button-decorate"
    onClick={onclickChange}
    disabled={!todo?.trim()} // disables when empty
  >
    ADD
  </button>
</div>
      <div>
      {todoList?.length > 0 && todoList.map(todo=> (
  <div key={todo.id} className="todo-item">
    <label>
      <input 
        onChange={()=>oncheckChange(todo.id)} 
        type='checkbox'
        checked={todo.isCompleted}
      />
      <span className={todo.isCompleted ? 'strike-through' : ""}>
        {todo.todo}
      </span>
    </label>
    <button 
      className='button-decorate' 
      onClick={()=>onclickDelete(todo.id)}
    >
      Delete
    </button>
  </div>
))}

      </div>
      
    </div>
    </div>
    </>
  )
}

export default App;
