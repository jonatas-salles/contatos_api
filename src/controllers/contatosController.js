const db = require('../config/database');

async function create(req, res, next) {
  try {
    const { nome, telefone } = req.body;

    if (!nome || !telefone) {
      return res.status(400).json({ error: 'Nome e telefone são obrigatórios' });
    }

    const [result] = await db.execute(
      'INSERT INTO contatos (nome, telefone) VALUES (?, ?)',
      [nome, telefone]
    );

    const [rows] = await db.execute('SELECT * FROM contatos WHERE id = ?', [result.insertId]);

    return res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
}

async function list(req, res, next) {
  try {
    const [rows] = await db.execute('SELECT * FROM contatos');
    return res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const { id } = req.params;
    const { nome, telefone } = req.body;

    const [existing] = await db.execute('SELECT * FROM contatos WHERE id = ?', [id]);

    if (existing.length === 0) {
      return res.status(404).json({ error: 'Contato não encontrado' });
    }

    const updatedNome = nome ?? existing[0].nome;
    const updatedTelefone = telefone ?? existing[0].telefone;

    await db.execute(
      'UPDATE contatos SET nome = ?, telefone = ? WHERE id = ?',
      [updatedNome, updatedTelefone, id]
    );

    const [rows] = await db.execute('SELECT * FROM contatos WHERE id = ?', [id]);

    return res.status(200).json(rows[0]);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const { id } = req.params;

    const [existing] = await db.execute('SELECT * FROM contatos WHERE id = ?', [id]);

    if (existing.length === 0) {
      return res.status(404).json({ error: 'Contato não encontrado' });
    }

    await db.execute('DELETE FROM contatos WHERE id = ?', [id]);

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { create, list, update, remove };
