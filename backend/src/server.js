const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes');

const app = express();
app.use(express.json());
app.use(routes);

async function start(uri = process.env.MONGODB_URI, port = 3333) {
    if (!uri || !uri.trim()) {
        throw new Error('Defina MONGODB_URI antes de iniciar o servidor.');
    }

    try {
        await mongoose.connect(uri);
    } catch {
        // Erros do driver podem conter a URI e as credenciais.
        throw new Error('Não foi possível conectar ao MongoDB.');
    }

    return app.listen(port);
}

if (require.main === module) {
    start().catch((error) => {
        console.error(error.message);
        process.exitCode = 1;
    });
}

module.exports = start;
