import {useState} from 'react'


function TaskForm({onAdicionarTarefa}) {
    const [titulo, setTitulo] = useState ('')

    //função responsável por tratar o formulário
    function handleSubmit(event){
        event.preventDefault()

        if (titulo.trim() === '') {
            alert('Digite uma tarefa antes de adicionar!')
            return
        }

        onAdicionarTarefa(titulo.trim())

        setTitulo('')
    }

    return (
        <div>
            <h2> Nova Terefa </h2>

            <form onSubmit={handleSubmit}>
                <input 
                type ="text"
                placeholder="Digite uma tarefa"
                value={titulo}
                onChange={(event) => setTitulo (event.target.value)}
                />

                <button type="submit">
                    Adicionar
                </button>
            </form>
        </div>
    )
}

export default TaskForm 