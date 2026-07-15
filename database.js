const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const initSqlJs = require("sql.js");

const dataDir = path.join(__dirname, "data");
const dbPath = path.join(dataDir, "seguroanalyzer.db");
const sessionTtlMs = 1000 * 60 * 60 * 8;

let SQL;
let db;

function ensureDataDir() {
  fs.mkdirSync(dataDir, { recursive: true });
}

function nowIso() {
  return new Date().toISOString();
}

function randomToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString("hex");
}

function hashPassword(password, salt = randomToken(16)) {
  const hash = crypto.pbkdf2Sync(String(password), salt, 120000, 64, "sha512").toString("hex");
  return { salt, hash };
}

function verifyPassword(password, salt, expectedHash) {
  const { hash } = hashPassword(password, salt);
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(expectedHash, "hex"));
}

function normalizeDuplicateClientName(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function normalizeDuplicateClientBirthDate(value) {
  return String(value || "").trim();
}

function normalizeDuplicateClientDocument(value) {
  return String(value || "").replace(/\D/g, "");
}

function run(sql, params = []) {
  db.run(sql, params);
}

function rows(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const output = [];
  while (stmt.step()) output.push(stmt.getAsObject());
  stmt.free();
  return output;
}

function row(sql, params = []) {
  return rows(sql, params)[0] || null;
}

function tableColumns(tableName) {
  return rows(`PRAGMA table_info(${tableName})`).map(column => column.name);
}

function ensureColumn(tableName, columnName, definition) {
  if (!tableColumns(tableName).includes(columnName)) {
    run(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`);
  }
}

function persist() {
  ensureDataDir();
  fs.writeFileSync(dbPath, Buffer.from(db.export()));
}

function createSchema() {
  run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS registration_pins (
      email TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      password_salt TEXT NOT NULL,
      pin_hash TEXT NOT NULL,
      pin_salt TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      consumed_at TEXT,
      created_at TEXT NOT NULL
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS clients (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      data_json TEXT NOT NULL,
      created_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS analyses (
      id TEXT PRIMARY KEY,
      client_id TEXT,
      file_name TEXT,
      summary TEXT,
      result_json TEXT NOT NULL,
      created_by TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (client_id) REFERENCES clients(id)
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS reports (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      content_json TEXT NOT NULL,
      created_by TEXT,
      created_at TEXT NOT NULL
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS attachments (
      id TEXT PRIMARY KEY,
      client_id TEXT,
      claim_id TEXT,
      file_name TEXT NOT NULL,
      mime_type TEXT,
      size INTEGER DEFAULT 0,
      content_base64 TEXT,
      storage_note TEXT,
      created_by TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (client_id) REFERENCES clients(id)
    );
  `);
  ensureColumn("attachments", "claim_id", "TEXT");
  ensureColumn("attachments", "content_base64", "TEXT");
  run(`
    CREATE TABLE IF NOT EXISTS agenda_events (
      id TEXT PRIMARY KEY,
      client_id TEXT,
      client_name TEXT,
      scheduled_at TEXT NOT NULL,
      contact_type TEXT NOT NULL,
      product TEXT,
      duration_minutes INTEGER NOT NULL DEFAULT 30,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'pendente',
      result TEXT NOT NULL DEFAULT 'pendente',
      cancellation_reason TEXT,
      no_show_reason TEXT,
      completed_at TEXT,
      actual_duration_minutes INTEGER,
      result_notes TEXT,
      proposal_value REAL,
      estimated_commission REAL,
      follow_up_date TEXT,
      recurrence TEXT,
      recurrence_until TEXT,
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      deleted_at TEXT,
      FOREIGN KEY (client_id) REFERENCES clients(id),
      FOREIGN KEY (created_by) REFERENCES users(id)
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS closed_policies (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      client_name TEXT NOT NULL,
      product TEXT NOT NULL,
      insurer TEXT NOT NULL,
      policy_number TEXT,
      valid_until TEXT,
      premium REAL DEFAULT 0,
      coverage REAL DEFAULT 0,
      deductible REAL DEFAULT 0,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'vigente',
      score INTEGER DEFAULT 0,
      risk TEXT DEFAULT 'medio',
      data_json TEXT NOT NULL,
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      deleted_at TEXT,
      FOREIGN KEY (client_id) REFERENCES clients(id),
      FOREIGN KEY (created_by) REFERENCES users(id)
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS claims (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      client_name TEXT NOT NULL,
      policy_id TEXT,
      occurrence_date TEXT NOT NULL,
      notice_date TEXT,
      claim_type TEXT NOT NULL,
      insurer TEXT,
      claim_number TEXT,
      description TEXT,
      estimated_loss REAL DEFAULT 0,
      indemnified_value REAL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'aberto',
      next_action TEXT,
      next_action_date TEXT,
      contact_person TEXT,
      notes TEXT,
      data_json TEXT NOT NULL,
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      deleted_at TEXT,
      FOREIGN KEY (client_id) REFERENCES clients(id),
      FOREIGN KEY (policy_id) REFERENCES closed_policies(id),
      FOREIGN KEY (created_by) REFERENCES users(id)
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS insurers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      general_conditions_file_name TEXT,
      general_conditions_mime_type TEXT,
      general_conditions_size INTEGER DEFAULT 0,
      general_conditions_base64 TEXT,
      price_table_file_name TEXT,
      price_table_mime_type TEXT,
      price_table_size INTEGER DEFAULT 0,
      price_table_base64 TEXT,
      condition_documents_json TEXT,
      condition_documents_meta_json TEXT,
      notes TEXT,
      created_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      deleted_at TEXT,
      FOREIGN KEY (created_by) REFERENCES users(id)
    );
  `);
  ensureColumn("insurers", "condition_documents_json", "TEXT");
  ensureColumn("insurers", "condition_documents_meta_json", "TEXT");
  run(`
    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      action TEXT NOT NULL,
      entity_type TEXT,
      entity_id TEXT,
      metadata_json TEXT,
      created_at TEXT NOT NULL
    );
  `);
  run(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
}

function seedAdminUser() {
  const count = row("SELECT COUNT(*) AS count FROM users").count;
  const email = process.env.ADMIN_EMAIL || "admin@seguro.local";
  const password = process.env.ADMIN_PASSWORD || "admin12345";
  if (count > 0) {
    const existingAdmin = row("SELECT * FROM users WHERE lower(email) = lower(?)", [email]);
    if (existingAdmin && existingAdmin.role !== "admin") {
      run("UPDATE users SET role = 'admin' WHERE id = ?", [existingAdmin.id]);
      audit(existingAdmin.id, "user.ensure_admin", "user", existingAdmin.id, { email });
    }
    return;
  }

  const { salt, hash } = hashPassword(password);
  const id = crypto.randomUUID();
  run(
    "INSERT INTO users (id, name, email, password_hash, password_salt, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [id, "Administrador", email, hash, salt, "admin", nowIso()]
  );
  audit(id, "user.seed_admin", "user", id, { email });
}

async function initDatabase() {
  if (db) return api;
  ensureDataDir();
  SQL = await initSqlJs({
    locateFile: file => path.join(__dirname, "node_modules", "sql.js", "dist", file)
  });
  db = fs.existsSync(dbPath) ? new SQL.Database(fs.readFileSync(dbPath)) : new SQL.Database();
  createSchema();
  seedAdminUser();
  claimLegacyRowsForDefaultUser();
  rebuildInsurerDocumentMetadata();
  persist();
  return api;
}

function audit(userId, action, entityType, entityId, metadata = {}) {
  run(
    "INSERT INTO audit_logs (user_id, action, entity_type, entity_id, metadata_json, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [userId || null, action, entityType || null, entityId || null, JSON.stringify(metadata || {}), nowIso()]
  );
}

function createSession(user) {
  const token = randomToken();
  const expiresAt = new Date(Date.now() + sessionTtlMs).toISOString();
  run(
    "INSERT INTO sessions (token, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
    [token, user.id, expiresAt, nowIso()]
  );
  audit(user.id, "auth.login", "user", user.id, {});
  return { token, expiresAt };
}

function publicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.created_at
  };
}

function createUser({ name, email, password, role = "broker" }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail || !password) return null;
  const existing = row("SELECT * FROM users WHERE lower(email) = lower(?)", [normalizedEmail]);
  if (existing) return publicUser(existing);
  const { salt, hash } = hashPassword(password);
  const id = crypto.randomUUID();
  run(
    "INSERT INTO users (id, name, email, password_hash, password_salt, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [id, String(name || normalizedEmail), normalizedEmail, hash, salt, role, nowIso()]
  );
  audit(id, "user.create", "user", id, { email: normalizedEmail, role });
  persist();
  return publicUser(row("SELECT * FROM users WHERE id = ?", [id]));
}

