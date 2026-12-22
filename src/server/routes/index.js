import express from 'express';
import tasksRouter from './tasks.js';

const router = express.Router();

// Rota principal da API
router.get('/', (req, res) => {
    res.json({
        mensagem: 'Rota principal do TaskFlow funcionando!',
        status: 'online',
    });
});

// Rotas de gerenciamento de tarefas
router.use('/tasks', tasksRouter);

export default router;