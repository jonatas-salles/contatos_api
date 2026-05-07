function isNomeValido(nome) {
  const palavras = nome.trim().split(/\s+/);
  return palavras.length >= 2 && palavras.every((palavra) => palavra.length >= 2);
}

function validateContato(req, res, next) {
  const { nome, telefone } = req.body;

  if (nome !== undefined) {
    if (typeof nome !== 'string') {
      return res.status(400).json({ error: 'Nome deve ser uma string' });
    }
    if (!isNomeValido(nome)) {
      return res.status(400).json({
        error: 'Nome deve conter pelo menos duas palavras, cada uma com no mínimo 2 letras',
      });
    }
  }

  if (telefone !== undefined && typeof telefone !== 'string') {
    return res.status(400).json({ error: 'Telefone deve ser uma string' });
  }

  next();
}

module.exports = validateContato;
