const request = require('supertest');
const app = require('../src/app');

jest.mock('../src/config/database', () => ({ execute: jest.fn() }));
const db = require('../src/config/database');

const contatoMock = { id: 1, nome: 'João Silva', telefone: '11999999999' };

afterEach(() => jest.clearAllMocks());

describe('POST /contatos', () => {
  it('retorna 201 com o contato criado', async () => {
    db.execute
      .mockResolvedValueOnce([{ insertId: 1 }])
      .mockResolvedValueOnce([[contatoMock]]);

    const res = await request(app)
      .post('/contatos')
      .send({ nome: 'João Silva', telefone: '11999999999' });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject(contatoMock);
  });

  it('retorna 400 quando nome está ausente', async () => {
    const res = await request(app)
      .post('/contatos')
      .send({ telefone: '11999999999' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('retorna 400 quando telefone está ausente', async () => {
    const res = await request(app)
      .post('/contatos')
      .send({ nome: 'João Silva' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('retorna 400 quando nome não é string', async () => {
    const res = await request(app)
      .post('/contatos')
      .send({ nome: 123, telefone: '11999999999' });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/string/i);
  });

  it('retorna 400 quando telefone não é string', async () => {
    const res = await request(app)
      .post('/contatos')
      .send({ nome: 'João Silva', telefone: 11999999999 });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/string/i);
  });

  it('retorna 400 quando nome tem apenas uma palavra', async () => {
    const res = await request(app)
      .post('/contatos')
      .send({ nome: 'João', telefone: '11999999999' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('retorna 400 quando uma palavra do nome tem menos de 2 letras', async () => {
    const res = await request(app)
      .post('/contatos')
      .send({ nome: 'J Silva', telefone: '11999999999' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('aceita nome com partícula como "da"', async () => {
    db.execute
      .mockResolvedValueOnce([{ insertId: 2 }])
      .mockResolvedValueOnce([[{ id: 2, nome: 'Joao da Silva', telefone: '11999999999' }]]);

    const res = await request(app)
      .post('/contatos')
      .send({ nome: 'Joao da Silva', telefone: '11999999999' });

    expect(res.status).toBe(201);
  });
});

describe('GET /contatos', () => {
  it('retorna 200 com lista de contatos', async () => {
    db.execute.mockResolvedValueOnce([[contatoMock]]);

    const res = await request(app).get('/contatos');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0]).toMatchObject(contatoMock);
  });

  it('retorna 200 com lista vazia quando não há contatos', async () => {
    db.execute.mockResolvedValueOnce([[]]);

    const res = await request(app).get('/contatos');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });
});

describe('PATCH /contatos/:id', () => {
  it('retorna 200 com o contato atualizado', async () => {
    const atualizado = { ...contatoMock, telefone: '11888888888' };
    db.execute
      .mockResolvedValueOnce([[contatoMock]])
      .mockResolvedValueOnce([{}])
      .mockResolvedValueOnce([[atualizado]]);

    const res = await request(app)
      .patch('/contatos/1')
      .send({ telefone: '11888888888' });

    expect(res.status).toBe(200);
    expect(res.body.telefone).toBe('11888888888');
  });

  it('retorna 404 quando contato não existe', async () => {
    db.execute.mockResolvedValueOnce([[]]);

    const res = await request(app)
      .patch('/contatos/99')
      .send({ telefone: '11888888888' });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('retorna 400 quando id não é um número inteiro', async () => {
    const res = await request(app)
      .patch('/contatos/abc')
      .send({ telefone: '11888888888' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('retorna 400 quando nome enviado é inválido', async () => {
    const res = await request(app)
      .patch('/contatos/1')
      .send({ nome: 'Invalido' });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
});

describe('DELETE /contatos/:id', () => {
  it('retorna 204 ao excluir um contato existente', async () => {
    db.execute
      .mockResolvedValueOnce([[contatoMock]])
      .mockResolvedValueOnce([{}]);

    const res = await request(app).delete('/contatos/1');

    expect(res.status).toBe(204);
    expect(res.body).toEqual({});
  });

  it('retorna 404 quando contato não existe', async () => {
    db.execute.mockResolvedValueOnce([[]]);

    const res = await request(app).delete('/contatos/99');

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('retorna 400 quando id não é um número inteiro', async () => {
    const res = await request(app).delete('/contatos/abc');

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('retorna 400 quando id é zero ou negativo', async () => {
    const resZero = await request(app).delete('/contatos/0');
    const resNeg = await request(app).delete('/contatos/-1');

    expect(resZero.status).toBe(400);
    expect(resNeg.status).toBe(400);
  });
});
