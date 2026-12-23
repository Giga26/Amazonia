/**
 * Portal Eleitoral Amazônia - Scripts Principais
 */

document.addEventListener('DOMContentLoaded', function() {
    // Inicialização de scripts comuns
    console.log('Portal Eleitoral Amazônia carregado com sucesso!');
    
    // Smooth scrolling para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Preparação para funcionalidades futuras
    window.appConfig = {
        apiBaseUrl: '/api',
        debug: process.env.NODE_ENV === 'development'
    };
});

// Expor funções globais se necessário
window.App = {
    initialize() {
        console.log('App inicializado');
    }
};