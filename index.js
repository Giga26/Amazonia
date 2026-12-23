const express = require('express');
require('dotenv').config();

// Importa rotas
const homeRoutes = require('./routes/index'); // Rota GET /

const PORT = process.env.PORT || 3000;
const app = express();

// Configuração do Express
app.use(express.urlencoded({ extended: true })); // Interpretar formulários
app.use(express.json()); // Interpretar JSON
app.set('view engine', 'ejs'); // EJS como view engine

// Serve arquivos estáticos da pasta public
app.use(express.static('public'));

// Middleware para tornar dados disponíveis nas views
app.use((req, res, next) => {
    res.locals.paginaAtual = req.path;
    next();
});

// Rotas
app.use('/', homeRoutes);

// Rota 404 para endereços inexistentes - deve ser definida APÓS as outras rotas
app.get('*', (req, res) => {
    res.status(404).render('404', {
        pageTitle: 'Página Não Encontrada'
    });
});

// Iniciar o servidor diretamente sem conexão automática com MongoDB
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`💚 Portal Eleitoral Amazônia está no ar!`);
    console.log(`ℹ️  Dica: Configure o banco de dados no arquivo .env para uso com MongoDB`);
});