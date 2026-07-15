const http = require("http");
const fs = require("fs");
const path = require("path");
const net = require("net");
const tls = require("tls");
const https = require("https");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const database = require("./database");

const root = path.resolve(process.cwd());
const envPath = path.join(root, ".env.local");
const dataDir = path.join(root, "data");
const emailOutboxPath = path.join(dataDir, "email-outbox.jsonl");
const port = Number(process.env.PORT || 4173);
const dbReady = database.initDatabase();

const allowedExtensions = new Set([".html", ".css", ".js", ".pdf", ".docx", ".md", ".png", ".jpg", ".jpeg", ".webp", ".svg"]);
const types = {
  ".html": "text/html;charset=utf-8",
  ".css": "text/css;charset=utf-8",
  ".js": "application/javascript;charset=utf-8",
  ".pdf": "application/pdf",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".md": "text/markdown;charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml"
};

const securityHeaders = {
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    "form-action 'self'"
  ].join("; "),
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY"
};

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  return fs.readFileSync(filePath, "utf8").split(/\r?\n/).reduce((env, line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return env;
    const separator = trimmed.indexOf("=");
    if (separator <= 0) return env;
    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim().replace(/^"|"$/g, "");
    env[key] = value;
    return env;
  }, {});
}

function writeEnvFile(config) {
  const currentEnv = parseEnvFile(envPath);
  const merged = {
    ...currentEnv,
    AI_PROVIDER: config.provider,
    AI_MODEL: config.model,
    AI_ENDPOINT: config.endpoint,
    AI_API_KEY: config.apiKey
  };
  const lines = [
    "# Local SeguroWeb secrets. Do not commit this file.",
    `AI_PROVIDER=${merged.AI_PROVIDER || ""}`,
    `AI_MODEL=${merged.AI_MODEL || ""}`,
    `AI_ENDPOINT=${merged.AI_ENDPOINT || ""}`,
    `AI_API_KEY=${merged.AI_API_KEY || ""}`,
    "",
    `RESEND_API_KEY=${merged.RESEND_API_KEY || ""}`,
    `RESEND_FROM=${merged.RESEND_FROM || ""}`,
    "",
    `SMTP_HOST=${merged.SMTP_HOST || ""}`,
    `SMTP_PORT=${merged.SMTP_PORT || ""}`,
    `SMTP_SECURE=${merged.SMTP_SECURE || ""}`,
    `SMTP_TLS_REJECT_UNAUTHORIZED=${merged.SMTP_TLS_REJECT_UNAUTHORIZED || ""}`,
    `SMTP_USER=${merged.SMTP_USER || ""}`,
    `SMTP_PASS=${merged.SMTP_PASS || ""}`,
    `SMTP_FROM=${merged.SMTP_FROM || ""}`
  ];
  fs.writeFileSync(envPath, `${lines.join("\n")}\n`, "utf8");
}

function getDefaultAiConfig() {
  const fileEnv = parseEnvFile(envPath);
  return {
    provider: process.env.AI_PROVIDER || fileEnv.AI_PROVIDER || "openai",
    model: process.env.AI_MODEL || fileEnv.AI_MODEL || "gpt-4.1-mini",
    endpoint: process.env.AI_ENDPOINT || fileEnv.AI_ENDPOINT || "https://api.openai.com/v1",
    apiKey: process.env.AI_API_KEY || fileEnv.AI_API_KEY || ""
  };
}

function getAiConfig(db, userId) {
  const defaults = getDefaultAiConfig();
  return db.getSetting("aiConfig", { ...defaults, apiKey: "" }, userId);
}

function publicAiConfig(config = getDefaultAiConfig()) {
  return {
    provider: config.provider,
    model: config.model,
    endpoint: config.endpoint,
    configured: Boolean(config.apiKey),
    maskedKey: maskSecret(config.apiKey)
  };
}

function isAdminUser(user) {
  return user?.role === "admin";
}

function requireAdmin(res, reqMethod, user) {
  if (isAdminUser(user)) return false;
  sendJson(res, 403, { ok: false, error: "Acesso restrito a administradores." }, reqMethod);
  return true;
}

function maskSecret(secret) {
  if (!secret) return "Não informada";
  if (secret.length <= 8) return "••••";
  return `${secret.slice(0, 4)}••••${secret.slice(-4)}`;
}

function smtpConfig() {
  const fileEnv = parseEnvFile(envPath);
  const rejectUnauthorizedValue = process.env.SMTP_TLS_REJECT_UNAUTHORIZED || fileEnv.SMTP_TLS_REJECT_UNAUTHORIZED;
  return {
    host: process.env.SMTP_HOST || fileEnv.SMTP_HOST || "",
    port: Number(process.env.SMTP_PORT || fileEnv.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || fileEnv.SMTP_SECURE || "").toLowerCase() === "true",
    rejectUnauthorized: String(rejectUnauthorizedValue || "true").toLowerCase() !== "false",
    user: process.env.SMTP_USER || fileEnv.SMTP_USER || "",
    pass: process.env.SMTP_PASS || fileEnv.SMTP_PASS || "",
    from: process.env.SMTP_FROM || fileEnv.SMTP_FROM || process.env.SMTP_USER || fileEnv.SMTP_USER || "SeguroWeb <no-reply@seguro.local>"
  };
}

function resendConfig() {
  const fileEnv = parseEnvFile(envPath);
  const rejectUnauthorizedValue = process.env.RESEND_TLS_REJECT_UNAUTHORIZED || fileEnv.RESEND_TLS_REJECT_UNAUTHORIZED;
  return {
    apiKey: process.env.RESEND_API_KEY || fileEnv.RESEND_API_KEY || "",
    from: process.env.RESEND_FROM || fileEnv.RESEND_FROM || process.env.MAIL_FROM || fileEnv.MAIL_FROM || "SeguroWeb <onboarding@resend.dev>",
    rejectUnauthorized: String(rejectUnauthorizedValue || "true").toLowerCase() !== "false"
  };
}

function encodeHeader(value) {
  return String(value || "").replace(/[\r\n]/g, " ");
}

function postJson(url, headers, payload, options = {}) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const body = JSON.stringify(payload);
    const request = https.request({
      hostname: parsedUrl.hostname,
      path: `${parsedUrl.pathname}${parsedUrl.search}`,
      method: "POST",
      agent: new https.Agent({
        rejectUnauthorized: options.rejectUnauthorized !== false
      }),
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body),
        ...headers
      }
    }, response => {
      let responseBody = "";
      response.setEncoding("utf8");
      response.on("data", chunk => {
        responseBody += chunk;
      });
      response.on("end", () => {
        let data = {};
        try {
          data = responseBody ? JSON.parse(responseBody) : {};
        } catch {
          data = { raw: responseBody };
        }
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve(data);
          return;
        }
        reject(new Error(data?.message || data?.error || `Resend falhou: HTTP ${response.statusCode}`));
      });
    });
    request.once("error", reject);
    request.write(body);
    request.end();
  });
}

async function sendResendMail(config, { to, subject, text }) {
  if (!config.apiKey) throw new Error("RESEND_API_KEY nao configurada.");
  return postJson("https://api.resend.com/emails", {
    Authorization: `Bearer ${config.apiKey}`
  }, {
    from: config.from,
    to: [to],
    subject,
    text
  }, { rejectUnauthorized: config.rejectUnauthorized });
}

