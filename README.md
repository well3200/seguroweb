# Migração SQLite para MySQL - SeguroWeb

Este diretório contém:

- `schema.sql`: cria as tabelas atuais no MySQL.
- `migrate-sqlite-to-mysql.js`: lê `data/seguroanalyzer.db` e migra os registros para o MySQL.

## 1. Instalar dependência

```bash
npm install mysql2
```

## 2. Configurar variáveis de ambiente

No Linux:

```bash
export MYSQL_HOST="195.179.237.58"
export MYSQL_USER="u302292353_seguroweb"
export MYSQL_DATABASE="u302292353_seguroweb"
export MYSQL_PASSWORD="coloque-a-senha-aqui"
```

## 3. Rodar a migração

Da pasta raiz do projeto:

```bash
node tools/mysql/migrate-sqlite-to-mysql.js
```

Para limpar as tabelas MySQL antes de importar:

```bash
MYSQL_RESET=1 node tools/mysql/migrate-sqlite-to-mysql.js
```

## Observações

- O script preserva os IDs atuais, inclusive a separação de clientes por corretor via `created_by`.
- Os campos com PDFs/base64 usam `LONGTEXT`.
- Recomenda-se executar primeiro em uma base vazia ou em uma cópia de teste.
- Após migrar, o backend ainda precisa ser adaptado para usar MySQL em vez do `database.js` atual baseado em SQLite/sql.js.
