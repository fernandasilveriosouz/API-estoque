const express = require('express');
const rotasProdutos = require('./routes/produtos');

const app = express();
const port = 3000;

app.use(express.json());
app.use('/produtos', rotasProdutos);

app.get('/', (req, res) => {
    res.json({
        message: 'Bem-vindo à API de Produtos!',    
        endpoints: {
            listarTodos: 'GET /produtos',
            buscarPorId: 'GET /produtos/:id',
            cadastrar: 'POST /produtos',
            atualizar: 'PUT /produtos/:id',
            deletar: 'DELETE /produtos/:id'
        }
    });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});