function smtpRead(socket) {
  return new Promise((resolve, reject) => {
    let buffer = "";
    const onData = chunk => {
      buffer += chunk.toString("utf8");
      const lines = buffer.split(/\r?\n/).filter(Boolean);
      const last = lines[lines.length - 1] || "";
      if (/^\d{3} /.test(last)) {
        socket.off("data", onData);
        resolve(buffer);
      }
    };
    socket.on("data", onData);
    socket.once("error", reject);
  });
}

async function smtpCommand(socket, command, expected = /^[23]/) {
  socket.write(`${command}\r\n`);
  const response = await smtpRead(socket);
  if (!expected.test(response)) throw new Error(`SMTP falhou: ${response.trim()}`);
  return response;
}

async function sendSmtpMail(config, { to, subject, text }) {
  const tlsOptions = {
    servername: config.host,
    rejectUnauthorized: config.rejectUnauthorized
  };
  const socket = config.secure
    ? tls.connect(config.port, config.host, tlsOptions)
    : net.connect(config.port, config.host);
  await new Promise((resolve, reject) => {
    socket.once("connect", resolve);
    socket.once("error", reject);
  });
  const greeting = await smtpRead(socket);
  if (!/^220/.test(greeting)) throw new Error(`SMTP indisponivel: ${greeting.trim()}`);
  await smtpCommand(socket, `EHLO ${config.host}`);
  if (!config.secure) {
    await smtpCommand(socket, "STARTTLS");
    const secureSocket = tls.connect({ socket, ...tlsOptions });
    await new Promise((resolve, reject) => {
      secureSocket.once("secureConnect", resolve);
      secureSocket.once("error", reject);
    });
    await smtpCommand(secureSocket, `EHLO ${config.host}`);
    return sendSmtpMailOverSocket(secureSocket, config, { to, subject, text });
  }
  return sendSmtpMailOverSocket(socket, config, { to, subject, text });
}

async function sendSmtpMailOverSocket(socket, config, { to, subject, text }) {
  if (config.user && config.pass) {
    await smtpCommand(socket, "AUTH LOGIN", /^334/);
    await smtpCommand(socket, Buffer.from(config.user).toString("base64"), /^334/);
    await smtpCommand(socket, Buffer.from(config.pass).toString("base64"), /^235/);
  }
  const fromAddress = String(config.from).match(/<([^>]+)>/)?.[1] || config.from;
  await smtpCommand(socket, `MAIL FROM:<${fromAddress}>`);
  await smtpCommand(socket, `RCPT TO:<${to}>`);
  await smtpCommand(socket, "DATA", /^354/);
  const message = [
    `From: ${encodeHeader(config.from)}`,
    `To: ${encodeHeader(to)}`,
    `Subject: ${encodeHeader(subject)}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "",
    text
  ].join("\r\n");
  await smtpCommand(socket, `${message}\r\n.`, /^250/);
  await smtpCommand(socket, "QUIT", /^221/).catch(() => {});
  socket.end();
}

async function sendRegistrationPinEmail({ email, name, pin, expiresAt }) {
  const subject = "Seu PIN de cadastro no SeguroWeb";
  const text = [
    `Ola, ${name || "corretor"}.`,
    "",
    `Seu PIN de cadastro no SeguroWeb e: ${pin}`,
    `Ele expira em ${new Date(expiresAt).toLocaleString("pt-BR")}.`,
    "",
    "Se voce nao solicitou este cadastro, ignore esta mensagem."
  ].join("\n");
  const resend = resendConfig();
  if (resend.apiKey) {
    await sendResendMail(resend, { to: email, subject, text });
    return { mode: "resend" };
  }
  const config = smtpConfig();
  if (config.host) {
    await sendSmtpMail(config, { to: email, subject, text });
    return { mode: "smtp" };
  }
  fs.mkdirSync(dataDir, { recursive: true });
  fs.appendFileSync(emailOutboxPath, `${JSON.stringify({ to: email, subject, text, createdAt: new Date().toISOString() })}\n`, "utf8");
  return { mode: "outbox", outbox: emailOutboxPath };
}

function plainText(value, maxLength = 500) {
  return String(value || "")
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLength);
}

function normalizeImportText(value) {
  return String(value || "")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImportDate(value) {
  const match = String(value || "").match(/(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})|(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return "";
  if (match[4]) return `${match[4]}-${match[5]}-${match[6]}`;
  const day = match[1].padStart(2, "0");
  const month = match[2].padStart(2, "0");
  let year = match[3];
  if (year.length === 2) year = String(Number(year) > 30 ? 1900 + Number(year) : 2000 + Number(year));
  return `${year}-${month}-${day}`;
}

function ageFromImportBirthDate(birthDate) {
  if (!birthDate) return "";
  const date = new Date(`${birthDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "";
  const now = new Date();
  let age = now.getFullYear() - date.getFullYear();
  if (now.getMonth() < date.getMonth() || (now.getMonth() === date.getMonth() && now.getDate() < date.getDate())) age -= 1;
  return String(age);
}

function parseImportMoney(value) {
  const match = String(value || "").match(/-?\d{1,3}(?:\.\d{3})*(?:,\d{2})?|-?\d+(?:,\d{2})?/);
  return match ? match[0].replace(/\./g, "").replace(",", ".") : "";
}

function titleCaseImportName(value) {
  return plainText(value, 160)
    .toLowerCase()
    .replace(/\b([a-zà-ú])/gi, letter => letter.toUpperCase())
    .replace(/\b(De|Da|Do|Das|Dos|E)\b/g, part => part.toLowerCase());
}

function findImportValue(text, labels = [], max = 160) {
  const normalized = normalizeImportText(text);
  for (const label of labels) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`${escaped}\\s*[:\\-]?\\s*([^\\n]{1,${max}})`, "i");
    const match = normalized.match(regex);
    if (match) return plainText(match[1], max);
  }
  return "";
}

