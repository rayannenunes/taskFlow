import { useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {
  const [tarefas, setTarefas] = useState([])

  // Adicionar uma nova tarefa
  function adicionarTarefa(titulo) {
    const novaTarefa = {
      id: crypto.randomUUID(),
      titulo: titulo,
      concluida: false
    }

    setTarefas((tarefasAtuais) => [...tarefasAtuais, novaTarefa])
  }

  // Alternar o status de conclusão da tarefa
  function alternarConclusao(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    )
  }

  // Excluir tarefas
  function excluirTarefa(id) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.filter((tarefa) =>
      tarefa.id !==id)
    )
  }

  // Editar tarefa
  function editarTarefa(id, novoTitulo) {
    setTarefas((tarefasAtuais) => 
      tarefasAtuais.map((tarefa) => 
      tarefa.id === id ? { ...tarefa, titulo: novoTitulo} : tarefa))
  }

  return (
    <main className="app-container">
      <header>
        <h1>TaskFlow</h1>
        <p>Organize suas tarefas de forma simples e eficiente.</p>
      </header>

      <TaskForm onAdicionarTarefa={adicionarTarefa} />

      <TaskList
        tarefas={tarefas}
        onAlternarConclusao={alternarConclusao}
        onExcluirTarefa={excluirTarefa}
        onEditarTarefa={editarTarefa}
      />
    </main>
  )
}

export default App