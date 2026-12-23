const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

// Rota principal - Home
router.get('/', homeController.index);

// Middleware para tratamento de erro 404
// Esta rota será o último a ser definida antes do uso no index.js

module.exports = router;