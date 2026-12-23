const mongoose = require('mongoose');
require('dotenv').config();

async function connectDB() {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portaleleitoralamazonia';
    
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Conexão MongoDB estabelecida com sucesso!');
        
        // Retorna a conexão para uso em outros módulos
        return mongoose.connection;
    } catch (error) {
        console.error('❌ Erro ao conectar ao MongoDB:', error.message);
        throw new Error('Falha na conexão com o banco de dados. O servidor não pode iniciar.');
    }
}

module.exports = connectDB;