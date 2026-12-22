import { useState } from 'react'
import './App.css'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskStats from './components/TaskStats'
import TaskFilters from './components/TaskFilters'

function App() {
  const [tarefas, setTarefas] = useState([])

  const [filtro, setFiltro] = useState('todas')

  const totalTarefas = tarefas.length 

  const tarefasConcluidas = tarefas.filter (
    (tarefa) => tarefa.concluida
  ).length

  const tarefasPendentes = totalTarefas - tarefasConcluidas

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === 'pendentes') {
      return !tarefa.concluida
    }

    if (filtro === 'concluidas') {
      return tarefa.concluida
    }

    return true 
  })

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

      <TaskStats 
        total={totalTarefas}
        pendentes={tarefasPendentes}
        concluidas={tarefasConcluidas}
      />

      <TaskFilters 
        filtro={filtro}
        onAlterarFiltro={setFiltro}
      />

      <TaskList
        tarefas={tarefasFiltradas}
        onAlternarConclusao={alternarConclusao}
        onExcluirTarefa={excluirTarefa}
        onEditarTarefa={editarTarefa}
      />
    </main>
  )
}

export default App