import { useState } from "react"

function TaskList({ tarefas, onAlternarConclusao, onExcluirTarefa, onEditarTarefa }) {
const [idEmEdicao, setIdEmEdicao] = useState(null)
const [tituloEditado, setTituloEditado] = useState('')

function iniciarEdicao(tarefa) {
  setIdEmEdicao(tarefa.id)
  setTituloEditado(tarefa.titulo)
}

function salvarEdicao() {
  if (tituloEditado.trim() === '') {
    return
  }

  onEditarTarefa(idEmEdicao, tituloEditado.trim())
  setIdEmEdicao(null)
  setTituloEditado('')
}

function cancelarEdicao() {
  setIdEmEdicao(null)
  setTituloEditado('')
}


    return (
        <section className="task-list">
            <h2> Minhas Tarefas </h2>

            <ul>
                {tarefas.map((tarefa) => (
                    <li key={tarefa.id} 
                    className={`task-card ${tarefa.concluida ? 'completed' : ''}`}>
                    
                        <label className="task-content">
                            <input
                            type="checkbox"
                            checked={tarefa.concluida}
                            onChange={() => onAlternarConclusao(tarefa.id)}
                            />

                            <span>{tarefa.titulo}</span>
                        </label>

                        <div className="task-actions">

                            <button
                                type="button"
                                className="edit-button"
                                aria-label={`Editar tarefa ${tarefa.titulo}`}>
                                    Editar
                            </button>

                            <button 
                                type="button"
                                className="delete-button"
                                onClick={() => onExcluirTarefa(tarefa.id)}
                                aria-label={`Excluir tarefa ${tarefa.titulo}`}>
                                    Excluir
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>

    )
}

export default TaskList