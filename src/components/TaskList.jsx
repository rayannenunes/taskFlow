function TaskList({ tarefas }) {
    return (
        <section className="task-list">
            <h2> Minhas Tarefas </h2>

            <ul>
                {tarefas.map((tarefa) => (
                    <li key={tarefa.id} className="task-card">
                        <span>{tarefa.titulo}</span>
                    </li>
                ))}
            </ul>
        </section>

    )
}

export default TaskList