function createUserWithPasswordHash({ name, email, passwordHash, passwordSalt, role = "broker" }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const existing = row("SELECT * FROM users WHERE lower(email) = lower(?)", [normalizedEmail]);
  if (existing) return publicUser(existing);
  const id = crypto.randomUUID();
  run(
    "INSERT INTO users (id, name, email, password_hash, password_salt, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [id, String(name || normalizedEmail), normalizedEmail, passwordHash, passwordSalt, role, nowIso()]
  );
  audit(id, "user.register_confirmed", "user", id, { email: normalizedEmail, role });
  persist();
  return publicUser(row("SELECT * FROM users WHERE id = ?", [id]));
}

function deleteUser(id) {
  const user = row("SELECT * FROM users WHERE id = ?", [id]);
  if (!user) return false;
  run("DELETE FROM sessions WHERE user_id = ?", [id]);
  run("DELETE FROM settings WHERE key LIKE ?", [`user:${id}:%`]);
  run("DELETE FROM users WHERE id = ?", [id]);
  audit(id, "user.delete", "user", id, { email: user.email });
  persist();
  return true;
}

function listUsers() {
  return rows("SELECT id, name, email, role, created_at FROM users ORDER BY created_at ASC").map(publicUser);
}

function setUserRole(id, role, adminUserId = null) {
  const normalizedRole = role === "admin" ? "admin" : "broker";
  const user = row("SELECT * FROM users WHERE id = ?", [String(id)]);
  if (!user) return null;
  run("UPDATE users SET role = ? WHERE id = ?", [normalizedRole, String(id)]);
  audit(adminUserId, "user.role_update", "user", id, {
    email: user.email,
    previousRole: user.role,
    role: normalizedRole
  });
  persist();
  return publicUser(row("SELECT * FROM users WHERE id = ?", [String(id)]));
}

function createRegistrationPin({ name, email, password }) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  if (!normalizedEmail || !password) return { ok: false, error: "Informe nome, e-mail e senha." };
  const existing = row("SELECT id FROM users WHERE lower(email) = lower(?)", [normalizedEmail]);
  if (existing) return { ok: false, error: "Este e-mail ja possui cadastro." };

  const pin = String(crypto.randomInt(100000, 1000000));
  const passwordData = hashPassword(password);
  const pinData = hashPassword(pin);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 15).toISOString();
  run(
    `INSERT OR REPLACE INTO registration_pins
      (email, name, password_hash, password_salt, pin_hash, pin_salt, expires_at, attempts, consumed_at, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0, NULL, ?)`,
    [normalizedEmail, String(name || normalizedEmail).trim(), passwordData.hash, passwordData.salt, pinData.hash, pinData.salt, expiresAt, nowIso()]
  );
  audit(null, "auth.registration_pin_requested", "user", normalizedEmail, {});
  persist();
  return { ok: true, email: normalizedEmail, name: String(name || normalizedEmail).trim(), pin, expiresAt };
}

function confirmRegistrationPin(email, pin) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const record = row("SELECT * FROM registration_pins WHERE email = ?", [normalizedEmail]);
  if (!record || record.consumed_at) return { ok: false, error: "PIN invalido ou expirado." };
  if (record.expires_at <= nowIso()) {
    run("DELETE FROM registration_pins WHERE email = ?", [normalizedEmail]);
    persist();
    return { ok: false, error: "PIN expirado. Solicite um novo codigo." };
  }
  if (Number(record.attempts) >= 5) {
    run("DELETE FROM registration_pins WHERE email = ?", [normalizedEmail]);
    persist();
    return { ok: false, error: "Muitas tentativas. Solicite um novo PIN." };
  }
  const matches = verifyPassword(String(pin || ""), record.pin_salt, record.pin_hash);
  if (!matches) {
    run("UPDATE registration_pins SET attempts = attempts + 1 WHERE email = ?", [normalizedEmail]);
    persist();
    return { ok: false, error: "PIN invalido." };
  }

  const user = createUserWithPasswordHash({
    name: record.name,
    email: record.email,
    passwordHash: record.password_hash,
    passwordSalt: record.password_salt,
    role: "broker"
  });
  run("UPDATE registration_pins SET consumed_at = ? WHERE email = ?", [nowIso(), normalizedEmail]);
  run("DELETE FROM registration_pins WHERE email = ?", [normalizedEmail]);
  audit(user.id, "auth.registration_pin_confirmed", "user", user.id, { email: normalizedEmail });
  persist();
  const session = createSession({ id: user.id });
  return { ok: true, user, session };
}

