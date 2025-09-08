import { useState } from "react"

export const ToDoList = () => {

    const [tasks, setTasks] = useState([])
    const [input, setInput] = useState('')

    const addTask = () => {
    const newText = input.trim();
    if (newText === '' || tasks.some(task => task.text === newText)) return; 
    const newTask = {
        id: Date.now(),   
        text: input
    }
        setTasks([...tasks, newTask]);
        setInput('');
    }

    const onAddTask = (event) =>{
        setInput(event.target.value)
    }

    const onDeleteTask = (id) =>{
        setTasks(tasks.filter(task => task.id !== id));
    }

  return (
    <>
        <h3>To Do List</h3>
        <input type="text" value={input} 
        placeholder="Ingresá la tarea"
        onChange={onAddTask}/>
        <button onClick={addTask}>Agregar Tarea</button>
        <ul>
           {tasks.map(task =>
                <li key={task.id}>{task.text} <button onClick={() => onDeleteTask(task.id)}>❌</button></li>
            )}
        </ul>
    </>
  )
}

