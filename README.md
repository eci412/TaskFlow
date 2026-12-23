# TaskFlow — Sistema de Gerenciamento de Tarefas

## 1. Apresentação do Projeto

O **TaskFlow** é uma aplicação web desenvolvida para auxiliar na organização e no gerenciamento de tarefas. O sistema permite cadastrar, visualizar, atualizar e excluir atividades, oferecendo uma interface simples e objetiva para acompanhar o andamento das demandas.

O projeto foi desenvolvido como atividade acadêmica da disciplina **Software Engineering**, com o propósito de aplicar conceitos de engenharia de software, desenvolvimento web, controle de versão, testes automatizados e integração contínua.

## 2. Objetivos

O desenvolvimento do TaskFlow tem como principais objetivos:

- Aplicar conceitos de engenharia de software em um projeto prático.
- Desenvolver uma aplicação web com integração entre Front-End e Back-End.
- Implementar operações CRUD para gerenciamento de tarefas.
- Organizar o desenvolvimento por meio de metodologia ágil e Kanban.
- Utilizar Git e GitHub para controle de versão.
- Automatizar a execução de testes e a análise da qualidade do código.

## 3. Tecnologias Utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| HTML5 | Estrutura da interface |
| CSS3 | Estilização e apresentação visual |
| JavaScript | Lógica da aplicação |
| Node.js | Ambiente de execução |
| Express.js | Construção da API REST |
| Jest | Testes automatizados |
| Supertest | Testes das rotas HTTP |
| ESLint | Análise estática e padronização do código |
| Git e GitHub | Controle de versão e hospedagem |
| GitHub Actions | Integração contínua (CI) |

## 4. Funcionalidades do Sistema

O TaskFlow disponibiliza as seguintes funcionalidades:

- **Cadastrar tarefas:** permite inserir título, descrição e prioridade.
- **Listar tarefas:** apresenta as atividades cadastradas.
- **Atualizar tarefas:** permite modificar o status de uma atividade.
- **Excluir tarefas:** remove atividades cadastradas.
- **Classificar prioridades:** permite identificar a prioridade de cada tarefa.
- **Acompanhar status:** organiza as atividades entre A Fazer, Em andamento e Concluída.
- **Buscar tarefas:** permite localizar atividades pelo título utilizando um campo de pesquisa.

## 5. Estrutura do Projeto

```text
TaskFlow/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
├── src/
│   ├── public/
│   │   ├── css/
│   │   │   └── style.css
│   │   ├── js/
│   │   │   └── app.js
│   │   └── index.html
│   └── server/
│       ├── routes/
│       │   ├── index.js
│       │   └── tasks.js
│       ├── app.js
│       └── server.js
├── tests/
│   └── tasks.test.js
├── .gitignore
├── eslint.config.js
├── package.json
└── README.md
```

## 6. Instalação e Execução

### Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js instalado.
- npm disponível no terminal.
- Git instalado (opcional para clonar o repositório).

### Clonagem do repositório

```bash
git clone https://github.com/eci412/TaskFlow.git
cd TaskFlow
```

### Instalação das dependências

```bash
npm install
```

### Inicialização do servidor

```bash
npm start
```

Após a inicialização, a API estará disponível em:

`http://localhost:3000`

Para verificar o funcionamento, acesse o endereço pelo navegador. A resposta deverá apresentar uma mensagem indicando que a API TaskFlow está funcionando.

## 7. API REST

A aplicação utiliza uma API REST para realizar as operações de gerenciamento das tarefas.

| Método HTTP | Rota | Descrição |
|---|---|---|
| GET | `/api/tasks` | Lista as tarefas |
| POST | `/api/tasks` | Cadastra uma nova tarefa |
| PUT | `/api/tasks/:id` | Atualiza uma tarefa |
| DELETE | `/api/tasks/:id` | Exclui uma tarefa |

A API utiliza respostas HTTP para indicar o resultado das operações e validar os dados recebidos.

**Observação:** nesta versão, as tarefas são armazenadas em memória. Portanto, os dados cadastrados são reiniciados quando o servidor é encerrado.

## 8. Testes automatizados

O projeto utiliza Jest e Supertest para executar testes automatizados e verificar o funcionamento da API REST.

Atualmente, o sistema possui 10 testes automatizados:

1. Listagem de todas as tarefas.
2. Cadastro de uma nova tarefa.
3. Validação de cadastro sem título.
4. Validação de título contendo apenas espaços.
5. Tentativa de atualização de uma tarefa inexistente.
6. Atualização do status de uma tarefa.
7. Remoção de espaços excedentes no título durante a atualização.
8. Validação de atualização com título vazio.
9. Tentativa de exclusão de uma tarefa inexistente.
10. Exclusão de uma tarefa.

Para executar os testes, utilize o comando:

```bash
npm test

## 9. Integração Contínua (CI)

O projeto utiliza **GitHub Actions** para automatizar a validação do código.

O fluxo de integração contínua é executado em eventos de envio de alterações para a branch principal (`main`) e em solicitações de integração (`pull requests`).

O workflow realiza as seguintes etapas:

1. Obtém o código do repositório.
2. Configura o ambiente Node.js.
3. Instala as dependências.
4. Executa o ESLint.
5. Executa os testes automatizados.

Essa automação permite identificar falhas durante o desenvolvimento e verificar se as alterações mantêm o funcionamento esperado do sistema.

## 10. Metodologia Ágil

O desenvolvimento foi organizado com base nos princípios da metodologia ágil, utilizando o **GitHub Projects** como quadro Kanban.

As atividades foram distribuídas em três colunas:

- **To Do:** atividades pendentes.
- **In Progress:** atividades em desenvolvimento.
- **Done:** atividades concluídas.

Essa organização permite acompanhar o progresso, visualizar prioridades e manter o controle das etapas do projeto.

## 11. Mudança de Escopo

Durante o desenvolvimento, foi identificada a possibilidade de ampliar as funcionalidades inicialmente previstas.

Foi implementada uma funcionalidade adicional de **busca de tarefas**, permitindo localizar atividades pelo título diretamente na interface do sistema.

A funcionalidade foi testada manualmente, verificando a localização de tarefas existentes e o comportamento apresentado quando nenhuma tarefa corresponde ao termo pesquisado.

Essa alteração ampliou o escopo inicial do projeto e demonstrou a possibilidade de adaptar o desenvolvimento conforme as necessidades identificadas durante o processo.

## 12. Considerações Finais

O desenvolvimento do TaskFlow proporcionou a aplicação prática de conceitos fundamentais da Engenharia de Software, incluindo organização de requisitos, desenvolvimento de aplicações web, controle de versão, testes automatizados e integração contínua.

Além da implementação técnica, o projeto demonstra a importância do planejamento, da documentação e do acompanhamento das atividades para a construção de um software organizado, testável e de fácil manutenção.

## 13. Autoria

Projeto acadêmico desenvolvido para a disciplina **Software Engineering**.

**Repositório:** https://github.com/eci412/TaskFlow