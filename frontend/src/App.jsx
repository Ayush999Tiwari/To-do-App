import { useState } from 'react'
import './App.css'
import CreateTodo from './components/CreateTodo.jsx'
import Todos from './components/Todos.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <CreateTodo/>
      < Todos />
    </>
  )
}

export default App