function parseDelimitedLine(line, delimiter) {
  const output = [];
  let current = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (char === '"' && line[index + 1] === '"') {
      current += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      output.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  output.push(current.trim());
  return output;
}

function parseCsvClients(text, sourceFileName) {
  const lines = normalizeImportText(text).split(/\n+/).filter(Boolean);
  if (lines.length < 2) return [];
  const delimiter = (lines[0].match(/;/g) || []).length >= (lines[0].match(/,/g) || []).length ? ";" : ",";
  const headers = parseDelimitedLine(lines[0], delimiter).map(header => plainText(header, 80).toLowerCase());
  return lines.slice(1).map((line, index) => {
    const cells = parseDelimitedLine(line, delimiter);
    const record = {};
    headers.forEach((header, cellIndex) => {
      record[header] = cells[cellIndex] || "";
    });
    return clientFromImportRecord(record, sourceFileName, index + 1);
  }).filter(client => client.name);
}

function recordValue(record, keys) {
  const normalized = Object.entries(record).reduce((acc, [key, value]) => {
    acc[String(key || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()] = value;
    return acc;
  }, {});
  for (const key of keys) {
    const lookup = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (normalized[lookup]) return normalized[lookup];
  }
  return "";
}

function clientFromImportRecord(record, sourceFileName, rowNumber = 1) {
  const name = titleCaseImportName(recordValue(record, ["nome", "nome completo", "cliente", "name"]));
  const birthDate = parseImportDate(recordValue(record, ["data nascimento", "data de nascimento", "nascimento", "birthdate", "birth date"]));
  return {
    id: plainText(recordValue(record, ["id", "codigo", "código"]), 60) || `IMP-${Date.now()}-${rowNumber}`,
    name,
    document: plainText(recordValue(record, ["cpf", "cnpj", "documento", "cpf/cnpj"]), 40),
    age: plainText(recordValue(record, ["idade"]), 8) || ageFromImportBirthDate(birthDate),
    birthDate,
    gender: plainText(recordValue(record, ["sexo", "genero", "gênero"]), 30) || "A validar",
    phone: plainText(recordValue(record, ["telefone", "celular", "whatsapp"]), 40),
    email: plainText(recordValue(record, ["email", "e-mail"]), 120),
    spouseName: titleCaseImportName(recordValue(record, ["conjuge", "cônjuge", "esposa", "marido"])),
    profile: plainText(recordValue(record, ["perfil", "produto"]), 100) || "Importado",
    monthlyPremium: parseImportMoney(recordValue(record, ["premio", "prêmio", "premio mensal", "prêmio mensal"])),
    coverage: parseImportMoney(recordValue(record, ["capital", "cobertura", "capital segurado"])),
    reserve: parseImportMoney(recordValue(record, ["reserva"])),
    monthlyIncome: parseImportMoney(recordValue(record, ["renda", "renda liquida", "renda líquida"])),
    monthlyNeed: parseImportMoney(recordValue(record, ["necessidade mensal", "custo mensal", "padrao de vida", "padrão de vida"])),
    status: "Importado",
    notes: plainText(recordValue(record, ["observacoes", "observações", "notas", "notes"]), 900) || `Importado de ${sourceFileName}.`,
    importSourceFile: sourceFileName,
    importSourceType: "csv",
    importedAt: new Date().toISOString()
  };
}

function parseClientFromDocumentText(text, sourceFileName) {
  const normalized = normalizeImportText(text);
  const adnHeader = normalized.match(/^\s*([^\n]{4,90}?)\s+Data Nasc\.\s+(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/i);
  const name = titleCaseImportName(
    (adnHeader && adnHeader[1]) ||
    findImportValue(normalized, ["Nome completo", "Nome do cliente", "Cliente", "Nome"], 120) ||
    path.basename(sourceFileName, path.extname(sourceFileName)).replace(/^ADN MODELO GOOGLE\s*/i, "").replace(/\(\d+\)/g, "")
  );
  const birthDate = parseImportDate(
    (adnHeader && adnHeader[2]) ||
    findImportValue(normalized, ["Data Nasc.", "Data de nascimento", "Nascimento"], 40)
  );
  const spouseBlock = normalized.match(/C[oô]njuge\s+([\s\S]{0,120}?)(?:Filho|O seu filho|Casamento|Educa)/i);
  const spouseName = spouseBlock ? titleCaseImportName(spouseBlock[1].replace(/\d{1,2}[/-]\d{1,2}[/-]\d{2,4}/g, "")) : "";
  const monthlyNeed = parseImportMoney(findImportValue(normalized, ["Custo Total", "Necessidade mensal", "Padrão de Vida"], 80));
  const monthlyIncome = parseImportMoney(findImportValue(normalized, ["Renda líquida", "Renda liquida", "Renda Bruta"], 80));
  return {
    id: `IMP-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    name,
    document: plainText(findImportValue(normalized, ["CPF/CNPJ", "CPF", "CNPJ", "Documento"], 60), 40),
    age: ageFromImportBirthDate(birthDate),
    birthDate,
    gender: "A validar",
    phone: plainText(findImportValue(normalized, ["Telefone", "Celular", "WhatsApp"], 60), 40),
    email: plainText(findImportValue(normalized, ["E-mail", "Email"], 120), 120),
    spouseName,
    profile: "Importado",
    monthlyIncome,
    monthlyNeed,
    status: "Importado",
    notes: [
      `Importado de ${sourceFileName}.`,
      normalized.slice(0, 2500)
    ].join("\n\n"),
    importSourceFile: sourceFileName,
    importSourceType: path.extname(sourceFileName).replace(".", "").toLowerCase(),
    importedAt: new Date().toISOString()
  };
}

async function extractClientImportFile(file) {
  const fileName = plainText(file.fileName || file.name || "arquivo", 240);
  const ext = path.extname(fileName).toLowerCase();
  const buffer = Buffer.from(String(file.contentBase64 || ""), "base64");
  if (!buffer.length) throw new Error(`Arquivo ${fileName} vazio ou inválido.`);
  if (buffer.length > 25 * 1024 * 1024) throw new Error(`Arquivo ${fileName} excede 25 MB.`);
  if (ext === ".csv") {
    return parseCsvClients(buffer.toString("utf8"), fileName);
  }
  if (ext === ".pdf") {
    const parsed = await pdfParse(buffer);
    return [parseClientFromDocumentText(parsed.text || "", fileName)].filter(client => client.name);
  }
  if (ext === ".docx") {
    const parsed = await mammoth.extractRawText({ buffer });
    return [parseClientFromDocumentText(parsed.value || "", fileName)].filter(client => client.name);
  }
  throw new Error(`Formato não suportado: ${fileName}. Use PDF, DOCX ou CSV.`);
}

function normalizeEndpoint(value) {
  const endpoint = plainText(value, 300).replace(/\/+$/, "");
  return endpoint || "https://api.openai.com/v1";
}

function normalizeAgendaPayload(body = {}, userClients = []) {
  const clientId = plainText(body.clientId, 120);
  const selectedClient = clientId ? userClients.find(client => String(client.id) === clientId) : null;
  const clientName = plainText(body.clientName || selectedClient?.name || "Tempo reservado", 160);
  const contactType = plainText(body.contactType, 40) || "telefone";
  const status = plainText(body.status, 40) || "pendente";
  const result = plainText(body.result, 40) || "pendente";
  const scheduledAt = plainText(body.scheduledAt, 80);
  return {
    id: plainText(body.id, 120),
    clientId,
    clientName,
    scheduledAt,
    contactType: ["telefone", "presencial", "video", "prospeccao"].includes(contactType) ? contactType : "telefone",
    product: plainText(body.product, 120),
    durationMinutes: Math.min(240, Math.max(15, Number(body.durationMinutes) || 30)),
    notes: plainText(body.notes, 1200),
    status: ["pendente", "realizado", "cancelado", "nao_realizado"].includes(status) ? status : "pendente",
    result: ["pendente", "venda", "nao_venda", "neutro"].includes(result) ? result : "pendente",
    cancellationReason: plainText(body.cancellationReason, 500),
    noShowReason: plainText(body.noShowReason, 500),
    completedAt: plainText(body.completedAt, 80),
    actualDurationMinutes: Math.min(240, Math.max(0, Number(body.actualDurationMinutes) || 0)),
    resultNotes: plainText(body.resultNotes, 1500),
    proposalValue: Math.max(0, Number(body.proposalValue) || 0),
    estimatedCommission: Math.max(0, Number(body.estimatedCommission) || 0),
    followUpDate: plainText(body.followUpDate, 80),
    recurrence: plainText(body.recurrence, 40) || "none",
    recurrenceUntil: plainText(body.recurrenceUntil, 80)
  };
}

function normalizeClosedPolicyPayload(body = {}, userClients = []) {
  const clientId = plainText(body.clientId, 120);
  const selectedClient = userClients.find(client => String(client.id) === clientId);
  return {
    id: plainText(body.id, 120),
    clientId,
    clientName: plainText(selectedClient?.name || body.clientName, 160),
    product: plainText(body.product, 120) || "Vida",
    insurer: plainText(body.insurer, 160),
    policyNumber: plainText(body.policyNumber, 120),
    validUntil: plainText(body.validUntil, 80),
    premium: Math.max(0, Number(body.premium) || 0),
    coverage: Math.max(0, Number(body.coverage) || 0),
    deductible: Math.max(0, Number(body.deductible) || 0),
    notes: plainText(body.notes, 1500),
    status: plainText(body.status, 80) || "vigente"
  };
}

function normalizeClaimPayload(body = {}, userClients = [], userPolicies = []) {
  const clientId = plainText(body.clientId, 120);
  const selectedClient = userClients.find(client => String(client.id) === clientId);
  const policyId = plainText(body.policyId, 120);
  const selectedPolicy = userPolicies.find(policy => String(policy.id) === policyId);
  return {
    id: plainText(body.id, 120),
    clientId,
    clientName: plainText(selectedClient?.name || body.clientName, 160),
    policyId: selectedPolicy ? String(selectedPolicy.id) : "",
    occurrenceDate: plainText(body.occurrenceDate, 80),
    noticeDate: plainText(body.noticeDate, 80),
    claimType: plainText(body.claimType, 80) || "outro",
    insurer: plainText(body.insurer || selectedPolicy?.insurer, 160),
    claimNumber: plainText(body.claimNumber, 120),
    description: plainText(body.description, 1800),
    estimatedLoss: Number(body.estimatedLoss) || 0,
    indemnifiedValue: Number(body.indemnifiedValue) || 0,
    status: plainText(body.status, 80) || "aberto",
    nextAction: plainText(body.nextAction, 500),
    nextActionDate: plainText(body.nextActionDate, 80),
    contactPerson: plainText(body.contactPerson, 160),
    notes: plainText(body.notes, 1800)
  };
}

function normalizeInsurerPayload(body = {}) {
  const conditionDocuments = Array.isArray(body.conditionDocuments)
    ? body.conditionDocuments.map((document, index) => ({
        id: plainText(document.id, 120) || `COND-${Date.now()}-${index}`,
        label: plainText(document.label || document.name || document.fileName || `Condição ${index + 1}`, 180),
        fileName: plainText(document.fileName, 240),
        mimeType: plainText(document.mimeType, 120) || "application/pdf",
        size: Math.max(0, Number(document.size) || 0),
        contentBase64: plainText(document.contentBase64, 40 * 1024 * 1024)
      }))
    : [];
  return {
    id: plainText(body.id, 120),
    name: plainText(body.name, 180),
    conditionDocuments,
    generalConditionsFileName: plainText(body.generalConditionsFileName, 240),
    generalConditionsMimeType: plainText(body.generalConditionsMimeType, 120),
    generalConditionsSize: Math.max(0, Number(body.generalConditionsSize) || 0),
    generalConditionsBase64: plainText(body.generalConditionsBase64, 40 * 1024 * 1024),
    priceTableFileName: plainText(body.priceTableFileName, 240),
    priceTableMimeType: plainText(body.priceTableMimeType, 120),
    priceTableSize: Math.max(0, Number(body.priceTableSize) || 0),
    priceTableBase64: plainText(body.priceTableBase64, 40 * 1024 * 1024),
    notes: plainText(body.notes, 1500)
  };
}

function validateInsurerDocument(payload) {
  const maxSize = 25 * 1024 * 1024;
  const documents = [
    ...((payload.conditionDocuments || []).map(document => ({
      label: document.label || document.fileName || "condição específica",
      fileName: document.fileName,
      mimeType: document.mimeType,
      size: document.size,
      content: document.contentBase64
    }))),
    {
      label: "condições gerais",
      fileName: payload.generalConditionsFileName,
      mimeType: payload.generalConditionsMimeType,
      size: payload.generalConditionsSize,
      content: payload.generalConditionsBase64
    },
    {
      label: "tabela de preços",
      fileName: payload.priceTableFileName,
      mimeType: payload.priceTableMimeType,
      size: payload.priceTableSize,
      content: payload.priceTableBase64
    }
  ];
  for (const document of documents) {
    if (!document.fileName && !document.content) continue;
    if (document.size > maxSize) return `O PDF de ${document.label} excede 25 MB.`;
    const isPdf = document.mimeType === "application/pdf" || /\.pdf$/i.test(document.fileName || "");
    if (!isPdf) return `Use apenas PDF para ${document.label}.`;
  }
  return "";
}

function sendBase64File(res, reqMethod, file) {
  if (!file || !file.contentBase64) {
    sendJson(res, 404, { ok: false, error: "Documento nao encontrado." }, reqMethod);
    return;
  }
  const buffer = Buffer.from(file.contentBase64, "base64");
  res.writeHead(200, {
    ...securityHeaders,
    "Content-Type": file.mimeType || "application/pdf",
    "Content-Length": buffer.length,
    "Content-Disposition": `inline; filename=\"${encodeHeader(file.fileName || "documento.pdf")}\"`
  });
  if (reqMethod !== "HEAD") res.end(buffer);
  else res.end();
}

function isSafeEndpoint(endpoint) {
  try {
    const url = new URL(endpoint);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:") return false;
    if (["localhost", "0.0.0.0", "::1"].includes(host)) return false;
    if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) return false;
    if (/^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) return false;
    return true;
  } catch (error) {
    return false;
  }
}

function send(res, status, body = "", headers = {}, method = "GET") {
  res.writeHead(status, { "Cache-Control": "no-store", ...securityHeaders, ...headers });
  res.end(method === "HEAD" ? "" : body);
}

function sendJson(res, status, body, method = "GET") {
  send(res, status, JSON.stringify(body), { "Content-Type": "application/json;charset=utf-8" }, method);
}

function parseCookies(req) {
  return String(req.headers.cookie || "").split(";").reduce((cookies, part) => {
    const index = part.indexOf("=");
    if (index < 0) return cookies;
    cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
    return cookies;
  }, {});
}

function sessionToken(req) {
  const authorization = req.headers.authorization || "";
  if (authorization.startsWith("Bearer ")) return authorization.slice(7);
  return parseCookies(req).sa_session || "";
}

async function currentUser(req) {
  const db = await dbReady;
  return db.getUserBySession(sessionToken(req));
}

function sendSessionCookie(res, token, expiresAt) {
  res.setHeader("Set-Cookie", [
    `sa_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Expires=${new Date(expiresAt).toUTCString()}`
  ]);
}

function clearSessionCookie(res) {
  res.setHeader("Set-Cookie", ["sa_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"]);
}

function readJsonBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > limit) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function isPathInside(basePath, targetPath) {
  const relative = path.relative(basePath, targetPath);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

function hasBlockedSegment(relativePath) {
  return relativePath.split(/[\\/]+/).some(segment => (
    segment.startsWith(".") || segment === "node_modules" || segment === "versoes"
  ));
}

function deterministicPolicyAnalysis(payload) {
  const text = plainText(payload.text, 12000);
  const fileName = plainText(payload.fileName || "documento importado", 160);
  const lower = `${text} ${fileName}`.toLowerCase();
  const signals = [
    ["exclusão", lower.includes("exclus")],
    ["franquia", lower.includes("franquia")],
    ["sinistro", lower.includes("sinistro")],
    ["vigência", lower.includes("vig")],
    ["cobertura", lower.includes("cobertura")]
  ].filter(([, present]) => present).map(([label]) => label);

  return {
    source: "backend-rules",
    summary: `Análise segura processada no backend para ${fileName}.`,
    risk: signals.includes("exclusão") || signals.includes("sinistro") ? "medio" : "baixo",
    score: Math.max(58, 92 - signals.length * 4),
    issues: [
      signals.length ? `Sinais identificados: ${signals.join(", ")}.` : "Poucos sinais técnicos foram encontrados no texto recebido.",
      "A extração completa de PDF/DOCX deve ser feita no backend na próxima etapa.",
      "A chave de IA não foi exposta ao frontend durante o processamento."
    ],
    recommendations: [
      "Validar coberturas, franquias, exclusões e vigência contra o documento original.",
      "Gerar relatório com evidências por cláusula quando a extração estruturada estiver ativa.",
      "Manter revisão humana antes de enviar recomendação ao cliente."
    ]
  };
}

async function callAiProvider(config, payload) {
  const endpoint = normalizeEndpoint(config.endpoint);
  if (!config.apiKey || !isSafeEndpoint(endpoint)) {
    return deterministicPolicyAnalysis(payload);
  }

  const text = plainText(payload.text, 12000);
  const fileName = plainText(payload.fileName || "documento importado", 160);
  const prompt = [
    "Você é um analista técnico de seguros.",
    "Analise o documento recebido e responda em JSON com summary, risk, score, issues e recommendations.",
    "Use risk como baixo, medio ou alto. Score deve ir de 0 a 100.",
    `Arquivo: ${fileName}`,
    `Conteúdo extraído: ${text || "Sem texto extraído. Use apenas metadados."}`
  ].join("\n\n");

  const response = await fetch(`${endpoint}/responses`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${config.apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: config.model,
      input: prompt,
      text: { format: { type: "json_object" } },
      max_output_tokens: 900
    })
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`AI provider error ${response.status}: ${message.slice(0, 300)}`);
  }

  const data = await response.json();
  const outputText = data.output_text || data.output?.[0]?.content?.[0]?.text || "";
  try {
    return { source: "ai-provider", ...JSON.parse(outputText) };
  } catch (error) {
    return {
      source: "ai-provider",
      summary: outputText.slice(0, 800),
      risk: "medio",
      score: 72,
      issues: ["A IA respondeu fora do formato JSON esperado."],
      recommendations: ["Reexecutar análise ou revisar manualmente."]
    };
  }
}

