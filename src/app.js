const express = require('express');
const contatosRoutes = require('./routes/contatos');

const app = express();

app.use(express.json());
app.use('/contatos', contatosRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

module.exports = app;
