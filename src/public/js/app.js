
const API_URL = 'http://localhost:3000/api/tasks';

const formTarefa = document.getElementById('formTarefa');
const listaTarefas = document.getElementById('tarefas');
const campoBusca = document.getElementById('buscaTarefas');

let tarefasCarregadas = [];

// Exibir tarefas na tela
function exibirTarefas(tarefas) {
    listaTarefas.innerHTML = '';

    if (tarefasCarregadas.length === 0) {
        listaTarefas.textContent = 'Nenhuma tarefa cadastrada.';
        return;
    }

    if (tarefas.length === 0) {
        listaTarefas.textContent = 'Nenhuma tarefa encontrada.';
        return;
    }

    tarefas.forEach((tarefa) => {
        const card = document.createElement('div');
        card.className = 'tarefa';

        const titulo = document.createElement('h3');
        titulo.textContent = tarefa.titulo;

        const descricao = document.createElement('p');
        descricao.textContent = tarefa.descricao || 'Sem descrição';

        const prioridade = document.createElement('p');
        prioridade.textContent = `Prioridade: ${tarefa.prioridade}`;

        const status = document.createElement('p');
        status.textContent = `Status: ${tarefa.status}`;

        const botaoStatus = document.createElement('button');
        botaoStatus.textContent = 'Avançar status';
        botaoStatus.addEventListener('click', () => atualizarTarefa(tarefa));

        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = 'Excluir';
        botaoExcluir.addEventListener('click', () => excluirTarefa(tarefa.id));

        card.append(
            titulo,
            descricao,
            prioridade,
            status,
            botaoStatus,
            botaoExcluir
        );

        listaTarefas.appendChild(card);
    });
}

// Buscar e listar tarefas
async function carregarTarefas() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error('Erro ao buscar tarefas.');
        }

        tarefasCarregadas = await resposta.json();

        aplicarBusca();
    } catch (erro) {
        console.error('Erro ao carregar tarefas:', erro);
        listaTarefas.textContent = 'Não foi possível carregar as tarefas.';
    }
}

// Aplicar filtro de busca
function aplicarBusca() {
    const termo = campoBusca.value.trim().toLowerCase();

    const tarefasFiltradas = tarefasCarregadas.filter((tarefa) =>
        tarefa.titulo.toLowerCase().includes(termo)
    );

    exibirTarefas(tarefasFiltradas);
}

// Pesquisar tarefas enquanto digita
campoBusca.addEventListener('input', aplicarBusca);

// Cadastrar tarefa
formTarefa.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const novaTarefa = {
        titulo: document.getElementById('titulo').value,
        descricao: document.getElementById('descricao').value,
        prioridade: document.getElementById('prioridade').value,
    };

    try {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(novaTarefa),
        });

        if (!resposta.ok) {
            throw new Error('Não foi possível cadastrar a tarefa.');
        }

        formTarefa.reset();
        await carregarTarefas();
    } catch (erro) {
        alert(erro.message);
    }
});

// Atualizar status da tarefa
async function atualizarTarefa(tarefa) {
    const novoStatus = tarefa.status === 'A Fazer'
        ? 'Em andamento'
        : tarefa.status === 'Em andamento'
            ? 'Concluída'
            : 'A Fazer';

    try {
        const resposta = await fetch(`${API_URL}/${tarefa.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status: novoStatus }),
        });

        if (!resposta.ok) {
            throw new Error('Não foi possível atualizar a tarefa.');
        }

        await carregarTarefas();
    } catch (erro) {
        alert(erro.message);
    }
}

// Excluir tarefa
async function excluirTarefa(id) {
    if (!confirm('Deseja realmente excluir esta tarefa?')) {
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });

        if (!resposta.ok) {
            throw new Error('Não foi possível excluir a tarefa.');
        }

        await carregarTarefas();
    } catch (erro) {
        alert(erro.message);
    }
}

// Carregar tarefas ao abrir a página
carregarTarefas();
