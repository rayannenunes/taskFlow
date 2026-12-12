function TaskList({ tarefas, onAlternarConclusao }) {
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
                    </li>
                ))}
            </ul>
        </section>

    )
}

export default TaskList