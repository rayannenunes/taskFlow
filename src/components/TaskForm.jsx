import useState from 'react'

const [titulo, setTitulo] = useState ('')

function TaskForm() {
    return (
        <div>
            <h2> Nova Terefa </h2>

            <forms>
                <input 
                type ="text"
                placeholder="Digite uma tarefa"
                value={titulo}
                onChange={(event) => setTitulo (event.target.value)}
                />

                <button type="submit">
                    Adicionar
                </button>
            </forms>
        </div>
    )
}

export default TaskForm 