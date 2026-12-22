function TaskStats ({ total, pendentes, concluidas}) {
    return (
        <section className="task-stats" aria-label="Estatísticas das tarefas">
            <div className="stat-card">
                <h3> Total </h3>
                <p>{total}</p>
            </div>

            <div className="stat-card">
                <h3> Pendentes </h3>
                <p>{pendentes}</p>
            </div>

            <div className="stat-card">
                <h3> Concluídas </h3>
                <p>{concluidas}</p>
            </div>
        </section>
    )
}

export default TaskStats