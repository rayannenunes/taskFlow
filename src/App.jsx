import { useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'


function App() {
  const [tarefas, setTarefas] = useState([])

  function adicionarTarefa(titulo){
    const novaTarefa = {
      id: crypto.randomUUID(), 
      titulo: titulo
    }

    setTarefas((tarefasAtuais) => [...tarefasAtuais, novaTarefa])
  }

  return (
   <main className='app-container'>
    <header>
      <h1> TaskFlow </h1>
      <p> Organize suas tarefas de forma simples e eficiente. </p>
    </header>

    <TaskForm onAdicionarTarefa={adicionarTarefa} />

    <TaskList tarefas={tarefas} />

   </main>
  )
}

export default App
