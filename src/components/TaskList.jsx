function TaskList({ tarefas }) {
    return(
        <div>
            <h2> Minhas Tarefas </h2>

            <ul>
                {tarefas.map((tarefa) => (
                    <li key={tarefa.id}>
                        {tarefa.titulo}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TaskList