function parseJson(value, fallback = null) {
  try {
    return JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

function storageClientId(userId, clientId) {
  return userId ? `${userId}:${clientId}` : String(clientId);
}

function scopedSettingKey(key, userId = null) {
  return userId ? `user:${userId}:${key}` : `global:${key}`;
}

function claimLegacyRowsForDefaultUser() {
  const defaultUser = row("SELECT id FROM users ORDER BY created_at ASC LIMIT 1");
  if (!defaultUser) return;
  run("UPDATE clients SET created_by = ? WHERE created_by IS NULL", [defaultUser.id]);
  run("UPDATE analyses SET created_by = ? WHERE created_by IS NULL", [defaultUser.id]);
  run("UPDATE reports SET created_by = ? WHERE created_by IS NULL", [defaultUser.id]);
  run("UPDATE attachments SET created_by = ? WHERE created_by IS NULL", [defaultUser.id]);
}

function upsertClient(client, userId = null) {
  const publicId = String(client.id || crypto.randomUUID());
  const id = storageClientId(userId, publicId);
  const name = String(client.name || "Cliente sem nome").trim();
  const duplicateName = normalizeDuplicateClientName(name);
  const duplicateBirthDate = normalizeDuplicateClientBirthDate(client.birthDate);
  const duplicateDocument = normalizeDuplicateClientDocument(client.document);
  const legacyExisting = userId ? row("SELECT id FROM clients WHERE id = ? AND created_by = ?", [publicId, userId]) : null;
  const existing = legacyExisting || row("SELECT id FROM clients WHERE id = ?", [id]);
  const timestamp = nowIso();
  const dataJson = JSON.stringify({ ...client, id: publicId, name });

  if (duplicateName && (duplicateBirthDate || duplicateDocument)) {
    const where = userId ? "WHERE created_by = ?" : "";
    const params = userId ? [userId] : [];
    const duplicate = rows(`SELECT id, data_json FROM clients ${where}`, params)
      .map(record => ({ id: record.id, data: parseJson(record.data_json, null) }))
      .find(record => {
        const storedPublicId = String(record.data?.id || record.id);
        const sameBirthDate = duplicateBirthDate && normalizeDuplicateClientBirthDate(record.data?.birthDate) === duplicateBirthDate;
        const sameDocument = duplicateDocument && normalizeDuplicateClientDocument(record.data?.document) === duplicateDocument;
        return storedPublicId !== publicId
          && normalizeDuplicateClientName(record.data?.name) === duplicateName
          && (sameBirthDate || sameDocument);
      });
    if (duplicate) {
      const sameBirthDate = duplicateBirthDate && normalizeDuplicateClientBirthDate(duplicate.data?.birthDate) === duplicateBirthDate;
      const error = new Error(sameBirthDate
        ? "Cliente homônimo já cadastrado com a mesma data de nascimento."
        : "Cliente homônimo já cadastrado com o mesmo documento.");
      error.code = sameBirthDate ? "DUPLICATE_CLIENT_NAME_BIRTHDATE" : "DUPLICATE_CLIENT_NAME_DOCUMENT";
      throw error;
    }
  }

  if (existing) {
    run("UPDATE clients SET name = ?, data_json = ?, created_by = COALESCE(created_by, ?), updated_at = ? WHERE id = ?", [name, dataJson, userId, timestamp, existing.id]);
    audit(userId, "client.update", "client", publicId, { name });
  } else {
    run(
      "INSERT INTO clients (id, name, data_json, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
      [id, name, dataJson, userId, timestamp, timestamp]
    );
    audit(userId, "client.create", "client", publicId, { name });
  }
  persist();
  return getClient(publicId, userId);
}

function getClient(id, userId = null) {
  const publicId = String(id);
  const candidates = userId
    ? rows("SELECT * FROM clients WHERE created_by = ? AND id IN (?, ?)", [userId, publicId, storageClientId(userId, publicId)])
    : rows("SELECT * FROM clients WHERE id = ?", [publicId]);
  const record = candidates.find(item => {
    const data = parseJson(item.data_json, {});
    return data.id === publicId || item.id === publicId || item.id === storageClientId(userId, publicId);
  });
  return record ? parseJson(record.data_json, null) : null;
}

function listClients(userId = null) {
  const params = userId ? [userId] : [];
  const where = userId ? "WHERE created_by = ?" : "";
  return rows(`SELECT data_json FROM clients ${where} ORDER BY updated_at DESC`, params).map(record => parseJson(record.data_json, null)).filter(Boolean);
}

function listAdminClientOwnership() {
  return rows(`
    SELECT clients.id AS storage_id, clients.name, clients.data_json, clients.created_by, clients.updated_at,
      users.name AS user_name, users.email AS user_email
    FROM clients
    LEFT JOIN users ON users.id = clients.created_by
    ORDER BY users.email ASC, clients.name ASC
  `).map(record => {
    const data = parseJson(record.data_json, {});
    return {
      id: data.id || record.storage_id,
      storageId: record.storage_id,
      name: data.name || record.name || "Cliente sem nome",
      document: data.document || "",
      birthDate: data.birthDate || "",
      ownerId: record.created_by || "",
      ownerName: record.user_name || "Sem corretor",
      ownerEmail: record.user_email || "",
      updatedAt: record.updated_at
    };
  });
}

function transferClient(clientId, fromUserId, toUserId, adminUserId = null) {
  const publicId = String(clientId || "");
  const sourceUser = row("SELECT * FROM users WHERE id = ?", [String(fromUserId || "")]);
  const targetUser = row("SELECT * FROM users WHERE id = ?", [String(toUserId || "")]);
  if (!sourceUser || !targetUser) {
    return { ok: false, error: "Corretor de origem ou destino nao encontrado." };
  }
  if (sourceUser.id === targetUser.id) {
    return { ok: false, error: "Origem e destino devem ser corretores diferentes." };
  }
  const sourceStorageId = storageClientId(sourceUser.id, publicId);
  const record = rows("SELECT * FROM clients WHERE created_by = ? AND id IN (?, ?)", [sourceUser.id, publicId, sourceStorageId])
    .find(item => {
      const data = parseJson(item.data_json, {});
      return item.id === publicId || item.id === sourceStorageId || data.id === publicId;
    });
  if (!record) {
    return { ok: false, error: "Cliente nao encontrado na carteira de origem." };
  }

  const data = parseJson(record.data_json, {});
  const targetStorageId = storageClientId(targetUser.id, data.id || publicId);
  const duplicateTarget = rows("SELECT id, data_json FROM clients WHERE created_by = ?", [targetUser.id])
    .map(item => ({ id: item.id, data: parseJson(item.data_json, {}) }))
    .find(item => {
      const samePublicId = String(item.data.id || item.id) === String(data.id || publicId);
      const sameName = normalizeDuplicateClientName(item.data.name) === normalizeDuplicateClientName(data.name);
      const sameBirthDate = data.birthDate && normalizeDuplicateClientBirthDate(item.data.birthDate) === normalizeDuplicateClientBirthDate(data.birthDate);
      const sameDocument = data.document && normalizeDuplicateClientDocument(item.data.document) === normalizeDuplicateClientDocument(data.document);
      return samePublicId || (sameName && (sameBirthDate || sameDocument));
    });
  if (duplicateTarget) {
    return { ok: false, error: "O corretor de destino ja possui este cliente ou um homonimo com a mesma data/documento." };
  }

  const timestamp = nowIso();
  run("UPDATE clients SET id = ?, created_by = ?, updated_at = ? WHERE id = ?", [targetStorageId, targetUser.id, timestamp, record.id]);
  run("UPDATE agenda_events SET created_by = ?, updated_at = ? WHERE created_by = ? AND client_id = ?", [targetUser.id, timestamp, sourceUser.id, data.id || publicId]);
  run("UPDATE closed_policies SET created_by = ?, updated_at = ? WHERE created_by = ? AND client_id = ?", [targetUser.id, timestamp, sourceUser.id, data.id || publicId]);
  run("UPDATE claims SET created_by = ?, updated_at = ? WHERE created_by = ? AND client_id = ?", [targetUser.id, timestamp, sourceUser.id, data.id || publicId]);
  run("UPDATE attachments SET created_by = ? WHERE created_by = ? AND client_id = ?", [targetUser.id, sourceUser.id, data.id || publicId]);
  run("UPDATE analyses SET created_by = ? WHERE created_by = ? AND client_id = ?", [targetUser.id, sourceUser.id, data.id || publicId]);
  audit(adminUserId, "admin.client_transfer", "client", data.id || publicId, {
    clientName: data.name || record.name,
    fromUserId: sourceUser.id,
    fromEmail: sourceUser.email,
    toUserId: targetUser.id,
    toEmail: targetUser.email
  });
  persist();
  return {
    ok: true,
    client: getClient(data.id || publicId, targetUser.id),
    fromUser: publicUser(sourceUser),
    toUser: publicUser(targetUser)
  };
}

function deleteClient(id, userId = null) {
  const client = getClient(id, userId);
  if (!client) return false;
  if (userId) {
    run("DELETE FROM clients WHERE created_by = ? AND id IN (?, ?)", [userId, String(id), storageClientId(userId, id)]);
  } else {
    run("DELETE FROM clients WHERE id = ?", [String(id)]);
  }
  audit(userId, "client.delete", "client", id, { name: client.name });
  persist();
  return true;
}

function cleanupLegacyClientCopiesForBrokers(names = []) {
  const normalized = new Set(names.map(name => String(name || "").trim().toLowerCase()).filter(Boolean));
  if (!normalized.size) return { removed: 0 };
  const records = rows(`
    SELECT clients.id, clients.data_json, clients.created_by, users.role
    FROM clients
    LEFT JOIN users ON users.id = clients.created_by
  `);
  let removed = 0;
  records.forEach(record => {
    const data = parseJson(record.data_json, {});
    const name = String(data.name || "").trim().toLowerCase();
    if (record.role !== "admin" && normalized.has(name)) {
      run("DELETE FROM clients WHERE id = ?", [record.id]);
      audit(record.created_by, "client.cleanup_legacy_copy", "client", data.id || record.id, { name: data.name });
      removed += 1;
    }
  });
  if (removed) persist();
  return { removed };
}

function saveAnalysis(analysis, userId = null) {
  const id = analysis.id || crypto.randomUUID();
  const createdAt = nowIso();
  run(
    "INSERT INTO analyses (id, client_id, file_name, summary, result_json, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [
      id,
      analysis.clientId || null,
      analysis.fileName || null,
      analysis.summary || null,
      JSON.stringify(analysis.result || analysis),
      userId,
      createdAt
    ]
  );
  audit(userId, "analysis.create", "analysis", id, { clientId: analysis.clientId || null, fileName: analysis.fileName || null });
  persist();
  return { id, createdAt };
}

function listAnalyses(userId = null) {
  const params = userId ? [userId] : [];
  const where = userId ? "WHERE created_by = ?" : "";
  return rows(`SELECT * FROM analyses ${where} ORDER BY created_at DESC LIMIT 200`, params).map(record => ({
    id: record.id,
    clientId: record.client_id,
    fileName: record.file_name,
    summary: record.summary,
    result: parseJson(record.result_json, {}),
    createdAt: record.created_at
  }));
}

function saveReport(report, userId = null) {
  const id = report.id || crypto.randomUUID();
  const createdAt = nowIso();
  run(
    "INSERT INTO reports (id, title, type, content_json, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [id, report.title || "Relatório", report.type || "generic", JSON.stringify(report.content || report), userId, createdAt]
  );
  audit(userId, "report.create", "report", id, { title: report.title || "Relatório", type: report.type || "generic" });
  persist();
  return { id, createdAt };
}

function listReports(userId = null) {
  const params = userId ? [userId] : [];
  const where = userId ? "WHERE created_by = ?" : "";
  return rows(`SELECT * FROM reports ${where} ORDER BY created_at DESC LIMIT 200`, params).map(record => ({
    id: record.id,
    title: record.title,
    type: record.type,
    content: parseJson(record.content_json, {}),
    createdAt: record.created_at
  }));
}

function saveAttachment(attachment, userId = null) {
  const id = attachment.id || crypto.randomUUID();
  const createdAt = nowIso();
  run(
    "INSERT INTO attachments (id, client_id, file_name, mime_type, size, storage_note, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [
      id,
      attachment.clientId || null,
      attachment.fileName || "arquivo",
      attachment.mimeType || "",
      Number(attachment.size) || 0,
      attachment.storageNote || "Metadado salvo; armazenamento de arquivo será implementado na próxima etapa.",
      userId,
      createdAt
    ]
  );
  audit(userId, "attachment.create", "attachment", id, { fileName: attachment.fileName || "arquivo" });
  persist();
  return { id, createdAt };
}