async function handleApi(req, res, pathname) {
  try {
    const db = await dbReady;
    const user = await currentUser(req);

    if (pathname === "/api/health" && req.method === "GET") {
      sendJson(res, 200, { ok: true, service: "SeguroWeb backend", database: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/db/status" && req.method === "GET") {
      sendJson(res, 200, { ok: true, stats: db.stats(), user }, req.method);
      return true;
    }

    if (pathname === "/api/auth/login" && req.method === "POST") {
      const body = await readJsonBody(req);
      const result = db.login(body.email, body.password);
      if (!result) {
        sendJson(res, 401, { ok: false, error: "E-mail ou senha inválidos." }, req.method);
        return true;
      }
      sendSessionCookie(res, result.session.token, result.session.expiresAt);
      sendJson(res, 200, { ok: true, user: result.user, expiresAt: result.session.expiresAt }, req.method);
      return true;
    }

    if (pathname === "/api/auth/register/request-pin" && req.method === "POST") {
      const body = await readJsonBody(req);
      const email = plainText(body.email, 160).toLowerCase();
      const name = plainText(body.name, 120);
      const password = String(body.password || "");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        sendJson(res, 400, { ok: false, error: "Informe um e-mail valido." }, req.method);
        return true;
      }
      if (password.length < 8) {
        sendJson(res, 400, { ok: false, error: "A senha deve ter pelo menos 8 caracteres." }, req.method);
        return true;
      }
      const registration = db.createRegistrationPin({ name, email, password });
      if (!registration.ok) {
        sendJson(res, 400, { ok: false, error: registration.error }, req.method);
        return true;
      }
      const delivery = await sendRegistrationPinEmail(registration);
      sendJson(res, 200, {
        ok: true,
        email: registration.email,
        expiresAt: registration.expiresAt,
        delivery: delivery.mode,
        message: delivery.mode === "smtp" || delivery.mode === "resend"
          ? "PIN enviado para o e-mail informado."
          : "PIN gerado. Configure Resend ou SMTP para envio real; em desenvolvimento ele foi salvo na caixa de saida local."
      }, req.method);
      return true;
    }

    if (pathname === "/api/auth/register/confirm" && req.method === "POST") {
      const body = await readJsonBody(req);
      const result = db.confirmRegistrationPin(body.email, body.pin);
      if (!result.ok) {
        sendJson(res, 400, { ok: false, error: result.error }, req.method);
        return true;
      }
      sendSessionCookie(res, result.session.token, result.session.expiresAt);
      sendJson(res, 200, { ok: true, user: result.user, expiresAt: result.session.expiresAt }, req.method);
      return true;
    }

    if (pathname === "/api/auth/me" && req.method === "GET") {
      sendJson(res, 200, { ok: true, user }, req.method);
      return true;
    }

    if (pathname === "/api/auth/logout" && req.method === "POST") {
      db.deleteSession(sessionToken(req));
      clearSessionCookie(res);
      sendJson(res, 200, { ok: true }, req.method);
      return true;
    }

    if (!user) {
      sendJson(res, 401, { ok: false, error: "Autenticacao obrigatoria." }, req.method);
      return true;
    }

    if (pathname === "/api/auth/change-password" && req.method === "POST") {
      const body = await readJsonBody(req);
      const currentPassword = plainText(body.currentPassword, 200);
      const newPassword = String(body.newPassword || "");
      if (newPassword.length < 8) {
        sendJson(res, 400, { ok: false, error: "A nova senha deve ter pelo menos 8 caracteres." }, req.method);
        return true;
      }
      const changed = db.changePassword(user.id, currentPassword, newPassword);
      if (!changed) {
        sendJson(res, 400, { ok: false, error: "Senha atual invalida." }, req.method);
        return true;
      }
      clearSessionCookie(res);
      sendJson(res, 200, { ok: true, message: "Senha alterada. Entre novamente." }, req.method);
      return true;
    }

    if (pathname === "/api/admin/users" && req.method === "GET") {
      if (requireAdmin(res, req.method, user)) return true;
      sendJson(res, 200, { ok: true, users: db.listUsers() }, req.method);
      return true;
    }

    if (pathname === "/api/admin/users" && req.method === "POST") {
      if (requireAdmin(res, req.method, user)) return true;
      const body = await readJsonBody(req, 128 * 1024);
      const name = plainText(body.name, 120);
      const email = plainText(body.email, 160).toLowerCase();
      const password = String(body.password || "");
      const role = body.role === "admin" ? "admin" : "broker";

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        sendJson(res, 400, { ok: false, error: "Informe nome e e-mail valido para cadastrar o usuario." }, req.method);
        return true;
      }
      if (password.length < 8) {
        sendJson(res, 400, { ok: false, error: "A senha inicial deve ter pelo menos 8 caracteres." }, req.method);
        return true;
      }
      if (db.listUsers().some(existing => String(existing.email || "").toLowerCase() === email)) {
        sendJson(res, 409, { ok: false, error: "Ja existe usuario cadastrado com este e-mail." }, req.method);
        return true;
      }

      const createdUser = db.createUser({ name, email, password, role });
      db.audit(user.id, "admin.user_create", "user", createdUser?.id, { email, role });
      sendJson(res, createdUser ? 201 : 400, {
        ok: Boolean(createdUser),
        user: createdUser,
        users: db.listUsers(),
        error: createdUser ? undefined : "Nao foi possivel cadastrar o usuario."
      }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/admin/users/") && pathname.endsWith("/role") && req.method === "POST") {
      if (requireAdmin(res, req.method, user)) return true;
      const id = decodeURIComponent(pathname.replace("/api/admin/users/", "").replace(/\/role$/, ""));
      const body = await readJsonBody(req, 128 * 1024);
      if (id === user.id && body.role !== "admin") {
        sendJson(res, 400, { ok: false, error: "O administrador logado nao pode remover o proprio privilegio." }, req.method);
        return true;
      }
      const updatedUser = db.setUserRole(id, body.role, user.id);
      sendJson(res, updatedUser ? 200 : 404, {
        ok: Boolean(updatedUser),
        user: updatedUser,
        users: db.listUsers(),
        error: updatedUser ? undefined : "Usuario nao encontrado."
      }, req.method);
      return true;
    }

    if (pathname === "/api/admin/clients" && req.method === "GET") {
      if (requireAdmin(res, req.method, user)) return true;
      sendJson(res, 200, { ok: true, clients: db.listAdminClientOwnership() }, req.method);
      return true;
    }

    if (pathname === "/api/admin/clients/transfer" && req.method === "POST") {
      if (requireAdmin(res, req.method, user)) return true;
      const body = await readJsonBody(req, 128 * 1024);
      const clientId = plainText(body.clientId, 160);
      const fromUserId = plainText(body.fromUserId, 160);
      const toUserId = plainText(body.toUserId, 160);
      if (!clientId || !fromUserId || !toUserId) {
        sendJson(res, 400, { ok: false, error: "Informe cliente, corretor de origem e corretor de destino." }, req.method);
        return true;
      }
      const result = db.transferClient(clientId, fromUserId, toUserId, user.id);
      sendJson(res, result.ok ? 200 : 400, {
        ...result,
        clients: db.listAdminClientOwnership()
      }, req.method);
      return true;
    }

    if (pathname === "/api/admin/clients/import" && req.method === "POST") {
      if (requireAdmin(res, req.method, user)) return true;
      const body = await readJsonBody(req, 120 * 1024 * 1024);
      const targetUserId = plainText(body.targetUserId, 160);
      const targetUser = db.listUsers().find(candidate => candidate.id === targetUserId);
      const files = Array.isArray(body.files) ? body.files : [];
      if (!targetUser) {
        sendJson(res, 400, { ok: false, error: "Selecione um corretor destino valido." }, req.method);
        return true;
      }
      if (!files.length) {
        sendJson(res, 400, { ok: false, error: "Selecione ao menos um arquivo PDF, DOCX ou CSV." }, req.method);
        return true;
      }
      const imported = [];
      const errors = [];
      for (const file of files.slice(0, 20)) {
        const fileName = plainText(file.fileName || file.name || "arquivo", 240);
        try {
          const clients = await extractClientImportFile(file);
          for (const client of clients) {
            try {
              const saved = db.upsertClient(client, targetUser.id);
              imported.push({ name: saved.name, birthDate: saved.birthDate || "", fileName });
            } catch (error) {
              errors.push({ fileName, name: client.name || "", error: error.message });
            }
          }
        } catch (error) {
          errors.push({ fileName, error: error.message });
        }
      }
      db.audit(user.id, "admin.clients_import", "client", targetUser.id, {
        targetEmail: targetUser.email,
        files: files.length,
        imported: imported.length,
        errors: errors.length
      });
      sendJson(res, 200, {
        ok: true,
        imported,
        errors,
        clients: db.listAdminClientOwnership()
      }, req.method);
      return true;
    }

    if (pathname === "/api/clients" && req.method === "GET") {
      sendJson(res, 200, { ok: true, clients: db.listClients(user.id) }, req.method);
      return true;
    }

    if (pathname === "/api/clients" && req.method === "POST") {
      const body = await readJsonBody(req, 5 * 1024 * 1024);
      const clients = Array.isArray(body.clients) ? body.clients : [body.client || body];
      let saved = [];
      try {
        saved = clients.filter(Boolean).map(client => db.upsertClient(client, user.id));
      } catch (error) {
        if (["DUPLICATE_CLIENT_NAME_BIRTHDATE", "DUPLICATE_CLIENT_NAME_DOCUMENT"].includes(error.code)) {
          sendJson(res, 409, { ok: false, error: error.message }, req.method);
          return true;
        }
        throw error;
      }
      sendJson(res, 200, { ok: true, clients: saved, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/clients/") && req.method === "DELETE") {
      const id = decodeURIComponent(pathname.replace("/api/clients/", ""));
      const deleted = db.deleteClient(id, user.id);
      sendJson(res, deleted ? 200 : 404, { ok: deleted, deleted, id, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/agenda" && req.method === "GET") {
      const query = new URL(req.url, "http://localhost").searchParams;
      const filters = {
        start: plainText(query.get("start"), 80),
        end: plainText(query.get("end"), 80),
        status: plainText(query.get("status"), 40)
      };
      const events = db.listAgendaEvents(user.id, filters);
      sendJson(res, 200, { ok: true, events, stats: db.agendaStats(user.id, filters) }, req.method);
      return true;
    }

    if (pathname === "/api/agenda" && req.method === "POST") {
      const body = await readJsonBody(req, 2 * 1024 * 1024);
      const userClients = db.listClients(user.id);
      const payloads = Array.isArray(body.events) ? body.events : [body.event || body];
      const saved = [];
      for (const payload of payloads) {
        const clientId = plainText(payload.clientId, 120);
        if (!clientId || !userClients.some(client => String(client.id) === clientId)) {
          sendJson(res, 400, { ok: false, error: "Selecione um cliente valido da carteira para o agendamento." }, req.method);
          return true;
        }
        const event = normalizeAgendaPayload(payload, userClients);
        if (!event.scheduledAt) {
          sendJson(res, 400, { ok: false, error: "Informe data e hora do agendamento." }, req.method);
          return true;
        }
        saved.push(db.upsertAgendaEvent(event, user.id));
      }
      sendJson(res, 200, { ok: true, events: saved, stats: db.agendaStats(user.id) }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/agenda/") && pathname.endsWith("/cancel") && req.method === "POST") {
      const id = decodeURIComponent(pathname.replace("/api/agenda/", "").replace(/\/cancel$/, ""));
      const body = await readJsonBody(req);
      const event = db.cancelAgendaEvent(id, user.id, plainText(body.reason, 500));
      sendJson(res, event ? 200 : 404, { ok: Boolean(event), event }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/agenda/") && pathname.endsWith("/result") && req.method === "POST") {
      const id = decodeURIComponent(pathname.replace("/api/agenda/", "").replace(/\/result$/, ""));
      const current = db.getAgendaEvent(id, user.id);
      if (!current) {
        sendJson(res, 404, { ok: false, error: "Agendamento nao encontrado." }, req.method);
        return true;
      }
      const body = await readJsonBody(req);
      const event = normalizeAgendaPayload({
        ...current,
        ...body,
        id,
        status: body.status || "realizado",
        completedAt: body.completedAt || new Date().toISOString()
      }, db.listClients(user.id));
      const saved = db.upsertAgendaEvent(event, user.id);
      sendJson(res, 200, { ok: true, event: saved, stats: db.agendaStats(user.id) }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/agenda/") && req.method === "DELETE") {
      const id = decodeURIComponent(pathname.replace("/api/agenda/", ""));
      const deleted = db.deleteAgendaEvent(id, user.id);
      sendJson(res, deleted ? 200 : 404, { ok: deleted, deleted, id, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/closed-policies" && req.method === "GET") {
      sendJson(res, 200, { ok: true, policies: db.listClosedPolicies(user.id) }, req.method);
      return true;
    }

    if (pathname === "/api/closed-policies" && req.method === "POST") {
      const body = await readJsonBody(req, 2 * 1024 * 1024);
      const userClients = db.listClients(user.id);
      const payload = normalizeClosedPolicyPayload(body.policy || body, userClients);
      if (!payload.clientId || !userClients.some(client => String(client.id) === payload.clientId)) {
        sendJson(res, 400, { ok: false, error: "Selecione um cliente valido da carteira para registrar a apolice." }, req.method);
        return true;
      }
      if (!payload.insurer || !payload.product) {
        sendJson(res, 400, { ok: false, error: "Informe produto e seguradora." }, req.method);
        return true;
      }
      const saved = db.upsertClosedPolicy(payload, user.id);
      sendJson(res, 200, { ok: true, policy: saved, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/closed-policies/") && req.method === "DELETE") {
      const id = decodeURIComponent(pathname.replace("/api/closed-policies/", ""));
      const deleted = db.deleteClosedPolicy(id, user.id);
      sendJson(res, deleted ? 200 : 404, { ok: deleted, deleted, id, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/claims" && req.method === "GET") {
      sendJson(res, 200, { ok: true, claims: db.listClaims(user.id) }, req.method);
      return true;
    }

    if (pathname === "/api/claims" && req.method === "POST") {
      const body = await readJsonBody(req, 2 * 1024 * 1024);
      const userClients = db.listClients(user.id);
      const userPolicies = db.listClosedPolicies(user.id);
      const payload = normalizeClaimPayload(body.claim || body, userClients, userPolicies);
      if (!payload.clientId || !userClients.some(client => String(client.id) === payload.clientId)) {
        sendJson(res, 400, { ok: false, error: "Selecione um cliente valido da carteira para registrar o sinistro." }, req.method);
        return true;
      }
      if (!payload.occurrenceDate || !payload.description) {
        sendJson(res, 400, { ok: false, error: "Informe a data da ocorrencia e a descricao do sinistro." }, req.method);
        return true;
      }
      const saved = db.upsertClaim(payload, user.id);
      sendJson(res, 200, { ok: true, claim: saved, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/claims/") && req.method === "DELETE") {
      const id = decodeURIComponent(pathname.replace("/api/claims/", ""));
      const deleted = db.deleteClaim(id, user.id);
      sendJson(res, deleted ? 200 : 404, { ok: deleted, deleted, id, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/migrate/local-data" && req.method === "POST") {
      const body = await readJsonBody(req, 120 * 1024 * 1024);
      const clients = Array.isArray(body.clients) ? body.clients : [];
      const savedClients = clients.map(client => db.upsertClient(client, user.id));
      if (body.brokerProfile) db.setSetting("brokerProfile", body.brokerProfile, user.id);
      db.audit(user.id, "migration.local_data", "migration", "localStorage", { clients: savedClients.length });
      sendJson(res, 200, { ok: true, imported: { clients: savedClients.length, brokerProfile: Boolean(body.brokerProfile) }, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/broker-profile" && req.method === "GET") {
      sendJson(res, 200, { ok: true, profile: db.getSetting("brokerProfile", {}, user.id) }, req.method);
      return true;
    }

    if (pathname === "/api/broker-profile" && req.method === "POST") {
      const body = await readJsonBody(req, 2 * 1024 * 1024);
      const profile = {
        name: plainText(body.profile?.name, 120),
        susep: plainText(body.profile?.susep, 60),
        phone: plainText(body.profile?.phone, 60),
        email: plainText(body.profile?.email, 120),
        address: plainText(body.profile?.address, 220),
        logoUrl: plainText(body.profile?.logoUrl, 500000),
        signature: plainText(body.profile?.signature, 500),
        referenceInsurerId: plainText(body.profile?.referenceInsurerId, 120),
        referenceInsurerName: plainText(body.profile?.referenceInsurerName, 180)
      };
      db.setSetting("brokerProfile", profile, user.id);
      sendJson(res, 200, { ok: true, profile }, req.method);
      return true;
    }

    if (pathname === "/api/broker-profile" && req.method === "DELETE") {
      db.deleteSetting("brokerProfile", user.id);
      sendJson(res, 200, { ok: true, profile: {} }, req.method);
      return true;
    }

    if (pathname === "/api/analyses" && req.method === "GET") {
      sendJson(res, 200, { ok: true, analyses: db.listAnalyses(user.id) }, req.method);
      return true;
    }

    if (pathname === "/api/reports" && req.method === "GET") {
      sendJson(res, 200, { ok: true, reports: db.listReports(user.id) }, req.method);
      return true;
    }

    if (pathname === "/api/reports" && req.method === "POST") {
      const body = await readJsonBody(req, 5 * 1024 * 1024);
      const saved = db.saveReport(body, user?.id || null);
      sendJson(res, 200, { ok: true, report: saved }, req.method);
      return true;
    }

    if (pathname === "/api/insurers" && req.method === "GET") {
      sendJson(res, 200, { ok: true, insurers: db.listInsurers({ includeContent: false }) }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/insurers/") && pathname.includes("/documents/") && req.method === "GET") {
      const [, insurerPath] = pathname.split("/api/insurers/");
      const [insurerIdPart, documentIdPart] = insurerPath.split("/documents/");
      const insurer = db.getInsurer(decodeURIComponent(insurerIdPart));
      const documentId = decodeURIComponent(documentIdPart || "");
      const document = insurer?.conditionDocuments?.find(item => String(item.id) === documentId);
      sendBase64File(res, req.method, document);
      return true;
    }

    if (pathname.startsWith("/api/insurers/") && pathname.includes("/documents/") && req.method === "DELETE") {
      if (requireAdmin(res, req.method, user)) return true;
      const [, insurerPath] = pathname.split("/api/insurers/");
      const [insurerIdPart, documentIdPart] = insurerPath.split("/documents/");
      const insurerId = decodeURIComponent(insurerIdPart || "");
      const documentId = decodeURIComponent(documentIdPart || "");
      const insurer = db.deleteInsurerConditionDocument(insurerId, documentId, user.id);
      sendJson(res, insurer ? 200 : 404, {
        ok: Boolean(insurer),
        insurer,
        stats: db.stats(),
        error: insurer ? undefined : "Documento nao encontrado."
      }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/insurers/") && pathname.endsWith("/price-table") && req.method === "GET") {
      const id = decodeURIComponent(pathname.replace("/api/insurers/", "").replace(/\/price-table$/, ""));
      const insurer = db.getInsurer(id);
      sendBase64File(res, req.method, insurer ? {
        fileName: insurer.priceTableFileName,
        mimeType: insurer.priceTableMimeType,
        contentBase64: insurer.priceTableBase64
      } : null);
      return true;
    }

    if (pathname === "/api/insurers" && req.method === "POST") {
      if (requireAdmin(res, req.method, user)) return true;
      const body = await readJsonBody(req, 420 * 1024 * 1024);
      const payload = normalizeInsurerPayload(body.insurer || body);
      if (!payload.name) {
        sendJson(res, 400, { ok: false, error: "Informe o nome da seguradora." }, req.method);
        return true;
      }
      const documentError = validateInsurerDocument(payload);
      if (documentError) {
        sendJson(res, 400, { ok: false, error: documentError }, req.method);
        return true;
      }
      try {
        const saved = db.upsertInsurer(payload, user.id);
        sendJson(res, 200, { ok: true, insurer: saved, stats: db.stats() }, req.method);
      } catch (error) {
        sendJson(res, 400, { ok: false, error: error.message || "Nao foi possivel salvar a seguradora." }, req.method);
      }
      return true;
    }

    if (pathname.startsWith("/api/insurers/") && req.method === "DELETE") {
      if (requireAdmin(res, req.method, user)) return true;
      const id = decodeURIComponent(pathname.replace("/api/insurers/", ""));
      const deleted = db.deleteInsurer(id, user.id);
      sendJson(res, deleted ? 200 : 404, { ok: deleted, deleted, id, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/attachments" && req.method === "GET") {
      const query = new URL(req.url, "http://localhost").searchParams;
      const filters = {
        claimId: plainText(query.get("claimId"), 120),
        clientId: plainText(query.get("clientId"), 120)
      };
      sendJson(res, 200, { ok: true, attachments: filters.claimId ? db.listClaimAttachments(user.id, filters) : db.listAttachments(user.id) }, req.method);
      return true;
    }

    if (pathname === "/api/attachments" && req.method === "POST") {
      const body = await readJsonBody(req, 8 * 1024 * 1024);
      const claimId = plainText(body.claimId, 120);
      if (claimId && !db.getClaim(claimId, user.id)) {
        sendJson(res, 404, { ok: false, error: "Sinistro nao encontrado para anexar documento." }, req.method);
        return true;
      }
      const size = Number(body.size) || 0;
      const allowedTypes = new Set([
        "application/pdf",
        "image/png",
        "image/jpeg",
        "image/webp",
        "text/plain",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ]);
      if (size > 4 * 1024 * 1024) {
        sendJson(res, 400, { ok: false, error: "Anexo muito grande. Use arquivos de ate 4 MB." }, req.method);
        return true;
      }
      if (body.mimeType && !allowedTypes.has(String(body.mimeType))) {
        sendJson(res, 400, { ok: false, error: "Tipo de arquivo nao permitido para anexo de sinistro." }, req.method);
        return true;
      }
      const saved = claimId ? db.saveClaimAttachment(body, user.id) : db.saveAttachment(body, user?.id || null);
      sendJson(res, 200, { ok: true, attachment: saved }, req.method);
      return true;
    }

    if (pathname.startsWith("/api/attachments/") && req.method === "DELETE") {
      const id = decodeURIComponent(pathname.replace("/api/attachments/", ""));
      const deleted = db.deleteAttachment(id, user.id);
      sendJson(res, deleted ? 200 : 404, { ok: deleted, deleted, id, stats: db.stats() }, req.method);
      return true;
    }

    if (pathname === "/api/audit-logs" && req.method === "GET") {
      if (requireAdmin(res, req.method, user)) return true;
      sendJson(res, 200, { ok: true, auditLogs: db.listAuditLogs() }, req.method);
      return true;
    }

    if (pathname === "/api/ai-config" && req.method === "GET") {
      sendJson(res, 200, publicAiConfig(getAiConfig(db, user.id)), req.method);
      return true;
    }

    if (pathname === "/api/ai-config" && req.method === "POST") {
      const body = await readJsonBody(req);
      const config = {
        provider: plainText(body.provider, 40) || "openai",
        model: plainText(body.model, 80) || "gpt-4.1-mini",
        endpoint: normalizeEndpoint(body.endpoint),
        apiKey: plainText(body.apiKey, 500)
      };
      if (config.endpoint && !isSafeEndpoint(config.endpoint)) {
        sendJson(res, 400, { ok: false, error: "Endpoint deve ser HTTPS público." }, req.method);
        return true;
      }
      db.setSetting("aiConfig", config, user.id);
      sendJson(res, 200, { ok: true, config: publicAiConfig(config) }, req.method);
      return true;
    }

    if (pathname === "/api/ai-config" && req.method === "DELETE") {
      const current = getAiConfig(db, user.id);
      db.setSetting("aiConfig", { ...current, apiKey: "" }, user.id);
      sendJson(res, 200, { ok: true, config: publicAiConfig({ ...current, apiKey: "" }) }, req.method);
      return true;
    }

    if (pathname === "/api/ai-test" && req.method === "POST") {
      const config = getAiConfig(db, user.id);
      const missing = [];
      if (!config.apiKey) missing.push("chave");
      if (!config.model) missing.push("modelo");
      if (!isSafeEndpoint(config.endpoint)) missing.push("endpoint HTTPS público");
      sendJson(res, missing.length ? 400 : 200, {
        ok: !missing.length,
        message: missing.length ? `Informe ${missing.join(", ")}.` : "Configuração backend válida."
      }, req.method);
      return true;
    }

    if (pathname === "/api/analyze-policy" && req.method === "POST") {
      const payload = await readJsonBody(req, 2 * 1024 * 1024);
      let analysis;
      try {
        analysis = await callAiProvider(getAiConfig(db, user.id), payload);
      } catch (error) {
        analysis = {
          ...deterministicPolicyAnalysis(payload),
          providerError: plainText(error.message, 300)
        };
      }
      db.saveAnalysis({
        clientId: payload.metadata?.clientId || null,
        fileName: payload.fileName || null,
        summary: analysis.summary || null,
        result: analysis
      }, user?.id || null);
      sendJson(res, 200, { ok: true, analysis }, req.method);
      return true;
    }
  } catch (error) {
    sendJson(res, 500, { ok: false, error: error.message || "Erro interno" }, req.method);
    return true;
  }

  return false;
}

http.createServer(async (req, res) => {
  if (!["GET", "HEAD", "POST", "DELETE"].includes(req.method)) {
    send(res, 405, "Method not allowed", { Allow: "GET, HEAD, POST, DELETE" }, req.method);
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch (error) {
    send(res, 400, "Bad request", {}, req.method);
    return;
  }

  if (pathname.startsWith("/api/")) {
    const handled = await handleApi(req, res, pathname);
    if (!handled) sendJson(res, 404, { ok: false, error: "API route not found" }, req.method);
    return;
  }

  if (!["GET", "HEAD"].includes(req.method)) {
    send(res, 405, "Method not allowed", { Allow: "GET, HEAD" }, req.method);
    return;
  }

  const requestedPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const filePath = path.resolve(root, requestedPath);
  const relativePath = path.relative(root, filePath);
  const extension = path.extname(filePath).toLowerCase();

  if (!isPathInside(root, filePath) || hasBlockedSegment(relativePath)) {
    send(res, 403, "Forbidden", {}, req.method);
    return;
  }

  if (!allowedExtensions.has(extension)) {
    send(res, 404, "Not found", {}, req.method);
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      send(res, 404, "Not found", {}, req.method);
      return;
    }

    fs.readFile(filePath, (readError, data) => {
      if (readError) {
        send(res, 404, "Not found", {}, req.method);
        return;
      }

      send(res, 200, data, { "Content-Type": types[extension] }, req.method);
    });
  });
}).listen(port, "127.0.0.1", () => {
  console.log(`SeguroWeb backend running at http://127.0.0.1:${port}`);
});
