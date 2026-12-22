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

    test('Deve atualizar uma tarefa', async () => {
        const resposta = await request(app)
            .put(`/api/tasks/${tarefaId}`)
            .send({
                status: 'Em andamento',
            });

        expect(resposta.status).toBe(200);
        expect(resposta.body.status).toBe('Em andamento');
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