function listAttachments(userId = null) {
  const params = userId ? [userId] : [];
  const where = userId ? "WHERE created_by = ?" : "";
  return rows(`SELECT * FROM attachments ${where} ORDER BY created_at DESC LIMIT 200`, params).map(record => ({
    id: record.id,
    clientId: record.client_id,
    claimId: record.claim_id || "",
    fileName: record.file_name,
    mimeType: record.mime_type,
    size: record.size,
    contentBase64: record.content_base64 || "",
    storageNote: record.storage_note,
    createdAt: record.created_at
  }));
}

function attachmentRecordToObject(record) {
  return {
    id: record.id,
    clientId: record.client_id || "",
    claimId: record.claim_id || "",
    fileName: record.file_name,
    mimeType: record.mime_type || "",
    size: Number(record.size) || 0,
    contentBase64: record.content_base64 || "",
    storageNote: record.storage_note || "",
    createdAt: record.created_at
  };
}

function getAttachment(id, userId = null) {
  const params = userId ? [String(id), userId] : [String(id)];
  const where = userId ? "id = ? AND created_by = ?" : "id = ?";
  const record = row(`SELECT * FROM attachments WHERE ${where}`, params);
  return record ? attachmentRecordToObject(record) : null;
}

function saveClaimAttachment(attachment, userId = null) {
  const id = attachment.id || crypto.randomUUID();
  const createdAt = nowIso();
  run(
    "INSERT INTO attachments (id, client_id, claim_id, file_name, mime_type, size, content_base64, storage_note, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [
      id,
      attachment.clientId || null,
      attachment.claimId || null,
      attachment.fileName || "arquivo",
      attachment.mimeType || "",
      Number(attachment.size) || 0,
      attachment.contentBase64 || "",
      attachment.storageNote || "Arquivo armazenado no SQLite em Base64.",
      userId,
      createdAt
    ]
  );
  audit(userId, "claim_attachment.create", "attachment", id, { fileName: attachment.fileName || "arquivo", claimId: attachment.claimId || null });
  persist();
  return getAttachment(id, userId);
}

function listClaimAttachments(userId = null, filters = {}) {
  const clauses = ["claim_id IS NOT NULL", "claim_id != ''"];
  const params = [];
  if (userId) {
    clauses.push("created_by = ?");
    params.push(userId);
  }
  if (filters.claimId) {
    clauses.push("claim_id = ?");
    params.push(String(filters.claimId));
  }
  if (filters.clientId) {
    clauses.push("client_id = ?");
    params.push(String(filters.clientId));
  }
  return rows(`SELECT * FROM attachments WHERE ${clauses.join(" AND ")} ORDER BY created_at DESC LIMIT 500`, params).map(attachmentRecordToObject);
}

function deleteAttachment(id, userId = null) {
  const existing = getAttachment(id, userId);
  if (!existing) return false;
  const params = userId ? [String(id), userId] : [String(id)];
  const where = userId ? "id = ? AND created_by = ?" : "id = ?";
  run(`DELETE FROM attachments WHERE ${where}`, params);
  audit(userId, "attachment.delete", "attachment", id, {});
  persist();
  return true;
}

function normalizeInsurer(insurer = {}, userId = null) {
  const timestamp = nowIso();
  const legacyGeneralDocument = insurer.generalConditionsFileName || insurer.general_conditions_file_name
    ? [{
        id: "legacy-general-conditions",
        label: "Condições gerais",
        fileName: insurer.generalConditionsFileName || insurer.general_conditions_file_name || "",
        mimeType: insurer.generalConditionsMimeType || insurer.general_conditions_mime_type || "",
        size: insurer.generalConditionsSize || insurer.general_conditions_size || 0,
        contentBase64: insurer.generalConditionsBase64 || insurer.general_conditions_base64 || ""
      }]
    : [];
  const conditionDocumentsSource = Array.isArray(insurer.conditionDocuments)
    ? insurer.conditionDocuments
    : parseJson(insurer.condition_documents_json, []);
  const conditionDocuments = [...conditionDocumentsSource, ...legacyGeneralDocument]
    .filter(document => document && (document.fileName || document.contentBase64))
    .map((document, index) => ({
      id: String(document.id || `COND-${Date.now()}-${index}`),
      label: String(document.label || document.name || document.fileName || `Condição ${index + 1}`).trim(),
      fileName: String(document.fileName || "").trim(),
      mimeType: String(document.mimeType || "application/pdf").trim(),
      size: Number(document.size) || 0,
      contentBase64: String(document.contentBase64 || "")
    }));
  return {
    id: String(insurer.id || crypto.randomUUID()),
    name: String(insurer.name || "").trim(),
    conditionDocuments,
    generalConditionsFileName: String(insurer.generalConditionsFileName || insurer.general_conditions_file_name || "").trim(),
    generalConditionsMimeType: String(insurer.generalConditionsMimeType || insurer.general_conditions_mime_type || "").trim(),
    generalConditionsSize: Number(insurer.generalConditionsSize || insurer.general_conditions_size) || 0,
    generalConditionsBase64: String(insurer.generalConditionsBase64 || insurer.general_conditions_base64 || ""),
    priceTableFileName: String(insurer.priceTableFileName || insurer.price_table_file_name || "").trim(),
    priceTableMimeType: String(insurer.priceTableMimeType || insurer.price_table_mime_type || "").trim(),
    priceTableSize: Number(insurer.priceTableSize || insurer.price_table_size) || 0,
    priceTableBase64: String(insurer.priceTableBase64 || insurer.price_table_base64 || ""),
    notes: String(insurer.notes || "").trim(),
    createdAt: insurer.createdAt || insurer.created_at || timestamp,
    updatedAt: timestamp,
    createdBy: insurer.createdBy || insurer.created_by || userId || null
  };
}

function insurerRecordToObject(record, options = {}) {
  if (!record) return null;
  const includeContent = options.includeContent !== false;
  const metadataOnly = !includeContent;
  const compactDocument = document => ({
    ...document,
    contentBase64: includeContent ? document.contentBase64 || "" : ""
  });
  const legacyGeneralDocument = record.general_conditions_file_name
    ? [{
        id: "legacy-general-conditions",
        label: "Condições gerais",
        fileName: record.general_conditions_file_name || "",
        mimeType: record.general_conditions_mime_type || "",
        size: Number(record.general_conditions_size) || 0,
        contentBase64: includeContent ? record.general_conditions_base64 || "" : ""
      }]
    : [];
  const conditionDocumentSource = metadataOnly && record.condition_documents_meta_json
    ? parseJson(record.condition_documents_meta_json, [])
    : parseJson(record.condition_documents_json, []);
  const conditionDocuments = conditionDocumentSource
    .filter(document => document && (document.fileName || document.contentBase64))
    .map(compactDocument);
  const mergedConditionDocuments = conditionDocuments.length ? conditionDocuments : legacyGeneralDocument;
  return {
    id: record.id,
    name: record.name,
    conditionDocuments: mergedConditionDocuments,
    generalConditionsFileName: record.general_conditions_file_name || "",
    generalConditionsMimeType: record.general_conditions_mime_type || "",
    generalConditionsSize: Number(record.general_conditions_size) || 0,
    generalConditionsBase64: includeContent ? record.general_conditions_base64 || "" : "",
    priceTableFileName: record.price_table_file_name || "",
    priceTableMimeType: record.price_table_mime_type || "",
    priceTableSize: Number(record.price_table_size) || 0,
    priceTableBase64: includeContent ? record.price_table_base64 || "" : "",
    notes: record.notes || "",
    createdBy: record.created_by || "",
    createdAt: record.created_at,
    updatedAt: record.updated_at
  };
}

