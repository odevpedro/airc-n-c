const test = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const start = require('../src/server');

test('recusa configuração vazia antes de chamar o banco', async (t) => {
    const connect = t.mock.method(mongoose, 'connect', async () => {});
    await assert.rejects(start('  ', 0), /MONGODB_URI/);
    assert.equal(connect.mock.callCount(), 0);
});

test('não expõe detalhes do driver quando a conexão falha', async (t) => {
    t.mock.method(mongoose, 'connect', async () => {
        throw new Error('detalhe privado de teste');
    });
    await assert.rejects(start('mongodb://localhost/test', 0), {
        message: 'Não foi possível conectar ao MongoDB.'
    });
});

test('inicia a API após a conexão e preserva POST /users', async (t) => {
    const uri = 'mongodb://127.0.0.1:27017/test';
    const connect = t.mock.method(mongoose, 'connect', async () => {});
    const server = await start(uri, 0);
    t.after(() => server.close());
    assert.deepEqual(connect.mock.calls[0].arguments, [uri]);
    const response = await fetch(`http://127.0.0.1:${server.address().port}/users`, {
        method: 'POST'
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { message: 'hello world' });
});
