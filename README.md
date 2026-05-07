# API de Contatos

API REST para gerenciamento de contatos, desenvolvida com Node.js, Express e MySQL.

## Pré-requisitos

- Node.js 18+
- MySQL 8+

## Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo `.env.example` e preencha com suas credenciais:

```bash
cp .env.example .env
```

| Variável      | Descrição                  | Padrão      |
|---------------|----------------------------|-------------|
| `PORT`        | Porta do servidor          | `3000`      |
| `DB_HOST`     | Host do banco de dados     | `localhost` |
| `DB_USER`     | Usuário do MySQL           | `root`      |
| `DB_PASSWORD` | Senha do MySQL             | —           |
| `DB_NAME`     | Nome do banco de dados     | `contatos`  |
| `DB_PORT`     | Porta do MySQL             | `3306`      |

### 3. Criar o banco de dados

Execute o script SQL no seu cliente MySQL:

```bash
mysql -u root -p < database.sql
```

Ou manualmente no MySQL copiando o conteúdo de database.sql

## Rodando o projeto

```bash
# Desenvolvimento (com hot reload)
npm run dev
```

## Testes

Os testes usam Jest e Supertest com o banco mockado — não precisam de MySQL para rodar.

```bash
npm test
```

## Endpoints

### `POST /contatos`
Cria um novo contato.

**Body:**
```json
{
  "nome": "João Silva",
  "telefone": "11999999999"
}
```

**Resposta (201):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "telefone": "11999999999",
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

---

### `GET /contatos`
Lista todos os contatos.

**Resposta (200):**
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "telefone": "11999999999",
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### `PATCH /contatos/:id`
Atualiza um contato existente. Os campos `nome` e `telefone` são opcionais — apenas os campos enviados serão atualizados.

**Body:**
```json
{
  "telefone": "11888888888"
}
```

**Resposta (200):**
```json
{
  "id": 1,
  "nome": "João Silva",
  "telefone": "11888888888",
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

---

### `DELETE /contatos/:id`
Remove um contato existente.

**Resposta:** `204 No Content`

---

## Validações

- **nome**: obrigatório no `POST` e `PATCH`. Deve conter pelo menos **duas palavras**, cada uma com no mínimo **3 letras**.
- **telefone**: obrigatório no `POST` e `PATCH`.

## Estrutura do projeto

```
.
├── src/
│   ├── config/
│   │   └── database.js       # Pool de conexão com o MySQL
│   ├── controllers/
│   │   └── contatosController.js  # Lógica das rotas
│   ├── middlewares/
│   │   └── validateContato.js     # Validação dos dados
│   └── routes/
│       └── contatos.js       # Definição das rotas
├── src/app.js                # Configuração do Express
├── server.js                 # Ponto de entrada
├── database.sql              # Script de criação do banco
├── .env.example              # Exemplo de variáveis de ambiente
└── package.json
```