function insurerDocumentMetadata(documents = []) {
  return documents.map((document, index) => ({
    id: String(document.id || `COND-${Date.now()}-${index}`),
    label: String(document.label || document.fileName || `Condição ${index + 1}`).trim(),
    fileName: String(document.fileName || "").trim(),
    mimeType: String(document.mimeType || "application/pdf").trim(),
    size: Number(document.size) || 0
  }));
}

function rebuildInsurerDocumentMetadata() {
  rows(`
    SELECT id, condition_documents_json
    FROM insurers
    WHERE condition_documents_json IS NOT NULL
      AND condition_documents_json != ''
      AND (condition_documents_meta_json IS NULL OR condition_documents_meta_json = '')
  `).forEach(record => {
    const documents = parseJson(record.condition_documents_json, []);
    run(
      "UPDATE insurers SET condition_documents_meta_json = ? WHERE id = ?",
      [JSON.stringify(insurerDocumentMetadata(documents)), record.id]
    );
  });
}

function listInsurers(options = {}) {
  const metadataOnly = options.includeContent === false;
  const sql = metadataOnly
    ? `SELECT
        id, name,
        general_conditions_file_name, general_conditions_mime_type, general_conditions_size,
        '' AS general_conditions_base64,
        price_table_file_name, price_table_mime_type, price_table_size,
        '' AS price_table_base64,
        '' AS condition_documents_json,
        condition_documents_meta_json,
        notes, created_by, created_at, updated_at, deleted_at
      FROM insurers
      WHERE deleted_at IS NULL
      ORDER BY name COLLATE NOCASE`
    : "SELECT * FROM insurers WHERE deleted_at IS NULL ORDER BY name COLLATE NOCASE";
  return rows(sql).map(record => insurerRecordToObject(record, options));
}

function getInsurer(id, options = {}) {
  return insurerRecordToObject(row("SELECT * FROM insurers WHERE id = ? AND deleted_at IS NULL", [String(id)]), options);
}

