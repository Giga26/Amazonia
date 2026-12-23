const homeController = {
    index: (req, res) => {
        // Renderiza a página inicial da aplicação
        res.render('home', {
            pageTitle: 'AMAZÔNIA - Portal Eleitoral',
            paginaAtual: '/'
        });
    }
};

module.exports = homeController;