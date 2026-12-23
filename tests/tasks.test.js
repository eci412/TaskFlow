
import { describe, test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/server/app.js';

describe('Testes da API TaskFlow', () => {
    let tarefaId;

    test('Deve listar todas as tarefas', async () => {
        const resposta = await request(app)
            .get('/api/tasks');

        expect(resposta.status).toBe(200);
        expect(Array.isArray(resposta.body)).toBe(true);
    });

    test('Deve cadastrar uma nova tarefa', async () => {
        const resposta = await request(app)
            .post('/api/tasks')
            .send({
                titulo: 'Tarefa de teste',
                descricao: 'Testando cadastro pela API',
                prioridade: 'alta',
            });

        expect(resposta.status).toBe(201);
        expect(resposta.body.titulo).toBe('Tarefa de teste');

        tarefaId = resposta.body.id;
    });

    test('Não deve cadastrar tarefa sem título', async () => {
        const resposta = await request(app)
            .post('/api/tasks')
            .send({
                titulo: '',
                descricao: 'Tarefa sem título',
            });

        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'O título da tarefa é obrigatório.'
        );
    });

    test('Não deve cadastrar tarefa com título contendo apenas espaços', async () => {
        const resposta = await request(app)
            .post('/api/tasks')
            .send({
                titulo: '   ',
                descricao: 'Tarefa com título inválido',
            });

        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'O título da tarefa é obrigatório.'
        );
    });

    test('Não deve atualizar uma tarefa inexistente', async () => {
        const resposta = await request(app)
            .put('/api/tasks/9999')
            .send({
                status: 'Em andamento',
            });

        expect(resposta.status).toBe(404);
        expect(resposta.body.mensagem).toBe(
            'Tarefa não encontrada.'
        );
    });

    test('Deve atualizar uma tarefa', async () => {
        const resposta = await request(app)
            .put(`/api/tasks/${tarefaId}`)
            .send({
                status: 'Em andamento',
            });

        expect(resposta.status).toBe(200);
        expect(resposta.body.status).toBe('Em andamento');
    });

    test('Deve remover espaços excedentes do título ao atualizar', async () => {
        const resposta = await request(app)
            .put(`/api/tasks/${tarefaId}`)
            .send({
                titulo: '  Tarefa atualizada  ',
            });

        expect(resposta.status).toBe(200);
        expect(resposta.body.titulo).toBe('Tarefa atualizada');
    });

    test('Não deve atualizar tarefa com título vazio', async () => {
        const resposta = await request(app)
            .put(`/api/tasks/${tarefaId}`)
            .send({
                titulo: '   ',
            });

        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe(
            'O título da tarefa é obrigatório.'
        );
    });

    test('Não deve excluir uma tarefa inexistente', async () => {
        const resposta = await request(app)
            .delete('/api/tasks/9999');

        expect(resposta.status).toBe(404);
        expect(resposta.body.mensagem).toBe(
            'Tarefa não encontrada.'
        );
    });

    test('Deve excluir uma tarefa', async () => {
        const resposta = await request(app)
            .delete(`/api/tasks/${tarefaId}`);

        expect(resposta.status).toBe(200);
        expect(resposta.body.mensagem).toBe(
            'Tarefa excluída com sucesso.'
        );
    });
});