function normalizeInsurerNameForSearch(name) {
  return String(name || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function mergeInsurerConditionDocuments(existingDocuments = [], incomingDocuments = []) {
  const map = new Map();
  [...existingDocuments, ...incomingDocuments].forEach((document, index) => {
    if (!document || (!document.fileName && !document.contentBase64)) return;
    const key = String(document.id || document.fileName || `doc-${index}`).trim().toLowerCase();
    map.set(key, {
      id: String(document.id || `COND-${Date.now()}-${index}`),
      label: String(document.label || document.fileName || `Condição ${index + 1}`).trim(),
      fileName: String(document.fileName || "").trim(),
      mimeType: String(document.mimeType || "application/pdf").trim(),
      size: Number(document.size) || 0,
      contentBase64: String(document.contentBase64 || "")
    });
  });
  return Array.from(map.values());
}

function deleteInsurerConditionDocument(insurerId, documentId, userId = null) {
  const existing = getInsurer(insurerId);
  if (!existing) return null;
  const documents = Array.isArray(existing.conditionDocuments) ? existing.conditionDocuments : [];
  const remainingDocuments = documents.filter(document => String(document.id) !== String(documentId));
  if (remainingDocuments.length === documents.length) return null;
  const firstDocument = remainingDocuments[0] || {};
  run(
    `UPDATE insurers SET
      condition_documents_json = ?,
      condition_documents_meta_json = ?,
      general_conditions_file_name = ?,
      general_conditions_mime_type = ?,
      general_conditions_size = ?,
      general_conditions_base64 = ?,
      updated_at = ?
    WHERE id = ? AND deleted_at IS NULL`,
    [
      JSON.stringify(remainingDocuments),
      JSON.stringify(insurerDocumentMetadata(remainingDocuments)),
      firstDocument.fileName || "",
      firstDocument.mimeType || "",
      Number(firstDocument.size) || 0,
      firstDocument.contentBase64 || "",
      nowIso(),
      String(insurerId)
    ]
  );
  audit(userId, "insurer.document.delete", "insurer", insurerId, { documentId });
  persist();
  return getInsurer(insurerId, { includeContent: false });
}

function upsertInsurer(insurer, userId = null) {
  const normalized = normalizeInsurer(insurer, userId);
  const existing = row("SELECT * FROM insurers WHERE id = ?", [normalized.id]);
  if (!normalized.name) throw new Error("Nome da seguradora obrigatorio.");
  const duplicate = rows("SELECT id, name FROM insurers WHERE deleted_at IS NULL").find(record =>
    record.id !== normalized.id &&
    normalizeInsurerNameForSearch(record.name) === normalizeInsurerNameForSearch(normalized.name)
  );
  if (duplicate) throw new Error(`Seguradora ja cadastrada: ${duplicate.name}.`);
  if (existing) {
    const existingInsurer = insurerRecordToObject(existing);
    normalized.conditionDocuments = mergeInsurerConditionDocuments(existingInsurer.conditionDocuments, normalized.conditionDocuments);
    if (!normalized.generalConditionsFileName && normalized.conditionDocuments[0]) {
      normalized.generalConditionsFileName = normalized.conditionDocuments[0].fileName || "";
      normalized.generalConditionsMimeType = normalized.conditionDocuments[0].mimeType || "";
      normalized.generalConditionsSize = normalized.conditionDocuments[0].size || 0;
      normalized.generalConditionsBase64 = normalized.conditionDocuments[0].contentBase64 || "";
    }
    run(
      `UPDATE insurers SET
        name = ?, general_conditions_file_name = ?, general_conditions_mime_type = ?,
        general_conditions_size = ?, general_conditions_base64 = ?, condition_documents_json = ?, condition_documents_meta_json = ?, price_table_file_name = ?,
        price_table_mime_type = ?, price_table_size = ?, price_table_base64 = ?,
        notes = ?, updated_at = ?, deleted_at = NULL
      WHERE id = ?`,
      [
        normalized.name,
        normalized.generalConditionsFileName,
        normalized.generalConditionsMimeType,
        normalized.generalConditionsSize,
        normalized.generalConditionsBase64,
        JSON.stringify(normalized.conditionDocuments),
        JSON.stringify(insurerDocumentMetadata(normalized.conditionDocuments)),
        normalized.priceTableFileName,
        normalized.priceTableMimeType,
        normalized.priceTableSize,
        normalized.priceTableBase64,
        normalized.notes,
        normalized.updatedAt,
        normalized.id
      ]
    );
    audit(userId, "insurer.update", "insurer", normalized.id, { name: normalized.name });
  } else {
    run(
      `INSERT INTO insurers
        (id, name, general_conditions_file_name, general_conditions_mime_type,
         general_conditions_size, general_conditions_base64, condition_documents_json, condition_documents_meta_json, price_table_file_name,
         price_table_mime_type, price_table_size, price_table_base64, notes,
         created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        normalized.id,
        normalized.name,
        normalized.generalConditionsFileName,
        normalized.generalConditionsMimeType,
        normalized.generalConditionsSize,
        normalized.generalConditionsBase64,
        JSON.stringify(normalized.conditionDocuments),
        JSON.stringify(insurerDocumentMetadata(normalized.conditionDocuments)),
        normalized.priceTableFileName,
        normalized.priceTableMimeType,
        normalized.priceTableSize,
        normalized.priceTableBase64,
        normalized.notes,
        userId,
        normalized.createdAt,
        normalized.updatedAt
      ]
    );
    audit(userId, "insurer.create", "insurer", normalized.id, { name: normalized.name });
  }
  persist();
  return getInsurer(normalized.id);
}

function deleteInsurer(id, userId = null) {
  const existing = getInsurer(id, { includeContent: false });
  if (!existing) return false;
  run("UPDATE insurers SET deleted_at = ?, updated_at = ? WHERE id = ?", [nowIso(), nowIso(), String(id)]);
  audit(userId, "insurer.delete", "insurer", id, { name: existing.name });
  persist();
  return true;
}

function normalizeAgendaEvent(event = {}, userId) {
  const timestamp = nowIso();
  const scheduledAt = String(event.scheduledAt || event.scheduled_at || timestamp);
  const status = String(event.status || "pendente");
  const result = String(event.result || "pendente");
  const proposalValue = Number(event.proposalValue ?? event.proposal_value ?? 0) || 0;
  const estimatedCommission = Number(event.estimatedCommission ?? event.estimated_commission ?? 0) || 0;
  return {
    id: String(event.id || crypto.randomUUID()),
    clientId: event.clientId || event.client_id || "",
    clientName: String(event.clientName || event.client_name || "").trim(),
    scheduledAt,
    contactType: String(event.contactType || event.contact_type || "telefone"),
    product: String(event.product || "").trim(),
    durationMinutes: Number(event.durationMinutes || event.duration_minutes || 30) || 30,
    notes: String(event.notes || "").trim(),
    status,
    result,
    cancellationReason: String(event.cancellationReason || event.cancellation_reason || "").trim(),
    noShowReason: String(event.noShowReason || event.no_show_reason || "").trim(),
    completedAt: event.completedAt || event.completed_at || "",
    actualDurationMinutes: Number(event.actualDurationMinutes || event.actual_duration_minutes || 0) || 0,
    resultNotes: String(event.resultNotes || event.result_notes || "").trim(),
    proposalValue,
    estimatedCommission,
    followUpDate: event.followUpDate || event.follow_up_date || "",
    recurrence: String(event.recurrence || "none"),
    recurrenceUntil: event.recurrenceUntil || event.recurrence_until || "",
    createdBy: userId,
    createdAt: event.createdAt || event.created_at || timestamp,
    updatedAt: timestamp
  };
}

function agendaRecordToEvent(record) {
  if (!record) return null;
  return {
    id: record.id,
    clientId: record.client_id || "",
    clientName: record.client_name || "",
    scheduledAt: record.scheduled_at,
    contactType: record.contact_type,
    product: record.product || "",
    durationMinutes: Number(record.duration_minutes) || 30,
    notes: record.notes || "",
    status: record.status || "pendente",
    result: record.result || "pendente",
    cancellationReason: record.cancellation_reason || "",
    noShowReason: record.no_show_reason || "",
    completedAt: record.completed_at || "",
    actualDurationMinutes: Number(record.actual_duration_minutes) || 0,
    resultNotes: record.result_notes || "",
    proposalValue: Number(record.proposal_value) || 0,
    estimatedCommission: Number(record.estimated_commission) || 0,
    followUpDate: record.follow_up_date || "",
    recurrence: record.recurrence || "none",
    recurrenceUntil: record.recurrence_until || "",
    createdAt: record.created_at,
    updatedAt: record.updated_at
  };
}

function listAgendaEvents(userId, filters = {}) {
  const params = [userId];
  const conditions = ["created_by = ?", "deleted_at IS NULL"];
  if (filters.start) {
    conditions.push("scheduled_at >= ?");
    params.push(String(filters.start));
  }
  if (filters.end) {
    conditions.push("scheduled_at <= ?");
    params.push(String(filters.end));
  }
  if (filters.status && filters.status !== "todos") {
    conditions.push("status = ?");
    params.push(String(filters.status));
  }
  return rows(`
    SELECT * FROM agenda_events
    WHERE ${conditions.join(" AND ")}
    ORDER BY scheduled_at ASC
    LIMIT 1000
  `, params).map(agendaRecordToEvent);
}

function getAgendaEvent(id, userId) {
  return agendaRecordToEvent(row("SELECT * FROM agenda_events WHERE id = ? AND created_by = ? AND deleted_at IS NULL", [String(id), userId]));
}

function upsertAgendaEvent(event, userId) {
  const normalized = normalizeAgendaEvent(event, userId);
  const existing = row("SELECT id, created_at FROM agenda_events WHERE id = ? AND created_by = ?", [normalized.id, userId]);
  if (existing) {
    run(`
      UPDATE agenda_events SET
        client_id = ?, client_name = ?, scheduled_at = ?, contact_type = ?, product = ?,
        duration_minutes = ?, notes = ?, status = ?, result = ?, cancellation_reason = ?,
        no_show_reason = ?, completed_at = ?, actual_duration_minutes = ?, result_notes = ?,
        proposal_value = ?, estimated_commission = ?, follow_up_date = ?, recurrence = ?,
        recurrence_until = ?, updated_at = ?, deleted_at = NULL
      WHERE id = ? AND created_by = ?
    `, [
      normalized.clientId || null,
      normalized.clientName,
      normalized.scheduledAt,
      normalized.contactType,
      normalized.product,
      normalized.durationMinutes,
      normalized.notes,
      normalized.status,
      normalized.result,
      normalized.cancellationReason,
      normalized.noShowReason,
      normalized.completedAt || null,
      normalized.actualDurationMinutes || null,
      normalized.resultNotes,
      normalized.proposalValue || null,
      normalized.estimatedCommission || null,
      normalized.followUpDate || null,
      normalized.recurrence,
      normalized.recurrenceUntil || null,
      normalized.updatedAt,
      normalized.id,
      userId
    ]);
    audit(userId, "agenda.update", "agenda_event", normalized.id, { clientName: normalized.clientName, status: normalized.status });
  } else {
    run(`
      INSERT INTO agenda_events
        (id, client_id, client_name, scheduled_at, contact_type, product, duration_minutes, notes,
         status, result, cancellation_reason, no_show_reason, completed_at, actual_duration_minutes,
         result_notes, proposal_value, estimated_commission, follow_up_date, recurrence, recurrence_until,
         created_by, created_at, updated_at, deleted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)
    `, [
      normalized.id,
      normalized.clientId || null,
      normalized.clientName,
      normalized.scheduledAt,
      normalized.contactType,
      normalized.product,
      normalized.durationMinutes,
      normalized.notes,
      normalized.status,
      normalized.result,
      normalized.cancellationReason,
      normalized.noShowReason,
      normalized.completedAt || null,
      normalized.actualDurationMinutes || null,
      normalized.resultNotes,
      normalized.proposalValue || null,
      normalized.estimatedCommission || null,
      normalized.followUpDate || null,
      normalized.recurrence,
      normalized.recurrenceUntil || null,
      userId,
      normalized.createdAt,
      normalized.updatedAt
    ]);
    audit(userId, "agenda.create", "agenda_event", normalized.id, { clientName: normalized.clientName, scheduledAt: normalized.scheduledAt });
  }
  persist();
  return getAgendaEvent(normalized.id, userId);
}

function cancelAgendaEvent(id, userId, reason = "") {
  const event = getAgendaEvent(id, userId);
  if (!event) return null;
  run(
    "UPDATE agenda_events SET status = 'cancelado', cancellation_reason = ?, updated_at = ? WHERE id = ? AND created_by = ?",
    [String(reason || "").trim(), nowIso(), String(id), userId]
  );
  audit(userId, "agenda.cancel", "agenda_event", id, { reason });
  persist();
  return getAgendaEvent(id, userId);
}

function deleteAgendaEvent(id, userId) {
  const event = getAgendaEvent(id, userId);
  if (!event) return false;
  run("UPDATE agenda_events SET deleted_at = ?, updated_at = ? WHERE id = ? AND created_by = ?", [nowIso(), nowIso(), String(id), userId]);
  audit(userId, "agenda.delete", "agenda_event", id, {});
  persist();
  return true;
}

function agendaStats(userId, filters = {}) {
  const events = listAgendaEvents(userId, filters);
  const total = events.length;
  const realized = events.filter(event => event.status === "realizado").length;
  const pending = events.filter(event => event.status === "pendente").length;
  const canceled = events.filter(event => event.status === "cancelado").length;
  const notDone = events.filter(event => event.status === "nao_realizado").length;
  const sales = events.filter(event => event.result === "venda");
  const proposalValue = sales.reduce((sum, event) => sum + (Number(event.proposalValue) || 0), 0);
  const commission = sales.reduce((sum, event) => sum + (Number(event.estimatedCommission) || 0), 0);
  const followUps = events.filter(event => event.followUpDate || (event.result === "nao_venda" && event.status === "realizado")).length;
  return {
    total,
    realized,
    pending,
    canceled,
    notDone,
    sales: sales.length,
    closeRate: realized ? Math.round((sales.length / realized) * 1000) / 10 : 0,
    proposalValue,
    commission,
    followUps
  };
}

function normalizeClosedPolicy(policy = {}, userId) {
  const timestamp = nowIso();
  const coverage = Number(policy.coverage) || 0;
  const premium = Number(policy.premium) || 0;
  const deductible = Number(policy.deductible) || 0;
  const deductibleRate = coverage ? deductible / coverage : 0;
  const premiumRate = coverage ? premium / coverage : 0;
  const risk = policy.risk || (deductibleRate > 0.03 || premiumRate > 0.06 ? "alto" : deductibleRate > 0.015 || premiumRate > 0.035 ? "medio" : "baixo");
  const riskPenalty = { alto: 20, medio: 10, baixo: 3 }[risk] || 10;
  const score = Number(policy.score) || Math.max(35, Math.min(96, Math.round(100 - riskPenalty - deductibleRate * 180 - premiumRate * 90)));
  return {
    id: String(policy.id || crypto.randomUUID()),
    clientId: String(policy.clientId || policy.client_id || ""),
    clientName: String(policy.clientName || policy.client_name || "Cliente sem nome").trim(),
    product: String(policy.product || "Vida").trim(),
    insurer: String(policy.insurer || "Seguradora nao informada").trim(),
    policyNumber: String(policy.policyNumber || policy.policy_number || "").trim(),
    validUntil: String(policy.validUntil || policy.valid_until || "").trim(),
    premium,
    coverage,
    deductible,
    notes: String(policy.notes || "").trim(),
    status: String(policy.status || "vigente").trim(),
    score,
    risk,
    createdAt: policy.createdAt || policy.created_at || timestamp,
    updatedAt: timestamp,
    createdBy: userId
  };
}

function closedPolicyRecordToObject(record) {
  if (!record) return null;
  const data = parseJson(record.data_json, {});
  return {
    ...data,
    id: record.id,
    clientId: record.client_id,
    clientName: record.client_name,
    product: record.product,
    insurer: record.insurer,
    policyNumber: record.policy_number || "",
    validUntil: record.valid_until || "",
    premium: Number(record.premium) || 0,
    coverage: Number(record.coverage) || 0,
    deductible: Number(record.deductible) || 0,
    notes: record.notes || "",
    status: record.status,
    score: Number(record.score) || 0,
    risk: record.risk || "medio",
    createdAt: record.created_at,
    updatedAt: record.updated_at
  };
}

function listClosedPolicies(userId) {
  return rows(`
    SELECT * FROM closed_policies
    WHERE created_by = ? AND deleted_at IS NULL
    ORDER BY updated_at DESC
    LIMIT 1000
  `, [userId]).map(closedPolicyRecordToObject);
}

function getClosedPolicy(id, userId) {
  return closedPolicyRecordToObject(row("SELECT * FROM closed_policies WHERE id = ? AND created_by = ? AND deleted_at IS NULL", [String(id), userId]));
}

function upsertClosedPolicy(policy, userId) {
  const normalized = normalizeClosedPolicy(policy, userId);
  const existing = row("SELECT id FROM closed_policies WHERE id = ? AND created_by = ?", [normalized.id, userId]);
  const dataJson = JSON.stringify(normalized);
  if (existing) {
    run(`
      UPDATE closed_policies SET
        client_id = ?, client_name = ?, product = ?, insurer = ?, policy_number = ?, valid_until = ?,
        premium = ?, coverage = ?, deductible = ?, notes = ?, status = ?, score = ?, risk = ?,
        data_json = ?, updated_at = ?, deleted_at = NULL
      WHERE id = ? AND created_by = ?
    `, [
      normalized.clientId,
      normalized.clientName,
      normalized.product,
      normalized.insurer,
      normalized.policyNumber,
      normalized.validUntil,
      normalized.premium,
      normalized.coverage,
      normalized.deductible,
      normalized.notes,
      normalized.status,
      normalized.score,
      normalized.risk,
      dataJson,
      normalized.updatedAt,
      normalized.id,
      userId
    ]);
    audit(userId, "closed_policy.update", "closed_policy", normalized.id, { clientName: normalized.clientName });
  } else {
    run(`
      INSERT INTO closed_policies
        (id, client_id, client_name, product, insurer, policy_number, valid_until, premium, coverage,
         deductible, notes, status, score, risk, data_json, created_by, created_at, updated_at, deleted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)
    `, [
      normalized.id,
      normalized.clientId,
      normalized.clientName,
      normalized.product,
      normalized.insurer,
      normalized.policyNumber,
      normalized.validUntil,
      normalized.premium,
      normalized.coverage,
      normalized.deductible,
      normalized.notes,
      normalized.status,
      normalized.score,
      normalized.risk,
      dataJson,
      userId,
      normalized.createdAt,
      normalized.updatedAt
    ]);
    audit(userId, "closed_policy.create", "closed_policy", normalized.id, { clientName: normalized.clientName });
  }
  persist();
  return getClosedPolicy(normalized.id, userId);
}

function deleteClosedPolicy(id, userId) {
  const policy = getClosedPolicy(id, userId);
  if (!policy) return false;
  run("UPDATE closed_policies SET deleted_at = ?, updated_at = ? WHERE id = ? AND created_by = ?", [nowIso(), nowIso(), String(id), userId]);
  audit(userId, "closed_policy.delete", "closed_policy", id, {});
  persist();
  return true;
}

function normalizeClaim(claim = {}, userId) {
  const timestamp = nowIso();
  return {
    id: String(claim.id || crypto.randomUUID()),
    clientId: String(claim.clientId || claim.client_id || "").trim(),
    clientName: String(claim.clientName || claim.client_name || "Cliente sem nome").trim(),
    policyId: String(claim.policyId || claim.policy_id || "").trim(),
    occurrenceDate: String(claim.occurrenceDate || claim.occurrence_date || "").trim(),
    noticeDate: String(claim.noticeDate || claim.notice_date || "").trim(),
    claimType: String(claim.claimType || claim.claim_type || "outro").trim(),
    insurer: String(claim.insurer || "").trim(),
    claimNumber: String(claim.claimNumber || claim.claim_number || "").trim(),
    description: String(claim.description || "").trim(),
    estimatedLoss: Number(claim.estimatedLoss || claim.estimated_loss) || 0,
    indemnifiedValue: Number(claim.indemnifiedValue || claim.indemnified_value) || 0,
    status: String(claim.status || "aberto").trim(),
    nextAction: String(claim.nextAction || claim.next_action || "").trim(),
    nextActionDate: String(claim.nextActionDate || claim.next_action_date || "").trim(),
    contactPerson: String(claim.contactPerson || claim.contact_person || "").trim(),
    notes: String(claim.notes || "").trim(),
    createdAt: claim.createdAt || claim.created_at || timestamp,
    updatedAt: timestamp,
    createdBy: userId
  };
}

function claimRecordToObject(record) {
  if (!record) return null;
  const data = parseJson(record.data_json, {});
  return {
    ...data,
    id: record.id,
    clientId: record.client_id,
    clientName: record.client_name,
    policyId: record.policy_id || "",
    occurrenceDate: record.occurrence_date,
    noticeDate: record.notice_date || "",
    claimType: record.claim_type,
    insurer: record.insurer || "",
    claimNumber: record.claim_number || "",
    description: record.description || "",
    estimatedLoss: Number(record.estimated_loss) || 0,
    indemnifiedValue: Number(record.indemnified_value) || 0,
    status: record.status,
    nextAction: record.next_action || "",
    nextActionDate: record.next_action_date || "",
    contactPerson: record.contact_person || "",
    notes: record.notes || "",
    createdAt: record.created_at,
    updatedAt: record.updated_at
  };
}

function listClaims(userId) {
  return rows(`
    SELECT * FROM claims
    WHERE created_by = ? AND deleted_at IS NULL
    ORDER BY occurrence_date DESC, updated_at DESC
    LIMIT 1000
  `, [userId]).map(claimRecordToObject);
}

function getClaim(id, userId) {
  return claimRecordToObject(row("SELECT * FROM claims WHERE id = ? AND created_by = ? AND deleted_at IS NULL", [String(id), userId]));
}

function upsertClaim(claim, userId) {
  const normalized = normalizeClaim(claim, userId);
  const existing = row("SELECT id FROM claims WHERE id = ? AND created_by = ?", [normalized.id, userId]);
  const dataJson = JSON.stringify(normalized);
  if (existing) {
    run(`
      UPDATE claims SET
        client_id = ?, client_name = ?, policy_id = ?, occurrence_date = ?, notice_date = ?,
        claim_type = ?, insurer = ?, claim_number = ?, description = ?, estimated_loss = ?,
        indemnified_value = ?, status = ?, next_action = ?, next_action_date = ?,
        contact_person = ?, notes = ?, data_json = ?, updated_at = ?, deleted_at = NULL
      WHERE id = ? AND created_by = ?
    `, [
      normalized.clientId,
      normalized.clientName,
      normalized.policyId,
      normalized.occurrenceDate,
      normalized.noticeDate,
      normalized.claimType,
      normalized.insurer,
      normalized.claimNumber,
      normalized.description,
      normalized.estimatedLoss,
      normalized.indemnifiedValue,
      normalized.status,
      normalized.nextAction,
      normalized.nextActionDate,
      normalized.contactPerson,
      normalized.notes,
      dataJson,
      normalized.updatedAt,
      normalized.id,
      userId
    ]);
    audit(userId, "claim.update", "claim", normalized.id, { clientName: normalized.clientName, status: normalized.status });
  } else {
    run(`
      INSERT INTO claims
        (id, client_id, client_name, policy_id, occurrence_date, notice_date, claim_type, insurer,
         claim_number, description, estimated_loss, indemnified_value, status, next_action,
         next_action_date, contact_person, notes, data_json, created_by, created_at, updated_at, deleted_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)
    `, [
      normalized.id,
      normalized.clientId,
      normalized.clientName,
      normalized.policyId,
      normalized.occurrenceDate,
      normalized.noticeDate,
      normalized.claimType,
      normalized.insurer,
      normalized.claimNumber,
      normalized.description,
      normalized.estimatedLoss,
      normalized.indemnifiedValue,
      normalized.status,
      normalized.nextAction,
      normalized.nextActionDate,
      normalized.contactPerson,
      normalized.notes,
      dataJson,
      userId,
      normalized.createdAt,
      normalized.updatedAt
    ]);
    audit(userId, "claim.create", "claim", normalized.id, { clientName: normalized.clientName, status: normalized.status });
  }
  persist();
  return getClaim(normalized.id, userId);
}

function deleteClaim(id, userId) {
  const claim = getClaim(id, userId);
  if (!claim) return false;
  run("UPDATE claims SET deleted_at = ?, updated_at = ? WHERE id = ? AND created_by = ?", [nowIso(), nowIso(), String(id), userId]);
  audit(userId, "claim.delete", "claim", id, {});
  persist();
  return true;
}

function setSetting(key, value, userId = null) {
  const timestamp = nowIso();
  const storedKey = scopedSettingKey(key, userId);
  run(
    "INSERT OR REPLACE INTO settings (key, value_json, updated_at) VALUES (?, ?, ?)",
    [storedKey, JSON.stringify(value), timestamp]
  );
  audit(userId, "setting.upsert", "setting", key, { scoped: Boolean(userId) });
  persist();
}

function getSetting(key, fallback = null, userId = null) {
  const storedKey = scopedSettingKey(key, userId);
  const record = row("SELECT value_json FROM settings WHERE key = ?", [storedKey]);
  return record ? parseJson(record.value_json, fallback) : fallback;
}

function deleteSetting(key, userId = null) {
  run("DELETE FROM settings WHERE key = ?", [scopedSettingKey(key, userId)]);
  audit(userId, "setting.delete", "setting", key, { scoped: Boolean(userId) });
  persist();
}

function listAuditLogs(userId = null) {
  const params = userId ? [userId] : [];
  const where = userId ? "WHERE user_id = ?" : "";
  return rows(`
    SELECT audit_logs.*, users.name AS user_name, users.email AS user_email
    FROM audit_logs
    LEFT JOIN users ON users.id = audit_logs.user_id
    ${where}
    ORDER BY audit_logs.id DESC
    LIMIT 500
  `, params).map(record => ({
    id: record.id,
    userId: record.user_id,
    userName: record.user_name || "",
    userEmail: record.user_email || "",
    action: record.action,
    entityType: record.entity_type,
    entityId: record.entity_id,
    metadata: parseJson(record.metadata_json, {}),
    createdAt: record.created_at
  }));
}

function login(email, password) {
  const user = row("SELECT * FROM users WHERE lower(email) = lower(?)", [String(email || "").trim()]);
  if (!user || !verifyPassword(password || "", user.password_salt, user.password_hash)) {
    return null;
  }
  const session = createSession(user);
  return { user: publicUser(user), session };
}

function getUserBySession(token) {
  if (!token) return null;
  const record = row(
    "SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token = ? AND sessions.expires_at > ?",
    [token, nowIso()]
  );
  return publicUser(record);
}

function deleteSession(token) {
  const session = row("SELECT * FROM sessions WHERE token = ?", [token]);
  run("DELETE FROM sessions WHERE token = ?", [token]);
  if (session) audit(session.user_id, "auth.logout", "user", session.user_id, {});
}

function changePassword(userId, currentPassword, newPassword) {
  const user = row("SELECT * FROM users WHERE id = ?", [userId]);
  if (!user || !verifyPassword(currentPassword || "", user.password_salt, user.password_hash)) {
    return false;
  }
  const { salt, hash } = hashPassword(newPassword);
  run("UPDATE users SET password_hash = ?, password_salt = ? WHERE id = ?", [hash, salt, userId]);
  run("DELETE FROM sessions WHERE user_id = ?", [userId]);
  audit(userId, "auth.password_change", "user", userId, {});
  persist();
  return true;
}

function stats() {
  return {
    dbPath,
    users: row("SELECT COUNT(*) AS count FROM users").count,
    clients: row("SELECT COUNT(*) AS count FROM clients").count,
    agendaEvents: row("SELECT COUNT(*) AS count FROM agenda_events WHERE deleted_at IS NULL").count,
    closedPolicies: row("SELECT COUNT(*) AS count FROM closed_policies WHERE deleted_at IS NULL").count,
    claims: row("SELECT COUNT(*) AS count FROM claims WHERE deleted_at IS NULL").count,
    insurers: row("SELECT COUNT(*) AS count FROM insurers WHERE deleted_at IS NULL").count,
    analyses: row("SELECT COUNT(*) AS count FROM analyses").count,
    reports: row("SELECT COUNT(*) AS count FROM reports").count,
    attachments: row("SELECT COUNT(*) AS count FROM attachments").count,
    auditLogs: row("SELECT COUNT(*) AS count FROM audit_logs").count
  };
}

const api = {
  audit,
  agendaStats,
  changePassword,
  cleanupLegacyClientCopiesForBrokers,
  confirmRegistrationPin,
  createRegistrationPin,
  createUser,
  deleteClient,
  deleteAttachment,
  deleteClaim,
  deleteClosedPolicy,
  deleteInsurerConditionDocument,
  deleteInsurer,
  deleteAgendaEvent,
  deleteSession,
  deleteSetting,
  deleteUser,
  getSetting,
  getUserBySession,
  initDatabase,
  cancelAgendaEvent,
  getAgendaEvent,
  getAttachment,
  getClaim,
  getClosedPolicy,
  getInsurer,
  listAgendaEvents,
  listAnalyses,
  listAttachments,
  listClaimAttachments,
  listAuditLogs,
  listClients,
  listAdminClientOwnership,
  listClaims,
  listClosedPolicies,
  listInsurers,
  listReports,
  listUsers,
  login,
  saveAnalysis,
  saveAttachment,
  saveClaimAttachment,
  saveReport,
  setSetting,
  setUserRole,
  stats,
  transferClient,
  upsertClaim,
  upsertClosedPolicy,
  upsertInsurer,
  upsertAgendaEvent,
  upsertClient
};

module.exports = api;
