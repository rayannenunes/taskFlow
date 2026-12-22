function TaskFilters ({filtro, onAlterarFiltro}) {
    return (
        <div className="task-filters" role="group" aria-label="Filtrar tarefas">
            <button
                type="button"
                className={filtro === 'todas' ? 'active' : ''}
                onClick={() => onAlterarFiltro('todas')}
                aria-pressed={filtro === 'todas'}
            >
                Todas
            </button>

            <button
                type="button"
                className={filtro === 'pendentes' ? 'active' : ''}
                onClick={() => onAlterarFiltro('pendentes')}
                aria-pressed={filtro === 'pendentes'}
            >
                Pendentes
            </button>

            <button
                type="button"
                className={filtro === 'concluidas' ? 'active' : ''}
                onClick={() => onAlterarFiltro('concluidas')}
                aria-pressed={filtro === 'concluidas'}
            >
                Concluidas
            </button>
        </div>
    )
}

export default TaskFilters