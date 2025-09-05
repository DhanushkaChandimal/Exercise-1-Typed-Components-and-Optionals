import './App.css'
import type { Task } from './models/Task.model'
import TaskList from './components/TaskList'

function App() {
  const tasks: Task[] = [
    {
      id: 1,
      name: "task 1",
      status: "active"
    },
    {
      id: 2,
      name: "task 2",
      status: "active"
    },
    {
      name: "task 3",
      status: "active"
    }
  ]

  return (
    <>
      {tasks.map((task)=>(
        <TaskList {...task}/>
      ))}
      
    </>
  )
}

export default App
