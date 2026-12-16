import { useState, useEffect, useRef } from "react"

function TaskList({ tarefas, onAlternarConclusao, onExcluirTarefa, onEditarTarefa }) {
const [idEmEdicao, setIdEmEdicao] = useState(null)
const [tituloEditado, setTituloEditado] = useState('')
const inputEdicaoRef = useRef(null)

useEffect(() => {
    if (idEmEdicao !== null) {
        inputEdicaoRef.current?.focus()
    }
}, [idEmEdicao])

useEffect(() => {
    if (idEmEdicao === null) return

    function handleKeyDown(event) {
        if (event.key === 'Escape') {
            setIdEmEdicao(null)
            setTituloEditado('')
        } 
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
        window.removeEventListener('keydown', handleKeyDown)
    }
}, [idEmEdicao])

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

            {tarefas.length === 0 && (
                <p className="empty-message">
                    Nunhuma tarefa cadastrada. Adicione sua primeira tarefa!
                </p>
            )}

            <ul>
                {tarefas.map((tarefa) => (
                    <li key={tarefa.id} 
                    className={`task-card ${tarefa.concluida ? 'completed' : ''}`}>
                    
                        <div className="task-content">
                            {idEmEdicao === tarefa.id ? (
                                <input
                                    ref={inputEdicaoRef}
                                    type="text"
                                    className="edit-input"
                                    value={tituloEditado}
                                    onChange={(event) => setTituloEditado(event.target.value)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter') {
                                            salvarEdicao()
                                        }

                                    }}
                                    aria-label="Editar título da tarefa"    
                                />
                            ) : (
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={tarefa.concluida}
                                        onChange={() => onAlternarConclusao(tarefa.id)}
                                    />
                                    <span>{tarefa.titulo}</span>
                                </label>
                                
                            )}
                        </div>

                        <div className="task-actions">
                            {idEmEdicao === tarefa.id ? (
                                <>
                                    <button
                                        type="button"
                                        className="save-button"
                                        onClick={salvarEdicao}
                                    >
                                        Salvar
                                    </button>

                                    <button
                                        type="button"
                                        className="cancel-button"
                                        onClick={cancelarEdicao}
                                    >
                                        Cancelar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        className="edit-button"
                                        onClick={() => iniciarEdicao(tarefa)}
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
                                </>
                            )}

            
                        </div>
                    </li>
                ))}
            </ul>
        </section>

    )
}

export default TaskList