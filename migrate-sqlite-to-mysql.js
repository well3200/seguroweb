#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const initSqlJs = require("sql.js");

const MYSQL_TABLES = [
  "users",
  "sessions",
  "registration_pins",
  "clients",
  "analyses",
  "reports",
  "attachments",
  "agenda_events",
  "closed_policies",
  "claims",
  "insurers",
  "audit_logs",
  "settings"
];

function readArgs() {
  const args = process.argv.slice(2);
  const options = {
    sqlite: process.env.SQLITE_DB || path.join(process.cwd(), "data", "seguroanalyzer.db"),
    host: process.env.MYSQL_HOST,
    port: Number(process.env.MYSQL_PORT || 3306),
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    schema: process.env.MYSQL_SCHEMA || path.join(process.cwd(), "tools", "mysql", "schema.sql"),
    reset: process.env.MYSQL_RESET === "1"
  };

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    const next = args[index + 1];
    if (arg === "--sqlite") options.sqlite = next, index += 1;
    else if (arg === "--host") options.host = next, index += 1;
    else if (arg === "--port") options.port = Number(next), index += 1;
    else if (arg === "--user") options.user = next, index += 1;
    else if (arg === "--password") options.password = next, index += 1;
    else if (arg === "--database") options.database = next, index += 1;
    else if (arg === "--schema") options.schema = next, index += 1;
    else if (arg === "--reset") options.reset = true;
  }

  return options;
}

function requireOption(options, key) {
  if (!options[key]) throw new Error(`Informe ${key} por argumento ou variável de ambiente.`);
}

function splitSqlStatements(sql) {
  return sql
    .replace(/--.*$/gm, "")
    .split(/;\s*(?:\r?\n|$)/)
    .map(statement => statement.trim())
    .filter(Boolean);
}

function sqliteRows(db, sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

function sqliteTableColumns(db, tableName) {
  return sqliteRows(db, `PRAGMA table_info(${tableName})`).map(column => column.name);
}

function mysqlIdentifier(name) {
  return `\`${String(name).replace(/`/g, "``")}\``;
}

async function ensureSchema(mysql, schemaPath) {
  const schemaSql = fs.readFileSync(schemaPath, "utf8");
  for (const statement of splitSqlStatements(schemaSql)) {
    await mysql.query(statement);
  }
}

async function tableExistsInSqlite(db, tableName) {
  const rows = sqliteRows(db, "SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?", [tableName]);
  return rows.length > 0;
}

async function migrateTable(sqliteDb, mysql, tableName, reset) {
  if (!(await tableExistsInSqlite(sqliteDb, tableName))) {
    console.log(`- ${tableName}: não existe no SQLite, ignorada`);
    return 0;
  }

  const columns = sqliteTableColumns(sqliteDb, tableName);
  if (!columns.length) {
    console.log(`- ${tableName}: sem colunas, ignorada`);
    return 0;
  }

  if (reset) await mysql.query(`DELETE FROM ${mysqlIdentifier(tableName)}`);

  const rows = sqliteRows(sqliteDb, `SELECT ${columns.map(mysqlIdentifier).join(", ")} FROM ${mysqlIdentifier(tableName)}`);
  if (!rows.length) {
    console.log(`- ${tableName}: 0 registro`);
    return 0;
  }

  const placeholders = columns.map(() => "?").join(", ");
  const updateSql = columns
    .filter(column => !(tableName === "audit_logs" && column === "id"))
    .map(column => `${mysqlIdentifier(column)} = VALUES(${mysqlIdentifier(column)})`)
    .join(", ");
  const sql = `
    INSERT INTO ${mysqlIdentifier(tableName)} (${columns.map(mysqlIdentifier).join(", ")})
    VALUES (${placeholders})
    ${updateSql ? `ON DUPLICATE KEY UPDATE ${updateSql}` : ""}
  `;

  const batchSize = 100;
  for (let index = 0; index < rows.length; index += batchSize) {
    const batch = rows.slice(index, index + batchSize);
    for (const row of batch) {
      await mysql.execute(sql, columns.map(column => row[column] ?? null));
    }
  }

  console.log(`- ${tableName}: ${rows.length} registro(s) migrado(s)`);
  return rows.length;
}

async function main() {
  const options = readArgs();
  requireOption(options, "host");
  requireOption(options, "user");
  requireOption(options, "password");
  requireOption(options, "database");

  if (!fs.existsSync(options.sqlite)) throw new Error(`SQLite não encontrado: ${options.sqlite}`);
  if (!fs.existsSync(options.schema)) throw new Error(`Schema SQL não encontrado: ${options.schema}`);

  let mysql2;
  try {
    mysql2 = require("mysql2/promise");
  } catch (error) {
    throw new Error("Instale a dependência antes de migrar: npm install mysql2");
  }

  const SQL = await initSqlJs({
    locateFile: file => path.join(process.cwd(), "node_modules", "sql.js", "dist", file)
  });
  const sqliteDb = new SQL.Database(fs.readFileSync(options.sqlite));
  const mysql = await mysql2.createConnection({
    host: options.host,
    port: options.port,
    user: options.user,
    password: options.password,
    database: options.database,
    charset: "utf8mb4",
    multipleStatements: false,
    supportBigNumbers: true
  });

  try {
    await mysql.query("SET FOREIGN_KEY_CHECKS = 0");
    await ensureSchema(mysql, options.schema);

    if (options.reset) {
      for (const tableName of [...MYSQL_TABLES].reverse()) {
        await mysql.query(`DELETE FROM ${mysqlIdentifier(tableName)}`);
      }
    }

    let total = 0;
    for (const tableName of MYSQL_TABLES) {
      total += await migrateTable(sqliteDb, mysql, tableName, false);
    }

    await mysql.query("SET FOREIGN_KEY_CHECKS = 1");
    console.log(`Migração concluída. Total de registros migrados: ${total}`);
  } finally {
    sqliteDb.close();
    await mysql.end();
  }
}

main().catch(error => {
  console.error(`Falha na migração: ${error.message}`);
  process.exit(1);
});

