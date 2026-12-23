
import express from 'express';

const router = express.Router();

// Armazenamento temporário das tarefas
let tarefas = [];
let proximoId = 1;

// Listar todas as tarefas
router.get('/', (req, res) => {
    res.json(tarefas);
});

// Cadastrar uma tarefa
router.post('/', (req, res) => {
    const { titulo, descricao, prioridade } = req.body;

    if (!titulo || !titulo.trim()) {
        return res.status(400).json({
            mensagem: 'O título da tarefa é obrigatório.',
        });
    }

    const novaTarefa = {
        id: proximoId++,
        titulo: titulo.trim(),
        descricao: descricao || '',
        prioridade: prioridade || 'media',
        status: 'A Fazer',
    };

    tarefas.push(novaTarefa);

    res.status(201).json(novaTarefa);
});

// Atualizar uma tarefa
router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const tarefa = tarefas.find((item) => item.id === id);

    if (!tarefa) {
        return res.status(404).json({
            mensagem: 'Tarefa não encontrada.',
        });
    }

    if (
        Object.prototype.hasOwnProperty.call(req.body, 'titulo') &&
        (typeof req.body.titulo !== 'string' || !req.body.titulo.trim())
    ) {
        return res.status(400).json({
            mensagem: 'O título da tarefa é obrigatório.',
        });
    }

    const dadosAtualizados = { ...req.body };

    if (dadosAtualizados.titulo !== undefined) {
        dadosAtualizados.titulo = dadosAtualizados.titulo.trim();
    }

    Object.assign(tarefa, dadosAtualizados);

    res.json(tarefa);
});

// Excluir uma tarefa
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const indice = tarefas.findIndex((item) => item.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Tarefa não encontrada.',
        });
    }

    tarefas.splice(indice, 1);

    res.json({
        mensagem: 'Tarefa excluída com sucesso.',
    });
});

export default router;
