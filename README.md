# 💜 TaskFlow

Aplicação web de gerenciamento de tarefas desenvolvida com **React.js e JavaScript**, com foco no aprendizado e na aplicação prática de conceitos de desenvolvimento Full Stack.

O projeto permite organizar atividades de maneira simples e intuitiva, utilizando uma interface moderna, responsiva e com tema escuro.

## 🚀 Funcionalidades

### ✅ Implementadas
- Cadastro de novas tarefas.
- Validação de campos vazios.
- Listagem dinâmica de tarefas.
- Marcação de tarefas como concluídas.
- Possibilidade de reabrir tarefas concluídas.
- Diferenciação visual entre tarefas pendentes e concluídas.
- Interface responsiva com tema escuro.

### 🔄 Em desenvolvimento
- Exclusão de tarefas.
- Edição de tarefas.
- Filtros por status.
- Organização por prioridades.
- Dashboard com estatísticas.
- Integração com API REST.
- Persistência de dados em PostgreSQL.
- Autenticação de usuários.

## 🛠️ Tecnologias utilizadas

### Front-End
- **React.js:** construção da interface utilizando componentes.
- **JavaScript:** implementação da lógica da aplicação.
- **HTML5:** estruturação semântica.
- **CSS3:** estilização e responsividade.
- **Vite:** ambiente de desenvolvimento e build.

### Ferramentas
- **Git:** controle de versão.
- **GitHub:** hospedagem do código-fonte.
- **ESLint:** análise estática do código.
- **npm:** gerenciamento de dependências.

### Tecnologias planejadas
- **Python**
- **FastAPI**
- **PostgreSQL**
- **Docker**

## 📂 Estrutura do projeto

```text
taskflow/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   └── TaskList.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Como executar o projeto

### Pré-requisitos

É necessário ter instalado:

- Node.js
- npm
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/rayannenunes/taskFlow.git
```

### 2. Acesse a pasta do projeto

```bash
cd taskFlow
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse o endereço informado pelo Vite no terminal, normalmente:

http://localhost:5173/

## 🧠 Conceitos aplicados

Durante o desenvolvimento, são explorados conceitos como:

- Componentização com React.
- Gerenciamento de estado com `useState`.
- Comunicação entre componentes utilizando props.
- Manipulação de eventos com `onChange` e `onSubmit`.
- Renderização dinâmica de listas com `map()`.
- Atualização imutável de arrays e objetos.
- Renderização condicional.
- Formulários controlados.
- Estilização responsiva com CSS.

## 📌 Status do projeto

🚧 **Em desenvolvimento**

Atualmente, o TaskFlow funciona no Front-End, com armazenamento temporário das tarefas no estado do React.

As tarefas ainda não são persistidas. Ao atualizar a página, os dados cadastrados são perdidos.

A próxima etapa será ampliar as funcionalidades de gerenciamento e, posteriormente, desenvolver o Back-End utilizando Python e FastAPI.

## 👩‍💻 Desenvolvedora

**[Rayanne Nunes](https://github.com/rayannenunes)**

Projeto desenvolvido para estudos, aprimoramento de habilidades técnicas e construção de portfólio profissional em Desenvolvimento Full Stack.
