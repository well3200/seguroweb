const policies = [
  {
    client: "Indústria Aurora Ltda.",
    product: "Empresarial",
    insurer: "Porto Seguro",
    validUntil: "18/09/2026",
    premium: 184000,
    coverage: 4200000,
    deductible: 65000,
    score: 87,
    risk: "alto",
    status: "Revisar cláusulas",
    issues: ["Cláusula de alagamento limitada", "Franquia 18% acima do benchmark", "Ausência de cobertura para lucros cessantes"],
    recommendations: ["Renegociar franquia técnica", "Adicionar lucros cessantes", "Solicitar vistoria atualizada"]
  },
  {
    client: "Condomínio Mirante Sul",
    product: "Condomínio",
    insurer: "Tokio Marine",
    validUntil: "04/12/2026",
    premium: 72800,
    coverage: 1800000,
    deductible: 22000,
    score: 74,
    risk: "medio",
    status: "Cotação alternativa",
    issues: ["Cobertura de danos elétricos subdimensionada", "Histórico de dois sinistros em 24 meses"],
    recommendations: ["Comparar três seguradoras", "Elevar cobertura de equipamentos", "Aplicar desconto por manutenção preventiva"]
  },
  {
    client: "Clínica Bento Saúde",
    product: "Responsabilidade Civil",
    insurer: "Mapfre",
    validUntil: "27/08/2026",
    premium: 46500,
    coverage: 950000,
    deductible: 12000,
    score: 91,
    risk: "baixo",
    status: "Aprovada",
    issues: ["Sem inconsistências críticas"],
    recommendations: ["Manter vigência", "Revisar limite em seis meses"]
  },
  {
    client: "Frota Vale Express",
    product: "Auto Frota",
    insurer: "Sompo",
    validUntil: "15/10/2026",
    premium: 238000,
    coverage: 3100000,
    deductible: 89000,
    score: 66,
    risk: "alto",
    status: "Risco elevado",
    issues: ["Sinistralidade acima do previsto", "Veículos sem telemetria ativa", "Cláusula de carga sensível ausente"],
    recommendations: ["Instalar telemetria", "Criar franquia por categoria", "Incluir cobertura para carga"]
  },
  {
    client: "Residencial Helena Costa",
    product: "Residencial",
    insurer: "Liberty",
    validUntil: "02/11/2026",
    premium: 8200,
    coverage: 620000,
    deductible: 3500,
    score: 82,
    risk: "medio",
    status: "Monitorar renovação",
    issues: ["Cobertura de roubo abaixo do perfil patrimonial"],
    recommendations: ["Atualizar inventário", "Reavaliar bens de alto valor"]
  }
];

const recoveredClients = [
  {
    id: "CRM-0003",
    name: "Severino Paiva",
    document: "",
    age: "",
    birthDate: "",
    phone: "",
    email: "",
    spouseName: "",
    spouseAge: "",
    spouseBirthDate: "",
    dependents: "",
    children: [],
    profile: "Cliente recuperado",
    monthlyPremium: 0,
    coverage: 0,
    reserve: 0,
    monthlyIncome: 0,
    monthlyNeed: 0,
    protectionYears: 10,
    debts: 0,
    educationFund: 0,
    status: "Dados a validar",
    notes: "Registro recriado após migração para backend seguro. Completar dados cadastrais e histórico do cliente."
  },
  {
    id: "CRM-0004",
    name: "Pedro",
    document: "",
    age: "",
    birthDate: "",
    phone: "",
    email: "",
    spouseName: "",
    spouseAge: "",
    spouseBirthDate: "",
    dependents: "",
    children: [],
    profile: "Cliente recuperado",
    monthlyPremium: 0,
    coverage: 0,
    reserve: 0,
    monthlyIncome: 0,
    monthlyNeed: 0,
    protectionYears: 10,
    debts: 0,
    educationFund: 0,
    status: "Dados a validar",
    notes: "Registro recriado após migração para backend seguro. Completar sobrenome, contato e dados de seguro."
  }
];

const reports = [
  ["Relatório executivo", "Resumo de exposição, economia potencial, riscos críticos e apólices em renovação.", "executivo-real"],
  ["Auditoria de cláusulas", "Mapa de exclusões, franquias, limites, vigências e lacunas por seguradora.", "auditoria-real"],
  ["Benchmark de prêmio", "Comparativo de prêmio, cobertura e franquia contra padrões da carteira.", "benchmark-real"],
  ["Sinistralidade", "Tendências, recorrências, severidade e alertas antifraude por cliente.", "sinistralidade-real"],
  ["Renovação assistida", "Sugestões de negociação e priorização comercial para os próximos 90 dias.", "renovacao-real"],
  ["Conformidade LGPD", "Checklist de dados sensíveis, retenção, consentimento e trilhas de auditoria.", "lgpd-real"],
  ["Clientes CRM", "Carteira de clientes do corretor, qualidade cadastral, perfil, capital recomendado e oportunidades.", "clientes"],
  ["Apólices fechadas", "Apólices reais registradas pelo corretor, prêmio, cobertura, vigência e pontos de melhoria.", "apolices-fechadas"],
  ["Agenda por período", "Compromissos, contatos realizados, pendências, vendas e follow-ups da agenda comercial.", "agenda-periodo"],
  ["Propostas geradas", "Resumo das propostas montadas a partir do CRM, capital recomendado, prêmio estimado e próximos passos.", "propostas"]
];

const clientOptionalFields = [
  "maritalStatus",
  "marriageRegime",
  "educationNotes",
  "familyResponsibility",
  "occupation",
  "companyRole",
  "existingInsurance",
  "assetsSummary",
  "smoker",
  "sportsHobbies",
  "healthNotes",
  "familyHealthHistory",
  "planningGoals",
  "beneficiaries",
  "referrals"
];

const clientCoverageComponentFields = [
  ["disabilityCoverage", "Invalidez", "Aposentadoria precoce"],
  ["criticalIllnessCoverage", "Doenças graves", "Liquidez e blindagem patrimonial"],
  ["boneFractureCoverage", "Fratura óssea", "Imprevistos médicos"],
  ["funeralCoverage", "Auxílio funeral", "Amparo imediato"],
  ["surgeryCoverage", "Cobertura cirurgia", "Liquidez hospitalar"],
  ["hospitalDailyCoverage", "Diária internação", "Reposição em internação"],
  ["disabilityDailyCoverage", "Diária incapacidade", "Renda temporária"]
];

const clientDeathCoverageFields = [
  ["lifetimeDeathCoverage", "Morte vitalício", "Legado e sucessão"],
  ["decreasingDeathCoverage", "Morte decrescente", "Dívidas e obrigações decrescentes"],
  ["termDeathCoverage", "Morte não vitalício", "Proteção temporária da família"]
];

const initialClients = [
  {
    id: "CRM-0001",
    name: "Jonas Ribeiro",
    document: "318.631.738-03",
    age: 44,
    birthDate: "",
    phone: "",
    email: "",
    spouseName: "",
    spouseAge: "",
    spouseBirthDate: "",
    dependents: "",
    children: [],
    profile: "Vida e sucessao patrimonial",
    monthlyPremium: 145.85,
    coverage: 800000,
    reserve: 650000,
    monthlyIncome: 40000,
    monthlyNeed: 35000,
    protectionYears: 18,
    debts: 0,
    educationFund: 0,
    status: "Potencial cliente em proposta",
    notes: "Consultor responsavel: FELIPE NUNES ALMENDRO. Renda mensal R$ 40.000,00; necessidade mensal R$ 35.000,00. Usar proposta PDF como fonte de validacao."
  },
  {
    id: "CRM-0002",
    name: "Marcel",
    document: "",
    age: "",
    birthDate: "",
    phone: "",
    email: "",
    spouseName: "",
    spouseAge: "",
    spouseBirthDate: "",
    dependents: "",
    children: [],
    profile: "Protecao familiar",
    monthlyPremium: 262.73,
    coverage: 1250000,
    reserve: 0,
    monthlyIncome: 0,
    monthlyNeed: 0,
    protectionYears: 10,
    debts: 0,
    educationFund: 0,
    status: "Lead em projecao",
    notes: "Apolice atual com doencas graves cancer, doencas graves premium, invalidez, cirurgias e morte."
  }
];

const formatCurrency = value => new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0
}).format(value);

const formatCurrencyDetailed = value => new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}).format(value);

function formatNumberBR(value, options = {}) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: options.minimumFractionDigits ?? 0,
    maximumFractionDigits: options.maximumFractionDigits ?? 2
  }).format(Number(value) || 0);
}

function formatFileSize(bytes) {
  const size = Number(bytes) || 0;
  if (!size) return "Tamanho não informado";
  if (size >= 1024 * 1024) return `${formatNumberBR(size / (1024 * 1024), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
  return `${formatNumberBR(size / 1024, { minimumFractionDigits: 0, maximumFractionDigits: 0 })} KB`;
}

const MAX_TEXT_FILE_SIZE = 1024 * 1024;

function plainText(value, maxLength = 240) {
  return String(value ?? "").replace(/[<>"'`]/g, "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));
}

function safeText(value, maxLength = 240) {
  return escapeHtml(plainText(value, maxLength));
}

function safeNumber(value, fallback = 0, min = 0, max = Number.MAX_SAFE_INTEGER) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

function fileSafeTitle(value) {
  const normalized = plainText(value, 140)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "");
  return normalized || "relatorio-seguroweb";
}

function titleCasePt(value) {
  const smallWords = new Set(["a", "as", "de", "da", "das", "do", "dos", "e", "em", "no", "na", "nos", "nas", "para", "por"]);
  return plainText(value, 140).split(/\s+/).filter(Boolean).map((word, index) => {
    if (word.length > 1 && word === word.toUpperCase()) return word;
    const lower = word.toLocaleLowerCase("pt-BR");
    if (index > 0 && smallWords.has(lower)) return lower;
    return `${lower.charAt(0).toLocaleUpperCase("pt-BR")}${lower.slice(1)}`;
  }).join(" ");
}

function searchText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function matchesGlobalSearch(...values) {
  const query = searchText(state.search).trim();
  if (!query) return true;
  return searchText(values.join(" ")).includes(query);
}

function clientSearchValues(client) {
  return [
    client.id,
    client.name,
    client.document,
    client.gender,
    client.email,
    client.phone,
    client.profile,
    client.status,
    client.notes,
    client.spouseName,
    client.spouseAge,
    client.spouseBirthDate,
    formatChildren(client.children, client.dependents),
    client.monthlyPremium,
    client.coverage,
    client.reserve,
    client.monthlyIncome,
    client.monthlyNeed,
    client.debts,
    client.educationFund,
    client.spouseMonthlyIncome,
    client.extraMonthlyIncome,
    client.deathPensionIncome,
    client.weightKg,
    client.heightCm,
    ...clientDeathCoverageFields.map(([field]) => client[field]),
    ...clientCoverageComponentFields.map(([field]) => client[field]),
    ...clientOptionalFields.map(field => client[field])
  ];
}

function clientMatchesQuery(client, query = state.search) {
  const normalizedQuery = searchText(query).trim();
  if (!normalizedQuery) return true;
  return searchText(clientSearchValues(client).join(" ")).includes(normalizedQuery);
}

function findClientFromSearch() {
  const query = searchText(state.search).trim();
  if (query.length < 3) return null;
  const matches = state.clients.filter(client => clientMatchesQuery(client, query));
  if (!matches.length) return null;
  const exactMatch = matches.find(client => [client.id, client.name, client.document, client.email, client.phone]
    .some(value => searchText(value).trim() === query));
  return exactMatch || matches.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))[0];
}

function safeIndex(value, length, fallback = 0) {
  return Math.round(safeNumber(value, fallback, 0, Math.max(0, length - 1)));
}

function normalizeRiskValue(value) {
  return ["alto", "medio", "baixo"].includes(value) ? value : "medio";
}

function normalizeEndpoint(value) {
  try {
    const url = new URL(String(value || "").trim());
    if (url.protocol === "https:" || ["localhost", "127.0.0.1"].includes(url.hostname)) {
      return url.href.replace(/\/$/, "");
    }
  } catch (error) {
    return "https://api.openai.com/v1";
  }
  return "https://api.openai.com/v1";
}

function sanitizePolicy(policy) {
  const coverage = safeNumber(policy.coverage, 0, 0, 10000000000);
  const deductible = safeNumber(policy.deductible, 0, 0, 1000000000);

  return {
    client: plainText(policy.client, 120) || "Cliente sem nome",
    product: plainText(policy.product, 80) || "Empresarial",
    insurer: plainText(policy.insurer, 120) || "Seguradora nao informada",
    validUntil: plainText(policy.validUntil, 40) || "A definir",
    premium: safeNumber(policy.premium, 0, 0, 1000000000),
    coverage,
    deductible: Math.min(deductible, coverage || deductible),
    score: Math.round(safeNumber(policy.score, 60, 0, 100)),
    risk: normalizeRiskValue(policy.risk),
    status: plainText(policy.status, 100) || "Analise pendente",
    issues: (Array.isArray(policy.issues) ? policy.issues : []).slice(0, 8).map(item => plainText(item, 220)),
    recommendations: (Array.isArray(policy.recommendations) ? policy.recommendations : []).slice(0, 8).map(item => plainText(item, 220))
  };
}

function fixEncodingArtifacts(text) {
  if (!/[ÃÂâ]/.test(text || "")) return text;
  const replacements = {
    "Ã¡": "á",
    "Ã ": "à",
    "Ã¢": "â",
    "Ã£": "ã",
    "Ã©": "é",
    "Ãª": "ê",
    "Ã­": "í",
    "Ã³": "ó",
    "Ã´": "ô",
    "Ãµ": "õ",
    "Ãº": "ú",
    "Ã§": "ç",
    "Ã€": "À",
    "Ã�": "Á",
    "Ã‚": "Â",
    "Ãƒ": "Ã",
    "Ã‰": "É",
    "ÃŠ": "Ê",
    "Ã“": "Ó",
    "Ã”": "Ô",
    "Ã•": "Õ",
    "Ãš": "Ú",
    "Ã‡": "Ç",
    "Â·": "·",
    "Âº": "º",
    "Âª": "ª",
    "â€¢": "•",
    "â€“": "-",
    "â€”": "-",
    "â€œ": "\"",
    "â€�": "\"",
    "â€˜": "'",
    "â€™": "'"
  };
  return Object.entries(replacements).reduce((value, [from, to]) => value.split(from).join(to), text);
}

function sanitizeRenderedContent(rootElement) {
  if (!rootElement) return;
  rootElement.querySelectorAll("script, object, embed, iframe:not(.print-frame)").forEach(element => element.remove());
  rootElement.querySelectorAll("*").forEach(element => {
    Array.from(element.attributes).forEach(attribute => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();
      if (name.startsWith("on") || name === "srcdoc" || value.startsWith("javascript:")) {
        element.removeAttribute(attribute.name);
      }
    });
    ["title", "aria-label", "placeholder"].forEach(attributeName => {
      if (element.hasAttribute(attributeName)) {
        element.setAttribute(attributeName, fixEncodingArtifacts(element.getAttribute(attributeName)));
      }
    });
  });
  const walker = document.createTreeWalker(rootElement, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    node.nodeValue = fixEncodingArtifacts(node.nodeValue);
    node = walker.nextNode();
  }
}

const riskLabel = {
  alto: "Risco alto",
  medio: "Risco médio",
  baixo: "Risco baixo"
};

const pageTitles = {
  "visao-geral": "Visão geral operacional",
  clientes: "CRM e carteira de clientes",
  agenda: "Agenda comercial",
  analise: "Análise inteligente de apólices",
  apolices: "Gestão de apólices",
  seguradoras: "Base de seguradoras",
  sinistros: "Monitoramento de sinistros",
  simulador: "Simulador de prêmio",
  relatorios: "Central de relatórios",
  administracao: "Administração do sistema",
  configuracoes: "Configurações da IA"
};

const sectionLabels = {
  "visao-geral": "Visão geral",
  clientes: "Clientes CRM",
  agenda: "Agenda",
  analise: "Análise IA",
  apolices: "Apólices",
  seguradoras: "Seguradoras",
  sinistros: "Sinistros",
  simulador: "Simulador",
  relatorios: "Relatórios",
  administracao: "Administração",
  configuracoes: "Configurações"
};

const state = {
  riskFilter: "todos",
  search: "",
  selectedPolicy: policies[0],
  selectedClient: null,
  selectedAgendaEvent: null,
  selectedClosedPolicy: null,
  selectedClaim: null,
  clients: [],
  agendaEvents: [],
  closedPolicies: [],
  insurers: [],
  adminUsers: [],
  adminClients: [],
  auditLogs: [],
  claims: [],
  claimAttachments: [],
  comparisonDocuments: [],
  agendaView: "day",
  agendaFocusDate: new Date().toISOString().slice(0, 10),
  agendaStatusFilter: "todos",
  reportFilters: {
    agendaStartDate: "",
    agendaEndDate: "",
    ranges: {}
  },
  proposalReferenceInsurerId: "",
  pricingCalibration: {
    incomeMinPercent: 5,
    incomeTargetPercent: 7.5,
    incomeMaxPercent: 10,
    applyIncomeFloor: true
  },
  currentSection: "visao-geral",
  aiConfig: loadAiConfig(),
  brokerProfile: {
    name: "",
    susep: "",
    phone: "",
    email: "",
    address: "",
    logoUrl: "",
    signature: "",
    referenceInsurerId: "",
    referenceInsurerName: ""
  },
  auth: {
    user: null,
    checked: false,
    pendingRegistrationEmail: "",
    renderToken: 0
  }
};

function emptyBrokerProfile() {
  return {
    name: "",
    susep: "",
    phone: "",
    email: "",
    address: "",
    logoUrl: "",
    signature: "",
    referenceInsurerId: "",
    referenceInsurerName: ""
  };
}

function resetSessionState() {
  state.clients = [];
  state.selectedClient = null;
  state.agendaEvents = [];
  state.closedPolicies = [];
  state.insurers = [];
  state.adminUsers = [];
  state.adminClients = [];
  state.auditLogs = [];
  state.claims = [];
  state.claimAttachments = [];
  state.comparisonDocuments = [];
  state.selectedAgendaEvent = null;
  state.selectedClosedPolicy = null;
  state.selectedClaim = null;
  state.agendaFocusDate = new Date().toISOString().slice(0, 10);
  state.brokerProfile = emptyBrokerProfile();
  state.pricingCalibration = defaultPricingCalibration();
  state.proposalReferenceInsurerId = "";
  state.search = "";
  const searchInput = document.querySelector("#global-search");
  if (searchInput) searchInput.value = "";
}

function clearTransientUiState() {
  document.querySelectorAll("iframe.print-frame").forEach(frame => frame.remove());
  const reportPreview = document.querySelector("#generated-report");
  if (reportPreview) {
    reportPreview.classList.add("hidden");
    reportPreview.innerHTML = "";
  }
  const toast = document.querySelector("#toast");
  if (toast) {
    toast.classList.remove("show");
    toast.textContent = "";
  }
  document.body.style.pointerEvents = "";
  document.body.style.filter = "";
  document.body.style.opacity = "";
}

function isAdminUser() {
  const user = state.auth.user || {};
  return String(user.role || "").toLowerCase() === "admin" || String(user.email || "").toLowerCase() === "admin@seguro.local";
}

function scopedStorageKey(key) {
  return state.auth.user?.id ? `seguroAnalyzer.${state.auth.user.id}.${key}` : `seguroAnalyzer.anonymous.${key}`;
}

function defaultPricingCalibration() {
  return {
    incomeMinPercent: 5,
    incomeTargetPercent: 7.5,
    incomeMaxPercent: 10,
    applyIncomeFloor: true
  };
}

function normalizePricingCalibration(config = {}) {
  const defaults = defaultPricingCalibration();
  const minPercent = safeNumber(config.incomeMinPercent, defaults.incomeMinPercent, 0, 30);
  let targetPercent = safeNumber(config.incomeTargetPercent, defaults.incomeTargetPercent, minPercent || 0, 30);
  const maxPercent = safeNumber(config.incomeMaxPercent, defaults.incomeMaxPercent, targetPercent || 0, 40);
  if (minPercent === 5 && targetPercent === 7 && maxPercent === 10) targetPercent = defaults.incomeTargetPercent;
  return {
    incomeMinPercent: minPercent,
    incomeTargetPercent: targetPercent,
    incomeMaxPercent: maxPercent,
    applyIncomeFloor: config.applyIncomeFloor !== false
  };
}

function loadPricingCalibration() {
  try {
    if (!state.auth.user) return defaultPricingCalibration();
    const stored = localStorage.getItem(scopedStorageKey("pricingCalibration"));
    return normalizePricingCalibration(stored ? JSON.parse(stored) : defaultPricingCalibration());
  } catch (error) {
    return defaultPricingCalibration();
  }
}

function savePricingCalibration(config) {
  state.pricingCalibration = normalizePricingCalibration(config);
  if (state.auth.user) {
    localStorage.setItem(scopedStorageKey("pricingCalibration"), JSON.stringify(state.pricingCalibration));
  }
  renderPricingCalibration();
  renderClients();
  renderSimulatorClientOptions();
  calculatePremium();
  return state.pricingCalibration;
}

function loadClients() {
  try {
    if (!state.auth.user) return [];
    const stored = localStorage.getItem(scopedStorageKey("clients"));
    if (stored) return JSON.parse(stored).map(sanitizeClient);
    return [];
  } catch (error) {
    return [];
  }
}

function restoreMissingRecoveryClients(clients) {
  const source = Array.isArray(clients) ? clients : [];
  const alreadyApplied = localStorage.getItem(scopedStorageKey("recoveryClientsAdded")) === "true";
  if (alreadyApplied) return source;

  const normalizedNames = new Set(source.map(client => plainText(client.name).toLowerCase()));
  const missing = recoveredClients.filter(client => !normalizedNames.has(client.name.toLowerCase()));
  if (!missing.length) {
    localStorage.setItem(scopedStorageKey("recoveryClientsAdded"), "true");
    return source;
  }

  const recovered = [...source, ...missing];
  localStorage.setItem(scopedStorageKey("clients"), JSON.stringify(recovered));
  localStorage.setItem(scopedStorageKey("recoveryClientsAdded"), "true");
  return recovered;
}

function saveClients() {
  if (state.auth.user) localStorage.setItem(scopedStorageKey("clients"), JSON.stringify(state.clients));
  renderMigrationSummary();
}

async function syncClientsFromBackend() {
  const syncUserId = state.auth.user?.id || null;
  try {
    const response = await apiRequest("/api/clients");
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    const backendClients = Array.isArray(response.clients) ? response.clients.map(sanitizeClient) : [];
    state.clients = backendClients;
    saveClients();
    state.selectedClient = state.clients[0] || null;

    renderClients();
    if (state.selectedClient) fillClientForm(state.selectedClient, { scroll: false });
    renderBirthdayReport();
    renderAgenda();
    renderComparisonOptions();
    renderClosedPolicyClientOptions();
    renderClosedPolicyAnalysis();
    renderSimulatorClientOptions();
    renderClaims();
    safeRenderClientProposal();
    renderMigrationSummary();
  } catch (error) {
    if (!isAdminUser()) {
      state.clients = [];
      state.selectedClient = null;
      renderClients();
      renderBirthdayReport();
      renderAgenda();
      renderComparisonOptions();
      renderClosedPolicyClientOptions();
      renderClosedPolicyAnalysis();
      renderSimulatorClientOptions();
      renderClaims();
      safeRenderClientProposal();
    }
    showToast("CRM indisponivel sem SQLite para proteger dados entre corretores.");
  }
}

async function persistClientToBackend(client) {
  try {
    await apiRequest("/api/clients", {
      method: "POST",
      body: JSON.stringify({ client })
    });
  } catch (error) {
    showToast("Cliente salvo localmente; sincronizaÃ§Ã£o SQLite pendente.");
  }
}

async function deleteClientFromBackend(clientId) {
  try {
    await apiRequest(`/api/clients/${encodeURIComponent(clientId)}`, { method: "DELETE" });
  } catch (error) {
    showToast("Cliente excluÃ­do localmente; exclusÃ£o SQLite pendente.");
  }
}

function normalizeClosedPolicy(policy = {}) {
  const clientId = plainText(policy.clientId, 80);
  const client = state.clients.find(item => item.id === clientId);
  const coverage = safeNumber(policy.coverage, 0, 0, 10000000000);
  const premium = safeNumber(policy.premium, 0, 0, 1000000000);
  const deductible = safeNumber(policy.deductible, 0, 0, 1000000000);
  const fallbackScore = Math.max(35, Math.min(95, Math.round((coverage ? 70 : 45) - (deductible && coverage ? (deductible / coverage) * 400 : 0))));
  const score = safeNumber(policy.score, fallbackScore, 0, 100);
  return {
    id: plainText(policy.id, 120) || `AP-${Date.now()}`,
    clientId,
    clientName: plainText(policy.clientName || client.name, 160) || "Cliente nao informado",
    product: plainText(policy.product, 120) || "Vida",
    insurer: plainText(policy.insurer, 160),
    policyNumber: plainText(policy.policyNumber, 120),
    validUntil: plainText(policy.validUntil, 80),
    premium,
    coverage,
    deductible,
    notes: plainText(policy.notes, 1500),
    status: plainText(policy.status, 80) || "vigente",
    createdAt: plainText(policy.createdAt, 80),
    updatedAt: plainText(policy.updatedAt, 80),
    score,
    risk: normalizeRiskValue(policy.risk || (score < 55 ? "alto" : score < 75 ? "medio" : "baixo"))
  };
}

function closedPolicyToComparablePolicy(policy) {
  const normalized = normalizeClosedPolicy(policy);
  return {
    client: normalized.clientName,
    product: normalized.product,
    insurer: normalized.insurer,
    premium: normalized.premium,
    coverage: normalized.coverage,
    deductible: normalized.deductible,
    validUntil: normalized.validUntil,
    score: normalized.score,
    risk: normalized.risk,
    status: normalized.status
  };
}

function findClosedPolicyClient(policy) {
  return state.clients.find(client => client.id === policy.clientId) || null;
}

async function syncClosedPoliciesFromBackend() {
  const syncUserId = state.auth.user?.id || null;
  try {
    const response = await apiRequest("/api/closed-policies");
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    state.closedPolicies = Array.isArray(response.policies) ? response.policies.map(normalizeClosedPolicy) : [];
    state.selectedClosedPolicy = state.closedPolicies.find(policy => policy.id === state.selectedClosedPolicy?.id) || state.closedPolicies[0] || null;
    renderOverview();
    renderPoliciesTable();
    renderClosedPolicyAnalysis();
    renderClaims();
  } catch (error) {
    state.closedPolicies = [];
    state.selectedClosedPolicy = null;
    renderOverview();
    renderPoliciesTable();
    renderClosedPolicyAnalysis();
    renderClaims();
    showToast("Apolices indisponiveis sem SQLite para proteger dados entre corretores.");
  }
}

async function saveClosedPolicyToBackend(policy) {
  const response = await apiRequest("/api/closed-policies", {
    method: "POST",
    body: JSON.stringify(policy)
  });
  return normalizeClosedPolicy(response.policy);
}

async function deleteClosedPolicyFromBackend(policyId) {
  await apiRequest(`/api/closed-policies/${encodeURIComponent(policyId)}`, { method: "DELETE" });
}

function normalizeInsurer(insurer = {}) {
  const legacyDocument = insurer.generalConditionsFileName
    ? [{
        id: "legacy-general-conditions",
        label: "Condições gerais",
        fileName: insurer.generalConditionsFileName,
        mimeType: insurer.generalConditionsMimeType,
        size: insurer.generalConditionsSize,
        contentBase64: insurer.generalConditionsBase64
      }]
    : [];
  const conditionDocuments = (Array.isArray(insurer.conditionDocuments) && insurer.conditionDocuments.length
    ? insurer.conditionDocuments
    : legacyDocument
  ).map((document, index) => ({
    id: plainText(document.id, 120) || `COND-${Date.now()}-${index}`,
    label: plainText(document.label || document.fileName || `Condição ${index + 1}`, 180),
    fileName: plainText(document.fileName, 240),
    mimeType: plainText(document.mimeType, 120) || "application/pdf",
    size: safeNumber(document.size, 0, 0, 25 * 1024 * 1024),
    contentBase64: plainText(document.contentBase64, 40 * 1024 * 1024)
  })).filter(document => document.fileName || document.contentBase64);
  return {
    id: plainText(insurer.id, 120) || `SEG-${Date.now()}`,
    name: plainText(insurer.name, 180),
    conditionDocuments,
    generalConditionsFileName: plainText(insurer.generalConditionsFileName, 240),
    generalConditionsMimeType: plainText(insurer.generalConditionsMimeType, 120),
    generalConditionsSize: safeNumber(insurer.generalConditionsSize, 0, 0, 25 * 1024 * 1024),
    generalConditionsBase64: plainText(insurer.generalConditionsBase64, 40 * 1024 * 1024),
    priceTableFileName: plainText(insurer.priceTableFileName, 240),
    priceTableMimeType: plainText(insurer.priceTableMimeType, 120),
    priceTableSize: safeNumber(insurer.priceTableSize, 0, 0, 25 * 1024 * 1024),
    priceTableBase64: plainText(insurer.priceTableBase64, 40 * 1024 * 1024),
    notes: plainText(insurer.notes, 1500),
    createdAt: plainText(insurer.createdAt, 80),
    updatedAt: plainText(insurer.updatedAt, 80)
  };
}

async function syncInsurersFromBackend() {
  try {
    const response = await apiRequest("/api/insurers");
    state.insurers = Array.isArray(response.insurers) ? response.insurers.map(normalizeInsurer) : [];
    renderInsurers();
    renderInsurerOptions();
    renderReferenceInsurerOptions();
    safeRenderClientProposal();
  } catch (error) {
    state.insurers = [];
    renderInsurers();
    renderInsurerOptions();
    renderReferenceInsurerOptions();
    safeRenderClientProposal();
    showToast("Base de seguradoras indisponível no backend.");
  }
}

async function saveInsurerToBackend(insurer) {
  const response = await apiRequest("/api/insurers", {
    method: "POST",
    body: JSON.stringify({ insurer })
  });
  return normalizeInsurer(response.insurer);
}

async function deleteInsurerFromBackend(insurerId) {
  await apiRequest(`/api/insurers/${encodeURIComponent(insurerId)}`, { method: "DELETE" });
}

async function deleteInsurerDocumentFromBackend(insurerId, documentId) {
  const response = await apiRequest(`/api/insurers/${encodeURIComponent(insurerId)}/documents/${encodeURIComponent(documentId)}`, {
    method: "DELETE"
  });
  return response.insurer ? normalizeInsurer(response.insurer) : null;
}

async function syncAdminDataFromBackend() {
  if (!isAdminUser()) {
    state.adminUsers = [];
    state.adminClients = [];
    state.auditLogs = [];
    renderAdminPanel();
    return;
  }
  try {
    const [usersResponse, clientsResponse, logsResponse] = await Promise.all([
      apiRequest("/api/admin/users"),
      apiRequest("/api/admin/clients"),
      apiRequest("/api/audit-logs")
    ]);
    state.adminUsers = Array.isArray(usersResponse.users) ? usersResponse.users : [];
    state.adminClients = Array.isArray(clientsResponse.clients) ? clientsResponse.clients : [];
    state.auditLogs = Array.isArray(logsResponse.auditLogs) ? logsResponse.auditLogs : [];
    renderAdminPanel();
  } catch (error) {
    showToast(error.message);
  }
}

async function setUserRoleInBackend(userId, role) {
  const response = await apiRequest(`/api/admin/users/${encodeURIComponent(userId)}/role`, {
    method: "POST",
    body: JSON.stringify({ role })
  });
  state.adminUsers = Array.isArray(response.users) ? response.users : state.adminUsers;
  if (response.user?.id === state.auth.user?.id) state.auth.user = response.user;
  return response.user;
}

async function createAdminUserInBackend(data) {
  const response = await apiRequest("/api/admin/users", {
    method: "POST",
    body: JSON.stringify({
      name: plainText(data.name, 120),
      email: plainText(data.email, 160),
      password: String(data.password || ""),
      role: data.role === "admin" ? "admin" : "broker"
    })
  });
  state.adminUsers = Array.isArray(response.users) ? response.users : state.adminUsers;
  return response.user;
}

async function transferClientInBackend(data) {
  const response = await apiRequest("/api/admin/clients/transfer", {
    method: "POST",
    body: JSON.stringify({
      fromUserId: data.fromUserId,
      toUserId: data.toUserId,
      clientId: data.clientId
    })
  });
  state.adminClients = Array.isArray(response.clients) ? response.clients : state.adminClients;
  return response;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      resolve(dataUrl.includes(",") ? dataUrl.split(",").pop() : dataUrl);
    };
    reader.onerror = () => reject(new Error(`Nao foi possivel ler ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

async function readClientImportFiles(files) {
  const selected = Array.from(files || []);
  const maxSize = 25 * 1024 * 1024;
  const allowed = /\.(pdf|docx|csv)$/i;
  if (!selected.length) throw new Error("Selecione ao menos um arquivo.");
  if (selected.length > 20) throw new Error("Importe no maximo 20 arquivos por vez.");
  return Promise.all(selected.map(async file => {
    if (file.size > maxSize) throw new Error(`O arquivo "${file.name}" excede 25 MB.`);
    if (!allowed.test(file.name)) throw new Error(`O arquivo "${file.name}" deve ser PDF, DOCX ou CSV.`);
    return {
      fileName: file.name,
      mimeType: file.type || "application/octet-stream",
      size: file.size,
      contentBase64: await readFileAsBase64(file)
    };
  }));
}

async function importClientsInBackend(targetUserId, files) {
  const response = await apiRequest("/api/admin/clients/import", {
    method: "POST",
    body: JSON.stringify({ targetUserId, files })
  });
  state.adminClients = Array.isArray(response.clients) ? response.clients : state.adminClients;
  return response;
}

function readInsurerPdfFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    const maxInsurerPdfSize = 25 * 1024 * 1024;
    if (file.size > maxInsurerPdfSize) {
      reject(new Error(`O arquivo "${file.name}" excede 25 MB.`));
      return;
    }
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    if (!isPdf) {
      reject(new Error(`O arquivo "${file.name}" precisa ser PDF.`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      resolve({
        fileName: file.name,
        mimeType: file.type || "application/pdf",
        size: file.size,
        contentBase64: dataUrl.includes(",") ? dataUrl.split(",").pop() : dataUrl
      });
    };
    reader.onerror = () => reject(new Error(`Não foi possível ler o arquivo "${file.name}".`));
    reader.readAsDataURL(file);
  });
}

async function readInsurerPdfFiles(files = []) {
  const fileList = Array.from(files || []);
  const documents = [];
  for (const [index, file] of fileList.entries()) {
    const document = await readInsurerPdfFile(file);
    if (document) {
      documents.push({
        id: `COND-${Date.now()}-${index}`,
        label: file.name.replace(/\.pdf$/i, ""),
        fileName: document.fileName,
        mimeType: document.mimeType,
        size: document.size,
        contentBase64: document.contentBase64
      });
    }
  }
  return documents;
}

function normalizeClaim(claim = {}) {
  const clientId = plainText(claim.clientId, 120);
  const client = state.clients.find(item => item.id === clientId);
  const policyId = plainText(claim.policyId, 120);
  const policy = state.closedPolicies.find(item => item.id === policyId);
  return {
    id: plainText(claim.id, 120) || `SIN-${Date.now()}`,
    clientId,
    clientName: plainText(claim.clientName || client?.name, 160) || "Cliente nao informado",
    policyId: policy ? policy.id : "",
    occurrenceDate: plainText(claim.occurrenceDate, 80),
    noticeDate: plainText(claim.noticeDate, 80),
    claimType: plainText(claim.claimType, 80) || "outro",
    insurer: plainText(claim.insurer || policy?.insurer, 160),
    claimNumber: plainText(claim.claimNumber, 120),
    description: plainText(claim.description, 1800),
    estimatedLoss: safeNumber(claim.estimatedLoss, 0, 0, 1000000000),
    indemnifiedValue: safeNumber(claim.indemnifiedValue, 0, 0, 1000000000),
    status: plainText(claim.status, 80) || "aberto",
    nextAction: plainText(claim.nextAction, 500),
    nextActionDate: plainText(claim.nextActionDate, 80),
    contactPerson: plainText(claim.contactPerson, 160),
    notes: plainText(claim.notes, 1800),
    createdAt: plainText(claim.createdAt, 80),
    updatedAt: plainText(claim.updatedAt, 80)
  };
}

async function syncClaimsFromBackend() {
  const syncUserId = state.auth.user?.id || null;
  try {
    const response = await apiRequest("/api/claims");
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    state.claims = Array.isArray(response.claims) ? response.claims.map(normalizeClaim) : [];
    renderClaims();
  } catch (error) {
    state.claims = [];
    renderClaims();
    showToast("Sinistros indisponiveis sem SQLite para proteger dados entre corretores.");
  }
}

async function saveClaimToBackend(claim) {
  const response = await apiRequest("/api/claims", {
    method: "POST",
    body: JSON.stringify({ claim })
  });
  return normalizeClaim(response.claim);
}

async function deleteClaimFromBackend(claimId) {
  await apiRequest(`/api/claims/${encodeURIComponent(claimId)}`, { method: "DELETE" });
}

function normalizeClaimAttachment(attachment = {}) {
  return {
    id: plainText(attachment.id, 120),
    clientId: plainText(attachment.clientId, 120),
    claimId: plainText(attachment.claimId, 120),
    fileName: plainText(attachment.fileName, 240) || "arquivo",
    mimeType: plainText(attachment.mimeType, 120),
    size: safeNumber(attachment.size, 0, 0, 20 * 1024 * 1024),
    contentBase64: plainText(attachment.contentBase64, 8 * 1024 * 1024),
    storageNote: plainText(attachment.storageNote, 500),
    createdAt: plainText(attachment.createdAt, 80)
  };
}

async function syncClaimAttachmentsFromBackend(claimId = "") {
  const suffix = claimId ? `?claimId=${encodeURIComponent(claimId)}` : "";
  const response = await apiRequest(`/api/attachments${suffix}`);
  const attachments = Array.isArray(response.attachments) ? response.attachments.map(normalizeClaimAttachment) : [];
  if (claimId) {
    state.claimAttachments = [
      ...state.claimAttachments.filter(attachment => attachment.claimId !== claimId),
      ...attachments
    ];
  } else {
    state.claimAttachments = attachments.filter(attachment => attachment.claimId);
  }
  renderClaimAttachmentList();
  renderClaims();
}

function readClaimAttachmentFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    if (file.size > 4 * 1024 * 1024) {
      reject(new Error(`O arquivo "${file.name}" excede 4 MB.`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const contentBase64 = dataUrl.includes(",") ? dataUrl.split(",").pop() : dataUrl;
      resolve({
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        size: file.size,
        contentBase64
      });
    };
    reader.onerror = () => reject(new Error(`Nao foi possivel ler o arquivo "${file.name}".`));
    reader.readAsDataURL(file);
  });
}

async function saveClaimAttachmentToBackend(attachment) {
  const response = await apiRequest("/api/attachments", {
    method: "POST",
    body: JSON.stringify(attachment)
  });
  return normalizeClaimAttachment(response.attachment);
}

async function deleteClaimAttachmentFromBackend(attachmentId) {
  await apiRequest(`/api/attachments/${encodeURIComponent(attachmentId)}`, { method: "DELETE" });
}

function attachmentsForClaim(claimId) {
  return state.claimAttachments.filter(attachment => attachment.claimId === claimId);
}

function downloadClaimAttachment(attachment) {
  if (!attachment?.contentBase64) {
    showToast("Conteudo do anexo indisponivel.");
    return;
  }
  const binary = atob(attachment.contentBase64);
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  const blob = new Blob([bytes], { type: attachment.mimeType || "application/octet-stream" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = attachment.fileName || "anexo";
  document.body.appendChild(link);
  link.click();
  URL.revokeObjectURL(link.href);
  link.remove();
}

function loadAiConfig() {
  return {
    provider: "openai",
    model: "gpt-4.1-mini",
    endpoint: "https://api.openai.com/v1",
    apiKey: "",
    configured: false,
    maskedKey: "NÃ£o informada"
  };
}

async function apiRequest(path, options = {}) {
  const requestUserId = state.auth.user?.id || null;
  const response = await fetch(path, {
    cache: "no-store",
    credentials: "same-origin",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith("/api/auth/")) {
      const currentUserId = state.auth.user?.id || null;
      if (currentUserId && currentUserId === requestUserId) {
        state.auth.user = null;
        resetSessionState();
        renderAuthState("Sessao expirada. Entre novamente.");
      }
    }
    throw new Error(data.error || data.message || "Falha na comunicaÃ§Ã£o com o backend.");
  }
  return data;
}

function renderAuthUserSummary() {
  const userLabel = document.querySelector("#auth-user-label");
  const userName = document.querySelector("#auth-user-name");
  const userPhoto = document.querySelector("#auth-user-photo");
  const user = state.auth.user;
  const email = user?.email || "Usuario";
  const brokerName = state.brokerProfile.name || user?.name || "";
  const brokerInitial = (brokerName || email || "C").slice(0, 1).toUpperCase();
  const photoUrl = brokerImageUrl(state.brokerProfile.logoUrl);

  if (userLabel) userLabel.textContent = email;
  if (userName) {
    userName.textContent = brokerName || "Perfil do corretor pendente";
    userName.hidden = false;
  }
  if (userPhoto) {
    userPhoto.textContent = brokerInitial;
    userPhoto.style.backgroundImage = photoUrl ? `url("${photoUrl.replace(/"/g, "%22")}")` : "";
    userPhoto.classList.toggle("has-photo", Boolean(photoUrl));
  }
}

function renderAuthState(message = "") {
  const authenticated = Boolean(state.auth.user);
  clearTransientUiState();
  document.body.classList.toggle("auth-ready", authenticated);
  document.body.classList.toggle("auth-locked", !authenticated);
  document.body.classList.toggle("admin-user", authenticated && isAdminUser());

  const authGate = document.querySelector("#auth-gate");
  const userBox = document.querySelector("#auth-user-box");
  const userLabel = document.querySelector("#auth-user-label");
  const userName = document.querySelector("#auth-user-name");
  const authMessage = document.querySelector("#auth-message");
  const loginForm = document.querySelector("#login-form");

  if (authGate) {
    authGate.hidden = authenticated;
    authGate.setAttribute("aria-hidden", authenticated ? "true" : "false");
  }
  if (userBox) userBox.hidden = !authenticated;
  if (authenticated) renderAuthUserSummary();
  if (!authenticated) {
    if (userLabel) userLabel.textContent = "Usuario";
    if (userName) userName.textContent = "";
    const userPhoto = document.querySelector("#auth-user-photo");
    if (userPhoto) {
      userPhoto.textContent = "C";
      userPhoto.style.backgroundImage = "";
      userPhoto.classList.remove("has-photo");
    }
  }
  if (authMessage) authMessage.textContent = message;
  if (loginForm && authenticated) loginForm.reset();
}

function showAuthForm(mode, message = "") {
  const forms = {
    login: document.querySelector("#login-form"),
    register: document.querySelector("#register-form"),
    pin: document.querySelector("#pin-form")
  };
  const buttons = {
    login: document.querySelector("#show-login-form"),
    register: document.querySelector("#show-register-form"),
    pin: document.querySelector("#show-pin-form")
  };
  Object.entries(forms).forEach(([key, form]) => {
    if (form) form.hidden = key !== mode;
  });
  Object.entries(buttons).forEach(([key, button]) => {
    if (button) button.classList.toggle("active", key === mode);
  });
  const pinForm = document.querySelector("#pin-form");
  const pinEmailInput = pinForm.elements.email;
  const pinEmailLabel = pinEmailInput.closest("label");
  if (pinEmailInput && pinEmailLabel) {
    const hasPendingEmail = Boolean(state.auth.pendingRegistrationEmail);
    pinEmailInput.value = state.auth.pendingRegistrationEmail || pinEmailInput.value;
    pinEmailInput.required = !hasPendingEmail;
    pinEmailLabel.hidden = mode === "pin" && hasPendingEmail;
  }
  renderAuthState(message);
}

async function requestRegistrationPin({ name, email, password }) {
  return apiRequest("/api/auth/register/request-pin", {
    method: "POST",
    body: JSON.stringify({ name, email, password })
  });
}

async function confirmRegistrationPin(email, pin) {
  const response = await apiRequest("/api/auth/register/confirm", {
    method: "POST",
    body: JSON.stringify({ email, pin })
  });
  state.auth.user = response.user || null;
  state.auth.renderToken += 1;
  renderAuthState();
  return Boolean(state.auth.user);
}

async function syncAuthState() {
  try {
    const response = await apiRequest("/api/auth/me");
    state.auth.user = response.user || null;
    state.auth.checked = true;
    state.auth.renderToken += 1;
    if (!state.auth.user) resetSessionState();
    renderAuthState(state.auth.user ? "" : "Informe suas credenciais para continuar.");
    return Boolean(state.auth.user);
  } catch (error) {
    state.auth.user = null;
    state.auth.checked = true;
    state.auth.renderToken += 1;
    resetSessionState();
    renderAuthState("Backend de autenticacao indisponivel. Inicie o servidor para entrar.");
    return false;
  }
}

async function loginUser(email, password) {
  const response = await apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
  state.auth.user = response.user || null;
  state.auth.renderToken += 1;
  renderAuthState();
  return Boolean(state.auth.user);
}

async function logoutUser() {
  state.auth.user = null;
  state.auth.renderToken += 1;
  resetSessionState();
  renderAuthState("Sessao encerrada.");
  fetch(`${API_BASE}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
    keepalive: true
  }).catch(() => {});
}

async function changePassword(currentPassword, newPassword) {
  const response = await apiRequest("/api/auth/change-password", {
    method: "POST",
    body: JSON.stringify({ currentPassword, newPassword })
  });
  state.auth.user = null;
  state.auth.renderToken += 1;
  renderAuthState(response.message || "Senha alterada. Entre novamente.");
  return response;
}

function normalizePublicAiConfig(config = {}) {
  return {
    provider: plainText(config.provider, 40) || "openai",
    model: plainText(config.model, 80) || "gpt-4.1-mini",
    endpoint: normalizeEndpoint(config.endpoint),
    apiKey: "",
    configured: Boolean(config.configured),
    maskedKey: plainText(config.maskedKey, 80) || "NÃ£o informada"
  };
}

async function syncAiConfigFromBackend() {
  const syncUserId = state.auth.user?.id || null;
  try {
    const config = await apiRequest("/api/ai-config");
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    state.aiConfig = normalizePublicAiConfig(config);
    renderAiConfig();
  } catch (error) {
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    renderAiConfig();
    showToast("Backend de IA indisponÃ­vel; rode node server.js para usar a versÃ£o segura.");
  }
}

async function saveAiConfig(config) {
  const response = await apiRequest("/api/ai-config", {
    method: "POST",
    body: JSON.stringify({
      provider: plainText(config.provider, 40) || "openai",
      model: plainText(config.model, 80) || "gpt-4.1-mini",
      endpoint: normalizeEndpoint(config.endpoint),
      apiKey: String(config.apiKey || "").trim().slice(0, 500)
    })
  });
  state.aiConfig = normalizePublicAiConfig(response.config);
  renderAiConfig();
}

async function clearAiConfig() {
  const response = await apiRequest("/api/ai-config", { method: "DELETE" });
  state.aiConfig = normalizePublicAiConfig(response.config);
  renderAiConfig();
}

function loadBrokerProfile() {
  try {
    if (!state.auth.user) return normalizeBrokerProfile({});
    const stored = localStorage.getItem(scopedStorageKey("brokerProfile"));
    if (stored) return normalizeBrokerProfile(JSON.parse(stored));
    if (isAdminUser()) {
      const legacyStored = localStorage.getItem("seguroAnalyzer.brokerProfile");
      return normalizeBrokerProfile(legacyStored ? JSON.parse(legacyStored) : {});
    }
    return normalizeBrokerProfile({});
  } catch (error) {
    return normalizeBrokerProfile({});
  }
}

function normalizeBrokerProfile(profile = {}) {
  return {
    name: plainText(profile.name, 120),
    susep: plainText(profile.susep, 60),
    phone: plainText(profile.phone, 60),
    email: plainText(profile.email, 120),
    address: plainText(profile.address, 220),
    logoUrl: plainText(profile.logoUrl, 500000),
    signature: plainText(profile.signature, 500),
    referenceInsurerId: plainText(profile.referenceInsurerId, 120),
    referenceInsurerName: plainText(profile.referenceInsurerName, 180)
  };
}

function brokerImageUrl(value) {
  const url = plainText(value, 500000);
  if (!url) return "";
  if (url.startsWith("data:image/")) return url;
  const driveFileMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveFileMatch) return `https://drive.google.com/thumbnailid=${driveFileMatch[1]}&sz=w240`;
  const driveOpenMatch = url.match(/[&]id=([^&]+)/i);
  if (/drive\.google\.com/i.test(url) && driveOpenMatch) return `https://drive.google.com/thumbnailid=${driveOpenMatch[1]}&sz=w240`;
  return url;
}

function resizeBrokerPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Selecione um arquivo de imagem."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxSize = 512;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.onerror = () => reject(new Error("Nao foi possivel carregar a imagem."));
      image.src = String(reader.result || "");
    };
    reader.onerror = () => reject(new Error("Nao foi possivel ler a foto."));
    reader.readAsDataURL(file);
  });
}

function saveBrokerProfile(profile) {
  const normalized = normalizeBrokerProfile(profile);
  const referenceInsurer = findInsurerById(normalized.referenceInsurerId);
  state.brokerProfile = normalizeBrokerProfile({
    ...normalized,
    referenceInsurerName: referenceInsurer?.name || normalized.referenceInsurerName || ""
  });
  if (state.auth.user) localStorage.setItem(scopedStorageKey("brokerProfile"), JSON.stringify(state.brokerProfile));
  renderBrokerProfile();
  renderReferenceInsurerOptions();
  safeRenderClientProposal();
  renderBirthdayReport();
  renderMigrationSummary();
}

async function syncBrokerProfileFromBackend() {
  const syncUserId = state.auth.user?.id || null;
  try {
    const response = await apiRequest("/api/broker-profile");
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    const backendProfile = normalizeBrokerProfile(response.profile || {});
    if (hasBrokerProfile(backendProfile)) {
      saveBrokerProfile(backendProfile);
      return;
    }
    if (hasBrokerProfile(state.brokerProfile)) {
      await saveBrokerProfileToBackend(state.brokerProfile, { render: false });
      if (state.auth.user?.id !== syncUserId) return;
      return;
    }
    saveBrokerProfile(backendProfile);
  } catch (error) {
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    renderBrokerProfile();
    showToast("Perfil do corretor usando dados locais; sincronizacao pendente.");
  }
}

async function saveBrokerProfileToBackend(profile, options = {}) {
  const baseProfile = normalizeBrokerProfile(profile);
  const referenceInsurer = findInsurerById(baseProfile.referenceInsurerId);
  const normalized = normalizeBrokerProfile({
    ...baseProfile,
    referenceInsurerName: referenceInsurer?.name || baseProfile.referenceInsurerName || ""
  });
  const response = await apiRequest("/api/broker-profile", {
    method: "POST",
    body: JSON.stringify({ profile: normalized })
  });
  state.brokerProfile = normalizeBrokerProfile(response.profile || normalized);
  if (state.auth.user) localStorage.setItem(scopedStorageKey("brokerProfile"), JSON.stringify(state.brokerProfile));
  if (options.render !== false) {
    renderBrokerProfile();
    renderReferenceInsurerOptions();
    safeRenderClientProposal();
    renderBirthdayReport();
    renderMigrationSummary();
  }
  return state.brokerProfile;
}

function maskApiKey(apiKey) {
  if (!apiKey) return "NÃ£o informada";
  if (apiKey.length <= 8) return "â€¢â€¢â€¢â€¢";
  return `${apiKey.slice(0, 4)}â€¢â€¢â€¢â€¢${apiKey.slice(-4)}`;
}

function hasAiKey(config = state.aiConfig) {
  return Boolean(config.configured || (config.apiKey && config.apiKey.trim()));
}

function readAiConfigFromForm(form = document.querySelector("#ai-settings-form")) {
  return form ? Object.fromEntries(new FormData(form)) : state.aiConfig;
}

function readBrokerProfileFromForm(form = document.querySelector("#broker-profile-form")) {
  return form ? Object.fromEntries(new FormData(form)) : state.brokerProfile;
}

function hasBrokerProfile(profile = state.brokerProfile) {
  return Boolean(profile.name || profile.susep || profile.phone || profile.email || profile.address || profile.logoUrl || profile.signature || profile.referenceInsurerId || profile.referenceInsurerName);
}

function brokerSignature(profile = state.brokerProfile) {
  if (profile.signature) return profile.signature;
  const lines = [
    profile.name || "SeguroWeb",
    profile.susep ? `SUSEP: ${profile.susep}` : "",
    profile.phone ? `Telefone: ${profile.phone}` : "",
    profile.email ? `E-mail: ${profile.email}` : "",
    profile.address || ""
  ].filter(Boolean);
  return lines.join("\n");
}

function brokerProposalSignature(profile = state.brokerProfile) {
  const user = state.auth.user || {};
  const name = profile.name || user.name || "SeguroWeb";
  const email = profile.email || user.email || "";
  const details = [
    profile.susep ? `SUSEP: ${profile.susep}` : "",
    profile.phone ? `Telefone: ${profile.phone}` : "",
    email ? `E-mail: ${email}` : "",
    profile.address ? `Endereco: ${profile.address}` : ""
  ].filter(Boolean);
  const signature = brokerSignature({ ...profile, name, email });
  const photoUrl = brokerImageUrl(profile.logoUrl);
  const issuedAt = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date());

  return `
    <footer class="proposal-signature">
      <div class="proposal-signature-heading">
        <span>Proponente responsavel</span>
        <strong>Emitida em ${safeText(issuedAt)}</strong>
      </div>
      <div class="proposal-broker-card">
        ${photoUrl ? `<img src="${safeText(photoUrl, 500000)}" alt="Foto do corretor">` : `<div class="proposal-broker-initial">${safeText(name.slice(0, 1).toUpperCase(), 1)}</div>`}
        <div>
          <h4>${safeText(name, 140)}</h4>
          ${details.length ? `<p>${details.map(item => safeText(item, 220)).join("<br>")}</p>` : `<p>Dados profissionais nao informados.</p>`}
        </div>
      </div>
      <div class="proposal-signature-line">
        <span></span>
        <strong>${safeText(name, 140)}</strong>
      </div>
      <p class="proposal-signature-text">${safeText(signature, 700)}</p>
    </footer>
  `;
}

function renderMetrics() {
  const realPolicies = state.closedPolicies || [];
  const totalPremium = realPolicies.reduce((sum, policy) => sum + policy.premium, 0);
  const avgScore = realPolicies.length
    ? Math.round(realPolicies.reduce((sum, policy) => sum + policy.score, 0) / realPolicies.length)
    : 0;
  const highRisk = realPolicies.filter(policy => normalizeRiskValue(policy.risk) === "alto" || policy.score < 60).length;
  const upcomingRenewals = realPolicies.filter(policy => {
    const days = daysUntilDate(dateFromBR(policy.validUntil));
    return days !== null && days >= 0 && days <= 90;
  }).length;

  const metrics = [
    ["Prêmio real monitorado", formatCurrency(totalPremium), `${realPolicies.length} apólice(s) fechada(s)`],
    ["Score médio real", `${avgScore}/100`, realPolicies.length ? "Baseado em apólices reais" : "Sem apólices fechadas"],
    ["Riscos críticos", highRisk, highRisk ? "Exigem revisão" : "Nenhum risco real crítico"],
    ["Renovações próximas", upcomingRenewals, "Próximos 90 dias"]
  ];

  document.querySelector("#metrics-grid").innerHTML = metrics.map(metric => `
    <article class="metric">
      <span>${metric[0]}</span>
      <strong>${metric[1]}</strong>
      <small>${metric[2]}</small>
    </article>
  `).join("");
}

function filteredPolicies() {
  return (state.closedPolicies || []).filter(policy => {
    const matchesRisk = state.riskFilter === "todos" || policy.risk === state.riskFilter;
    return matchesRisk && matchesGlobalSearch(
      policy.clientName,
      policy.product,
      policy.insurer,
      policy.status,
      policy.validUntil,
      policy.notes
    );
  });
}

function renderQueue() {
  const queue = filteredPolicies()
    .sort((a, b) => a.score - b.score)
    .map(policy => `
      <article class="queue-item" data-policy-id="${safeText(policy.id)}">
        <div class="queue-row">
          <div>
            <div class="client-name">${safeText(policy.clientName)}</div>
            <div class="muted">${safeText(policy.product)} · ${safeText(policy.insurer)} · vigência ${safeText(policy.validUntil)}</div>
          </div>
          <span class="risk-pill risk-${normalizeRiskValue(policy.risk)}">${safeText(riskLabel[normalizeRiskValue(policy.risk)])}</span>
        </div>
        <div class="progress" aria-label="Score ${policy.score}">
          <span style="width: ${policy.score}%"></span>
        </div>
        <div class="queue-row">
          <span class="muted">Score IA ${policy.score}/100</span>
          <button class="secondary-button analyze-closed-policy" type="button" data-policy-id="${safeText(policy.id)}">Inspecionar</button>
        </div>
      </article>
    `).join("");

  document.querySelector("#analysis-queue").innerHTML = queue || `<p class="muted">Nenhuma apólice fechada real cadastrada para este corretor.</p>`;
}

function renderPortfolio() {
  const totals = (state.closedPolicies || []).reduce((acc, policy) => {
    acc[policy.product] = (acc[policy.product] || 0) + policy.coverage;
    return acc;
  }, {});
  const max = Math.max(...Object.values(totals));

  document.querySelector("#portfolio-bars").innerHTML = Object.entries(totals).map(([product, total]) => `
    <div class="bar-row">
      <div class="bar-label">
        <strong>${safeText(product)}</strong>
        <span>${formatCurrency(total)}</span>
      </div>
      <div class="progress"><span style="width: ${(total / max) * 100}%"></span></div>
    </div>
  `).join("") || `<p class="muted">Nenhuma apólice fechada real cadastrada para compor a exposição.</p>`;
}

function renderOverviewBirthdays() {
  const list = document.querySelector("#overview-birthday-list");
  if (!list) return;
  const birthdays = (state.clients || [])
    .filter(client => isBirthdayToday(client.birthDate))
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));

  if (!birthdays.length) {
    list.innerHTML = `
      <div class="empty-state compact">
        <strong>Nenhum aniversariante hoje</strong>
        <span>A carteira nao tem clientes com aniversário nesta data.</span>
      </div>
    `;
    return;
  }

  list.innerHTML = birthdays.map(client => {
    const age = ageFromBirthDate(client.birthDate);
    const contact = client.phone || client.email || "Contato pendente";
    return `
      <article class="overview-birthday-item">
        <div>
          <strong>${safeText(client.name, 140)}</strong>
          <span>${age ? `${age} anos` : "Idade a validar"} · ${safeText(contact, 120)}</span>
        </div>
        <button class="secondary-button overview-birthday-client" type="button" data-client-id="${safeText(client.id)}">Abrir cliente</button>
      </article>
    `;
  }).join("");
}

function renderOverview() {
  renderMetrics();
  renderQueue();
  renderPortfolio();
  renderOverviewBirthdays();
}

function renderClosedPolicyClientOptions() {
  const select = document.querySelector("#closed-policy-client");
  if (!select) return;
  const currentValue = select.value || state.selectedClosedPolicy?.clientId || "";
  select.innerHTML = [
    `<option value="">Selecione um cliente</option>`,
    ...state.clients.map(client => `<option value="${safeText(client.id)}">${safeText(client.name)}</option>`)
  ].join("");
  select.value = state.clients.some(client => client.id === currentValue) ? currentValue : "";
}

function renderInsurerOptions() {
  const datalist = document.querySelector("#insurer-options");
  if (!datalist) return;
  datalist.innerHTML = state.insurers
    .map(insurer => `<option value="${safeText(insurer.name)}"></option>`)
    .join("");
}

function referenceInsurerOptionMarkup(emptyLabel = "Selecione uma seguradora") {
  return [
    `<option value="">${safeText(emptyLabel)}</option>`,
    ...state.insurers.map(insurer => `<option value="${safeText(insurer.id)}">${safeText(insurer.name)}</option>`)
  ].join("");
}

function findInsurerById(insurerId) {
  const id = plainText(insurerId, 120);
  return state.insurers.find(insurer => insurer.id === id) || null;
}

function getProposalReferenceInsurerId() {
  return state.proposalReferenceInsurerId || state.brokerProfile.referenceInsurerId || "";
}

function getProposalReferenceInsurer() {
  return findInsurerById(getProposalReferenceInsurerId());
}

function renderReferenceInsurerOptions() {
  const brokerSelect = document.querySelector("#broker-reference-insurer");
  const proposalSelect = document.querySelector("#proposal-reference-insurer");
  if (brokerSelect) {
    const currentValue = state.brokerProfile.referenceInsurerId || brokerSelect.value || "";
    brokerSelect.innerHTML = referenceInsurerOptionMarkup("Selecionar na geracao da proposta");
    brokerSelect.value = findInsurerById(currentValue) ? currentValue : "";
  }
  if (proposalSelect) {
    const currentValue = getProposalReferenceInsurerId();
    proposalSelect.innerHTML = referenceInsurerOptionMarkup("Selecione uma seguradora");
    proposalSelect.value = findInsurerById(currentValue) ? currentValue : "";
  }
}

function summarizeReferenceInsurer(insurer) {
  if (!insurer) return "";
  const documents = Array.isArray(insurer.conditionDocuments) ? insurer.conditionDocuments : [];
  const documentsList = documents.length
    ? `<ul class="proposal-document-list">${documents.map(document => `
        <li>
          <strong>${safeText(document.label || document.fileName || "Condicao geral", 260)}</strong>
          <span>${safeText(document.fileName || "Arquivo sem nome", 300)} · ${safeText(formatFileSize(document.size), 80)}</span>
        </li>
      `).join("")}</ul>`
    : `<p class="muted">Nenhuma condicao geral especifica anexada para esta seguradora.</p>`;
  const priceTableText = insurer.priceTableFileName
    ? `${insurer.priceTableFileName} (${formatFileSize(insurer.priceTableSize)})`
    : "Nao anexada";
  return `
    <section class="proposal-reference-summary">
      <h4>Base técnica da seguradora de referência</h4>
      <dl class="proposal-facts">
        <div><dt>Seguradora</dt><dd>${safeText(insurer.name, 180)}</dd></div>
        <div><dt>Condições cadastradas</dt><dd>${documents.length}</dd></div>
        <div><dt>Tabela de preços</dt><dd>${safeText(priceTableText, 320)}</dd></div>
        <div><dt>Observações técnicas</dt><dd>${safeText(insurer.notes || "Sem observações cadastradas.", 900)}</dd></div>
      </dl>
      ${documentsList}
      <p class="muted">Use esta base técnica para validar coberturas, exclusões, carências, limites e particularidades comerciais antes da emissão.</p>
    </section>
  `;
}

function pdfDocumentLink(document, fallbackLabel = "PDF", downloadUrl = "") {
  const fileName = document.fileName;
  const mimeType = document.mimeType || "application/pdf";
  const contentBase64 = document.contentBase64;
  if (!fileName || (!contentBase64 && !downloadUrl)) return `<span class="muted">Não anexado</span>`;
  const href = downloadUrl || `data:${safeText(mimeType || "application/pdf")};base64,${contentBase64}`;
  return `<a class="document-chip" href="${href}" download="${safeText(fileName)}" title="${safeText(fileName, 180)}">${safeText(document.label || fallbackLabel, 80)}</a>`;
}

function pdfDocumentCard(document, index, insurerId = "") {
  const fileName = document.fileName;
  const mimeType = document.mimeType || "application/pdf";
  const contentBase64 = document.contentBase64;
  const label = document.label || fileName || `Condição ${index + 1}`;
  const downloadUrl = insurerId && document.id
    ? `/api/insurers/${encodeURIComponent(insurerId)}/documents/${encodeURIComponent(document.id)}`
    : "";
  if (!fileName || (!contentBase64 && !downloadUrl)) return "";
  const href = downloadUrl || `data:${safeText(mimeType || "application/pdf")};base64,${contentBase64}`;
  const removeButton = isAdminUser()
    ? `<button class="document-card-remove delete-insurer-document" type="button" data-insurer-id="${safeText(insurerId)}" data-document-id="${safeText(document.id)}">Excluir</button>`
    : "";
  return `
    <article class="document-card" title="${safeText(fileName, 500)}">
      <a class="document-card-link" href="${href}" download="${safeText(fileName)}">
        <span class="document-card-index">${index + 1}</span>
        <span class="document-card-body">
          <strong>${safeText(label, 260)}</strong>
          <small>${safeText(fileName, 500)} · ${safeText(formatFileSize(document.size), 80)}</small>
        </span>
      </a>
      ${removeButton}
    </article>
  `;
}

function insurerConditionDocumentsList(insurer) {
  const documents = Array.isArray(insurer.conditionDocuments) ? insurer.conditionDocuments : [];
  if (!documents.length) return `<span class="muted">Não anexado</span>`;
  return `<div class="document-grid">${documents.map((document, index) => pdfDocumentCard(document, index, insurer.id)).join("")}</div>`;
}

function insurerPriceTableLink(insurer) {
  const downloadUrl = insurer.id && insurer.priceTableFileName
    ? `/api/insurers/${encodeURIComponent(insurer.id)}/price-table`
    : "";
  return pdfDocumentLink({
    label: insurer.priceTableFileName || "Tabela de preços",
    fileName: insurer.priceTableFileName,
    mimeType: insurer.priceTableMimeType,
    contentBase64: insurer.priceTableBase64
  }, "Tabela de preços", downloadUrl);
}

function renderInsurers() {
  renderAdminAccessControls();
  const summary = document.querySelector("#insurers-summary");
  if (summary) {
    const withGeneral = state.insurers.filter(insurer => (insurer.conditionDocuments || []).length).length;
    const totalConditionDocs = state.insurers.reduce((sum, insurer) => sum + (insurer.conditionDocuments || []).length, 0);
    const withPrices = state.insurers.filter(insurer => insurer.priceTableFileName).length;
    summary.innerHTML = [
      ["Seguradoras", state.insurers.length, "cadastradas na base técnica"],
      ["Condições", totalConditionDocs, `${withGeneral} seguradora(s) com PDF(s)`],
      ["Tabelas de preço", withPrices, "PDF(s) anexado(s)"],
      ["Completas", state.insurers.filter(insurer => (insurer.conditionDocuments || []).length && insurer.priceTableFileName).length, "com condições e tabela"]
    ].map(([label, value, helper]) => `
      <article class="metric-card compact-card">
        <span>${safeText(label)}</span>
        <strong>${safeText(value)}</strong>
        <small>${safeText(helper)}</small>
      </article>
    `).join("");
  }

  const list = document.querySelector("#insurers-list");
  if (!list) return;
  list.innerHTML = state.insurers.map(insurer => {
    const maintenanceActions = isAdminUser()
      ? `
        <div class="insurer-card-actions admin-maintenance">
          <button class="secondary-button edit-insurer" type="button" data-insurer-id="${safeText(insurer.id)}">Editar</button>
          <button class="secondary-button danger-button delete-insurer" type="button" data-insurer-id="${safeText(insurer.id)}">Excluir</button>
        </div>
      `
      : "";
    return `
    <article class="insurer-card">
      <div class="insurer-card-main">
        <div class="insurer-card-header">
          <div>
            <span class="eyebrow">Seguradora</span>
            <h3>${safeText(insurer.name)}</h3>
          </div>
          <span class="badge neutral">${(insurer.conditionDocuments || []).length} condição(ões)</span>
        </div>
        <div class="insurer-doc-section">
          <strong>Condições específicas</strong>
          ${insurerConditionDocumentsList(insurer)}
        </div>
        <div class="insurer-card-meta">
          <div>
            <strong>Tabela de preços</strong>
            ${insurerPriceTableLink(insurer)}
          </div>
          <div>
            <strong>Observações</strong>
            <p>${safeText(insurer.notes || "Sem observações", 220)}</p>
          </div>
        </div>
      </div>
      ${maintenanceActions}
    </article>
  `;
  }).join("") || `<p class="muted">Nenhuma seguradora cadastrada. Cadastre a primeira para usar nas análises e propostas.</p>`;
  renderAdminAccessControls();
}

function resetInsurerForm() {
  const form = document.querySelector("#insurer-form");
  if (!form) return;
  form.reset();
  form.elements.id.value = "";
  renderInsurerEditStatus();
  renderSelectedInsurerFiles();
}

function fillInsurerForm(insurer) {
  const form = document.querySelector("#insurer-form");
  if (!form || !insurer) return;
  form.elements.id.value = insurer.id;
  form.elements.name.value = insurer.name;
  form.elements.notes.value = insurer.notes || "";
  switchSection("seguradoras");
  form.elements.name.focus();
  renderInsurerEditStatus();
  renderSelectedInsurerFiles();
}

function renderInsurerEditStatus() {
  const form = document.querySelector("#insurer-form");
  const status = document.querySelector("#insurer-edit-status");
  const existingTarget = document.querySelector("#insurer-existing-documents");
  if (!form || !status || !existingTarget) return;
  const insurer = state.insurers.find(item => item.id === form.elements.id.value);
  if (!insurer) {
    status.innerHTML = `<strong>Nova seguradora</strong><span>Cadastre a seguradora e adicione PDFs de condições específicas ou tabela de preços.</span>`;
    existingTarget.innerHTML = "";
    return;
  }
  const documents = insurer.conditionDocuments || [];
  status.innerHTML = `
    <strong>Editando ${safeText(insurer.name, 120)}</strong>
    <span>Novos PDFs selecionados serão acrescentados aos ${documents.length} documento(s) de condições já cadastrados.</span>
  `;
  existingTarget.innerHTML = `
    <strong>Condições já cadastradas</strong>
    ${documents.length ? `<div class="document-list">${documents.map(document => pdfDocumentLink(document, "Condição", insurer.id && document.id ? `/api/insurers/${encodeURIComponent(insurer.id)}/documents/${encodeURIComponent(document.id)}` : "")).join("")}</div>` : `<span class="muted">Nenhuma condição específica cadastrada ainda.</span>`}
  `;
}

function renderAdminAccessControls() {
  const admin = isAdminUser();
  document.querySelectorAll(".admin-only").forEach(element => {
    element.hidden = !admin;
  });
  document.querySelectorAll(".admin-maintenance").forEach(element => {
    element.hidden = !admin;
  });
  if (!admin && state.currentSection === "administracao") {
    state.currentSection = "visao-geral";
  }
}

function renderAdminTransferControls() {
  const fromSelect = document.querySelector("#admin-transfer-from");
  const clientSelect = document.querySelector("#admin-transfer-client");
  const toSelect = document.querySelector("#admin-transfer-to");
  const summary = document.querySelector("#admin-transfer-summary");
  if (!fromSelect || !clientSelect || !toSelect) return;

  const currentFrom = fromSelect.value;
  const currentClient = clientSelect.value;
  const currentTo = toSelect.value;
  const clientCounts = state.adminClients.reduce((counts, client) => {
    counts[client.ownerId] = (counts[client.ownerId] || 0) + 1;
    return counts;
  }, {});
  const users = state.adminUsers.slice().sort((a, b) => String(a.name || a.email).localeCompare(String(b.name || b.email), "pt-BR"));
  const userOptions = users.map(user => {
    const count = clientCounts[user.id] || 0;
    const label = `${user.name || user.email} (${user.email}) - ${count} cliente(s)`;
    return `<option value="${safeText(user.id)}">${safeText(label, 220)}</option>`;
  }).join("");

  fromSelect.innerHTML = `<option value="">Selecione a origem</option>${userOptions}`;
  fromSelect.value = users.some(user => user.id === currentFrom) ? currentFrom : "";

  const sourceClients = state.adminClients
    .filter(client => client.ownerId === fromSelect.value)
    .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "pt-BR"));
  clientSelect.innerHTML = sourceClients.length
    ? `<option value="">Selecione o cliente</option>${sourceClients.map(client => {
        const details = [client.birthDate ? formatDateBR(client.birthDate) : "", client.document || ""].filter(Boolean).join(" | ");
        return `<option value="${safeText(client.id)}">${safeText(`${client.name}${details ? ` - ${details}` : ""}`, 220)}</option>`;
      }).join("")}`
    : `<option value="">${fromSelect.value ? "Nenhum cliente nesta carteira" : "Selecione um corretor de origem"}</option>`;
  clientSelect.value = sourceClients.some(client => client.id === currentClient) ? currentClient : "";

  toSelect.innerHTML = `<option value="">Selecione o destino</option>${users
    .filter(user => user.id !== fromSelect.value)
    .map(user => `<option value="${safeText(user.id)}">${safeText(`${user.name || user.email} (${user.email})`, 220)}</option>`)
    .join("")}`;
  toSelect.value = users.some(user => user.id === currentTo && user.id !== fromSelect.value) ? currentTo : "";

  if (summary) {
    const selectedClient = sourceClients.find(client => client.id === clientSelect.value);
    const targetUser = users.find(user => user.id === toSelect.value);
    summary.textContent = selectedClient && targetUser
      ? `Pronto para mover ${selectedClient.name} para ${targetUser.name || targetUser.email}. O histórico vinculado acompanha o cliente.`
      : "A transferência move o cliente e seu histórico vinculado para a carteira do corretor de destino.";
  }
}

function renderAdminImportControls() {
  const targetSelect = document.querySelector("#admin-import-target");
  if (!targetSelect) return;
  const currentValue = targetSelect.value;
  const users = state.adminUsers.slice().sort((a, b) => String(a.name || a.email).localeCompare(String(b.name || b.email), "pt-BR"));
  targetSelect.innerHTML = `<option value="">Selecione o corretor</option>${users.map(user => (
    `<option value="${safeText(user.id)}">${safeText(`${user.name || user.email} (${user.email})`, 220)}</option>`
  )).join("")}`;
  targetSelect.value = users.some(user => user.id === currentValue) ? currentValue : "";
}

function renderAdminPanel() {
  renderAdminAccessControls();
  renderAdminImportControls();
  renderAdminTransferControls();
  const usersTable = document.querySelector("#admin-users-table");
  if (usersTable) {
    if (!isAdminUser()) {
      usersTable.innerHTML = "";
    } else if (!state.adminUsers.length) {
      usersTable.innerHTML = `<tr><td colspan="6">Nenhum usuário encontrado.</td></tr>`;
    } else {
      usersTable.innerHTML = state.adminUsers.map(user => {
        const isSelf = user.id === state.auth.user?.id;
        const targetRole = user.role === "admin" ? "broker" : "admin";
        const actionLabel = user.role === "admin" ? "Remover admin" : "Conceder admin";
        const admin = user.role === "admin" || String(user.email || "").toLowerCase() === "admin@seguro.local";
        return `
          <tr>
            <td>${safeText(user.name || "Sem nome", 120)}</td>
            <td>${safeText(user.email, 160)}</td>
            <td><span class="badge ${user.role === "admin" ? "success" : "neutral"}">${user.role === "admin" ? "Admin" : "Corretor"}</span></td>
            <td><span class="badge ${admin ? "success" : "neutral"}">${admin ? "Sim" : "Não"}</span></td>
            <td>${safeText(formatDateTimeBR(user.createdAt), 40)}</td>
            <td><button class="secondary-button admin-role-toggle" type="button" data-user-id="${safeText(user.id)}" data-role="${safeText(targetRole)}" ${isSelf ? "disabled" : ""}>${safeText(actionLabel)}</button></td>
          </tr>
        `;
      }).join("");
    }
  }

  const auditTable = document.querySelector("#audit-log-table");
  if (auditTable) {
    if (!isAdminUser()) {
      auditTable.innerHTML = "";
    } else if (!state.auditLogs.length) {
      auditTable.innerHTML = `<tr><td colspan="5">Nenhum evento registrado.</td></tr>`;
    } else {
      auditTable.innerHTML = state.auditLogs.map(log => {
        const metadata = log.metadata && Object.keys(log.metadata).length ? JSON.stringify(log.metadata) : "";
        return `
          <tr>
            <td>${safeText(formatDateTimeBR(log.createdAt), 40)}</td>
            <td>${safeText(log.userEmail || log.userName || log.userId || "Sistema", 180)}</td>
            <td>${safeText(log.action, 120)}</td>
            <td>${safeText([log.entityType, log.entityId].filter(Boolean).join(" / "), 180)}</td>
            <td><code>${safeText(metadata, 360)}</code></td>
          </tr>
        `;
      }).join("");
    }
  }
}

function renderSelectedInsurerFiles() {
  const form = document.querySelector("#insurer-form");
  const target = document.querySelector("#insurer-selected-files");
  if (!form || !target) return;
  const conditionFiles = Array.from(form.elements.conditionFiles?.files || []);
  const priceFiles = Array.from(form.elements.priceTableFile?.files || []);
  const existing = state.insurers.find(insurer => insurer.id === form.elements.id.value);
  const existingCount = existing?.conditionDocuments?.length || 0;
  const items = [
    ...conditionFiles.map(file => `Condição: ${file.name}`),
    ...priceFiles.map(file => `Tabela: ${file.name}`)
  ];
  if (!items.length) {
    target.innerHTML = existingCount
      ? `<span>${existingCount} condição(ões) já cadastrada(s). Selecione novos PDFs para acrescentar sem apagar os atuais.</span>`
      : `<span>Nenhum documento selecionado para envio.</span>`;
    return;
  }
  target.innerHTML = `
    <strong>${items.length} arquivo(s) pronto(s) para envio</strong>
    <ul>${items.map(item => `<li>${safeText(item, 180)}</li>`).join("")}</ul>
  `;
}

function normalizeInsurerNameForDuplicate(name) {
  return plainText(name, 180)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function renderSimulatorClientOptions() {
  const select = document.querySelector("#simulator-client");
  if (!select) return;
  const currentValue = select.value;
  select.innerHTML = [
    `<option value="">Simulacao livre, sem cliente</option>`,
    ...state.clients.map(client => `<option value="${safeText(client.id)}">${safeText(client.name)}</option>`)
  ].join("");
  select.value = state.clients.some(client => client.id === currentValue) ? currentValue : "";
}

function simulatorValuesFromClient(client) {
  const pricing = calculateClientPricing(client);
  const recommendedCoverage = pricing.recommendedCoverage || client.coverage || 500000;
  const insuredValue = Math.max(50000, Math.min(10000000, Math.round(recommendedCoverage / 50000) * 50000));
  const age = safeNumber(client.age || ageFromBirthDate(client.birthDate), 40, 18, 90);
  const debts = safeNumber(client.debts, 0);
  const income = safeNumber(client.monthlyIncome, 0);
  const smokerPenalty = /sim|fumante/i.test(client.smoker || "") ? 2 : 0;
  const healthPenalty = client.healthNotes ? 1 : 0;
  const severity = Math.max(1, Math.min(10, Math.round(3 + (age > 55 ? 2 : age > 45 ? 1 : 0) + (debts || income ? 1 : 0) + smokerPenalty + healthPenalty)));
  const claimHints = [client.existingInsurance, client.notes, client.healthNotes, client.assetsSummary].join(" ").toLowerCase();
  const claims = Math.max(0, Math.min(8, (claimHints.match(/sinistro/g) || []).length + (claimHints.includes("afastamento") ? 1 : 0)));
  const deductible = Math.max(1000, Math.min(250000, Math.round((insuredValue * 0.02) / 1000) * 1000));
  return { insuredValue, severity, claims, deductible, pricing };
}

function applySimulatorClient(clientId) {
  const form = document.querySelector("#simulator-form");
  if (!form) return;
  const client = state.clients.find(item => item.id === clientId);
  if (!client) {
    calculatePremium();
    return;
  }
  const values = simulatorValuesFromClient(client);
  form.insuredValue.value = values.insuredValue;
  form.severity.value = values.severity;
  form.claims.value = values.claims;
  form.deductible.value = values.deductible;
  calculatePremium();
  showToast(`Simulador ajustado com dados de ${client.name}.`);
}

function renderPoliciesTable() {
  const tbody = document.querySelector("#policies-table");
  if (!tbody) return;
  const query = plainText(state.search).toLowerCase();
  const filtered = state.closedPolicies
    .filter(policy => !query || [
      policy.clientName,
      policy.product,
      policy.insurer,
      policy.policyNumber,
      policy.status,
      policy.validUntil
    ].some(value => plainText(value).toLowerCase().includes(query)));

  const rows = filtered.map(policy => `
    <tr>
      <td><strong>${safeText(policy.clientName)}</strong></td>
      <td>${safeText(policy.product)}</td>
      <td>${safeText(policy.insurer || "A informar")}</td>
      <td>${safeText(policy.validUntil || "A revisar")}</td>
      <td>${formatCurrency(policy.premium)}</td>
      <td>${formatNumberBR(policy.score)}</td>
      <td>
        <div class="table-status">
          <span class="risk-pill risk-${normalizeRiskValue(policy.risk)}">${safeText(policy.status || "vigente")}</span>
        </div>
      </td>
      <td>
        <div class="row-actions">
          <button class="secondary-button analyze-closed-policy" type="button" data-policy-id="${safeText(policy.id)}">Analisar</button>
          <button class="secondary-button edit-closed-policy" type="button" data-policy-id="${safeText(policy.id)}">Editar</button>
          <button class="secondary-button delete-closed-policy" type="button" data-policy-id="${safeText(policy.id)}">Excluir</button>
        </div>
      </td>
    </tr>
  `).join("");

  tbody.innerHTML = rows || `
    <tr>
      <td colspan="8" class="muted">Nenhuma apolice fechada cadastrada para este corretor.</td>
    </tr>
  `;
  renderClosedPolicyClientOptions();
}

function closedPolicySuggestions(policy) {
  const normalized = normalizeClosedPolicy(policy);
  const client = findClosedPolicyClient(normalized);
  const suggestions = [];

  if (!client) {
    return ["Vincule a apolice a um cliente do CRM para gerar recomendacoes personalizadas."];
  }

  const pricing = calculateClientPricing(client);
  const recommendedCoverage = safeNumber(pricing.recommendedCoverage, 0);
  const estimatedAnnualPremium = safeNumber(pricing.estimatedMonthlyPremium, 0) * 12;
  const coverageGap = Math.max(0, recommendedCoverage - normalized.coverage);

  if (coverageGap > 0) {
    suggestions.push(`Rever capital segurado: a necessidade tecnica estimada indica reforco de ${formatCurrency(coverageGap)}.`);
  }
  if (normalized.premium && estimatedAnnualPremium && normalized.premium > estimatedAnnualPremium * 1.25) {
    suggestions.push(`Premio acima da referencia interna: avaliar ajuste de coberturas ou cotacao alternativa para reduzir custo sem perder protecao.`);
  }
  if (normalized.deductible && normalized.coverage && normalized.deductible > normalized.coverage * 0.02) {
    suggestions.push("Negociar franquia/participacao, pois ela esta alta em relacao ao capital segurado.");
  }
  if (!normalized.notes || normalized.notes.length < 30) {
    suggestions.push("Detalhar coberturas, exclusoes e carencias para permitir uma analise mais precisa da protecao.");
  }
  if (/vida/i.test(normalized.product) && (client.children.length || safeNumber(client.debts, 0) > 0)) {
    suggestions.push("Validar beneficiarios, educacao dos dependentes, dividas e prazo de protecao familiar.");
  }

  return suggestions.length ? suggestions : ["A apolice esta coerente com os dados atuais do cliente. Proximo passo: revisar exclusoes e assistencias contratadas."];
}

function renderClosedPolicyAnalysis(policy = state.selectedClosedPolicy) {
  const container = document.querySelector("#closed-policy-analysis");
  if (!container) return;
  if (!policy) {
    container.innerHTML = `
      <p class="muted">Selecione uma apolice cadastrada para analisar cobertura, premio, franquia e oportunidades de melhoria.</p>
    `;
    return;
  }

  const normalized = normalizeClosedPolicy(policy);
  const client = findClosedPolicyClient(normalized);
  const pricing = client ? calculateClientPricing(client) : null;
  const suggestions = closedPolicySuggestions(normalized);
  container.innerHTML = `
    <div class="analysis-summary-grid">
      <article>
        <span>Cliente</span>
        <strong>${safeText(normalized.clientName)}</strong>
        <small>${safeText(normalized.product)} | ${safeText(normalized.insurer || "Seguradora a informar")}</small>
      </article>
      <article>
        <span>Capital atual</span>
        <strong>${formatCurrency(normalized.coverage)}</strong>
        <small>Necessidade tecnica ${pricing ? formatCurrency(pricing.recommendedCoverage) : "a calcular"}</small>
      </article>
      <article>
        <span>Premio anual</span>
        <strong>${formatCurrency(normalized.premium)}</strong>
        <small>Franquia ${formatCurrency(normalized.deductible)}</small>
      </article>
      <article>
        <span>Score de cobertura</span>
        <strong>${formatNumberBR(normalized.score)}/100</strong>
        <small>${safeText(riskLabel[normalizeRiskValue(normalized.risk)])}</small>
      </article>
    </div>
    <div class="recommendations-list">
      <h3>Sugestoes para melhorar a cobertura</h3>
      <ul>
        ${suggestions.map(item => `<li>${safeText(item)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function readClosedPolicyForm() {
  const form = document.querySelector("#closed-policy-form");
  if (!form) return null;
  const data = Object.fromEntries(new FormData(form));
  return normalizeClosedPolicy(data);
}

function fillClosedPolicyForm(policy) {
  const form = document.querySelector("#closed-policy-form");
  if (!form || !policy) return;
  const normalized = normalizeClosedPolicy(policy);
  renderClosedPolicyClientOptions();
  Object.entries(normalized).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value ?? "";
  });
}

function resetClosedPolicyForm() {
  const form = document.querySelector("#closed-policy-form");
  if (!form) return;
  form.reset();
  form.elements.id.value = "";
  renderClosedPolicyClientOptions();
}

function sanitizeClient(client) {
  const children = Array.isArray(client.children) ? client.children : [];
  return {
    id: plainText(client.id, 40) || `CRM-${String(Date.now()).slice(-6)}`,
    name: plainText(client.name, 120) || "Cliente sem nome",
    document: plainText(client.document, 40),
    age: plainText(client.age, 8),
    birthDate: plainText(client.birthDate, 20),
    gender: plainText(client.gender, 30),
    phone: plainText(client.phone, 40),
    email: plainText(client.email, 120),
    spouseName: plainText(client.spouseName, 120),
    spouseAge: plainText(client.spouseAge, 8),
    spouseBirthDate: plainText(client.spouseBirthDate, 20),
    dependents: plainText(client.dependents, 500),
    children: children.slice(0, 5).map((child, index) => ({
      name: plainText(child.name, 120),
      birthDate: plainText(child.birthDate, 20),
      label: `Filho ${index + 1}`
    })).filter(child => child.name || child.birthDate),
    profile: plainText(client.profile, 100) || "Protecao familiar",
    monthlyPremium: safeNumber(client.monthlyPremium, 0, 0, 100000000),
    coverage: safeNumber(client.coverage, 0, 0, 10000000000),
    reserve: safeNumber(client.reserve, 0, 0, 10000000000),
    monthlyIncome: safeNumber(client.monthlyIncome, 0, 0, 100000000),
    spouseMonthlyIncome: safeNumber(client.spouseMonthlyIncome, 0, 0, 100000000),
    extraMonthlyIncome: safeNumber(client.extraMonthlyIncome, 0, 0, 100000000),
    deathPensionIncome: safeNumber(client.deathPensionIncome, 0, 0, 100000000),
    weightKg: safeNumber(client.weightKg, 0, 0, 400),
    heightCm: safeNumber(client.heightCm, 0, 0, 250),
    monthlyNeed: safeNumber(client.monthlyNeed, 0, 0, 100000000),
    protectionYears: safeNumber(client.protectionYears, 0, 0, 40),
    debts: safeNumber(client.debts, 0, 0, 10000000000),
    educationFund: safeNumber(client.educationFund, 0, 0, 10000000000),
    ...clientCoverageComponentFields.reduce((fields, [field]) => {
      fields[field] = safeNumber(client[field], 0, 0, 10000000000);
      return fields;
    }, {}),
    ...clientDeathCoverageFields.reduce((fields, [field]) => {
      fields[field] = safeNumber(client[field], 0, 0, 10000000000);
      return fields;
    }, {}),
    ...clientOptionalFields.reduce((fields, field) => {
      fields[field] = plainText(client[field], 900);
      return fields;
    }, {}),
    status: plainText(client.status, 80) || "Lead em cadastro",
    notes: plainText(client.notes, 800),
    createdAt: plainText(client.createdAt || client.created_at, 80),
    updatedAt: plainText(client.updatedAt || client.updated_at, 80)
  };
}

function normalizeDuplicateClientName(name) {
  return plainText(name, 120)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function normalizeDuplicateClientDocument(documentValue) {
  return plainText(documentValue, 40).replace(/\D/g, "");
}

function findDuplicateClient(client) {
  const name = normalizeDuplicateClientName(client.name);
  const birthDate = plainText(client.birthDate, 20);
  const documentValue = normalizeDuplicateClientDocument(client.document);
  if (!name || (!birthDate && !documentValue)) return null;
  const duplicate = state.clients.find(existing => {
    if (existing.id === client.id || normalizeDuplicateClientName(existing.name) !== name) return false;
    const sameBirthDate = birthDate && plainText(existing.birthDate, 20) === birthDate;
    const sameDocument = documentValue && normalizeDuplicateClientDocument(existing.document) === documentValue;
    return sameBirthDate || sameDocument;
  });
  if (!duplicate) return null;
  const sameBirthDate = birthDate && plainText(duplicate.birthDate, 20) === birthDate;
  return {
    client: duplicate,
    reason: sameBirthDate ? "birthDate" : "document",
    message: sameBirthDate
      ? `Cliente homônimo já cadastrado com a mesma data de nascimento: ${duplicate.name}.`
      : `Cliente homônimo já cadastrado com o mesmo documento: ${duplicate.name}.`
  };
}

function formatChildren(children = [], fallback = "") {
  if (Array.isArray(children) && children.length) {
    return children.map((child, index) => {
      const name = child.name || `Filho ${index + 1}`;
      const birthDate = child.birthDate ? `nasc. ${formatDateBR(child.birthDate)}` : "nascimento a validar";
      return `${name} (${birthDate})`;
    }).join("; ");
  }
  return fallback || "";
}

function ageFromBirthDate(birthDate) {
  if (!birthDate) return null;
  const date = new Date(`${birthDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - date.getFullYear();
  const monthDiff = today.getMonth() - date.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < date.getDate())) age -= 1;
  return age >= 0 && age <= 120 ? age : null;
}

function dateFromInput(value) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDateBR(value) {
  const date = dateFromInput(value);
  if (!date) return value || "";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}

function dateFromBR(value) {
  const text = plainText(value, 40);
  if (!text) return null;
  const inputDateValue = dateFromInput(text);
  if (inputDateValue) return inputDateValue;
  const match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!match) return null;
  const [, day, month, year] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return Number.isNaN(date.getTime()) ? null : date;
}

function daysUntilDate(date) {
  if (!date) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}

function formatDateTimeBR(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value || "";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

const dateRangeReports = new Set([
  "benchmark-real",
  "sinistralidade-real",
  "renovacao-real",
  "apolices-fechadas",
  "agenda-periodo"
]);

const dateRangeReportHints = {
  "benchmark-real": "Filtra apólices pela data de cadastro/atualização disponível.",
  "sinistralidade-real": "Filtra sinistros pela data da ocorrência.",
  "renovacao-real": "Filtra apólices pela data de vigência final.",
  "apolices-fechadas": "Filtra apólices pela data de cadastro/atualização disponível.",
  "agenda-periodo": "Filtra compromissos pela data agendada."
};

function reportSupportsDateRange(key) {
  return dateRangeReports.has(key);
}

function getReportRange(key, options = {}) {
  const stored = state.reportFilters.ranges?.[key] || {};
  return {
    startDate: options.startDate ?? stored.startDate ?? (key === "agenda-periodo" ? state.reportFilters.agendaStartDate : "") ?? "",
    endDate: options.endDate ?? stored.endDate ?? (key === "agenda-periodo" ? state.reportFilters.agendaEndDate : "") ?? ""
  };
}

function setReportRange(key, startDate = "", endDate = "") {
  state.reportFilters.ranges = state.reportFilters.ranges || {};
  state.reportFilters.ranges[key] = { startDate, endDate };
  if (key === "agenda-periodo") {
    state.reportFilters.agendaStartDate = startDate;
    state.reportFilters.agendaEndDate = endDate;
  }
}

function reportDateForClosedPolicy(policy, key) {
  if (key === "renovacao-real") return policy.validUntil;
  return policy.createdAt || policy.updatedAt || policy.validUntil;
}

function reportDateForClaim(claim) {
  return claim.occurrenceDate || claim.createdAt || claim.updatedAt;
}

function reportDateForClient(client) {
  return client.createdAt || client.updatedAt;
}

function normalizeReportDate(value) {
  const text = plainText(value, 80);
  if (!text) return "";
  const isoMatch = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  const brMatch = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (brMatch) {
    const [, day, month, year] = brMatch;
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }
  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
}

function isDateInReportRange(value, startDate = "", endDate = "") {
  if (!startDate && !endDate) return true;
  const date = normalizeReportDate(value);
  if (!date) return false;
  if (startDate && date < startDate) return false;
  if (endDate && date > endDate) return false;
  return true;
}

function reportPeriodLabel(startDate = "", endDate = "") {
  if (!startDate && !endDate) return "Período: todos os registros cadastrados.";
  return `Período: ${startDate ? formatDateBR(startDate) : "início"} a ${endDate ? formatDateBR(endDate) : "fim"}.`;
}

function incompleteClientFields(client) {
  return [
    ["nome", client.name],
    ["contato", client.phone || client.email],
    ["perfil", client.profile],
    ["nascimento", client.birthDate || client.age],
    ["renda", client.monthlyIncome],
    ["necessidade", client.monthlyNeed || client.coverage]
  ].filter(([, value]) => !value).map(([field]) => field);
}

function compactDateBR(date = new Date()) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date).replace(/\D/g, "");
}

function isBirthdayToday(birthDate) {
  const date = dateFromInput(birthDate);
  if (!date) return false;
  const today = new Date();
  return date.getDate() === today.getDate() && date.getMonth() === today.getMonth();
}

function formatBirthdayDate() {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long"
  }).format(new Date());
}

function digitsOnly(value) {
  return String(value || "").replace(/\D/g, "");
}

function whatsappNumber(phone) {
  const digits = digitsOnly(phone);
  if (!digits) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}

function birthdayMessage(client) {
  return `OlÃ¡, ${client.name}! Passando para desejar um feliz aniversÃ¡rio, com muita saÃºde, paz e prosperidade. Conte comigo para manter seu planejamento de proteÃ§Ã£o sempre em dia.\n\n${brokerSignature()}`;
}

function birthdayEmailSubject(client) {
  return `Feliz aniversÃ¡rio, ${client.name}!`;
}

function birthdayEmailBody(client) {
  return birthdayMessage(client);
}

function birthdayActionLink(client, channel) {
  if (channel === "whatsapp") {
    const number = whatsappNumber(client.phone);
    return number ? `https://wa.me/${number}?text=${encodeURIComponent(birthdayMessage(client))}` : "";
  }
  if (channel === "email" && client.email) {
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: client.email,
      su: birthdayEmailSubject(client),
      body: birthdayEmailBody(client)
    });
    return `https://mail.google.com/mail/${params.toString()}`;
  }
  return "";
}

function pricingIncomeBasis(monthlyIncome, monthlyNeed) {
  const income = safeNumber(monthlyIncome, 0, 0, 100000000);
  if (income) return income;
  const need = safeNumber(monthlyNeed, 0, 0, 100000000);
  return need ? need / 0.75 : 0;
}

function calculateBmi(weightKg, heightCm) {
  const weight = safeNumber(weightKg, 0, 0, 400);
  const height = safeNumber(heightCm, 0, 0, 250);
  if (!weight || !height) return { value: 0, label: "IMC não informado" };
  const meters = height / 100;
  const value = weight / (meters * meters);
  let label = "Peso adequado";
  if (value < 18.5) label = "Baixo peso";
  else if (value < 25) label = "Peso adequado";
  else if (value < 30) label = "Sobrepeso";
  else if (value < 35) label = "Obesidade grau I";
  else if (value < 40) label = "Obesidade grau II";
  else label = "Obesidade grau III";
  return { value, label };
}

function healthRiskLoading(client, bmi) {
  const healthText = searchText([
    client.healthNotes,
    client.familyHealthHistory,
    client.smoker,
    client.sportsHobbies
  ].filter(Boolean).join(" "));
  let loading = 1;
  const reasons = [];

  if (bmi?.value) {
    if (bmi.value >= 40) {
      loading += 0.35;
      reasons.push("IMC em obesidade grau III");
    } else if (bmi.value >= 35) {
      loading += 0.25;
      reasons.push("IMC em obesidade grau II");
    } else if (bmi.value >= 30) {
      loading += 0.15;
      reasons.push("IMC em obesidade grau I");
    } else if (bmi.value >= 25) {
      loading += 0.06;
      reasons.push("IMC em sobrepeso");
    } else if (bmi.value && bmi.value < 18.5) {
      loading += 0.08;
      reasons.push("IMC abaixo do recomendado");
    }
  }

  const severeMatches = healthText.match(/\b(cancer|cancro|infarto|avc|cardiopatia|diabetes|renal|dialise|transplante|hiv|neoplasia|cirrose|dpoc|esclerose|alzheimer|parkinson)\b/g) || [];
  const moderateMatches = healthText.match(/\b(hipertensao|colesterol|obesidade|depressao|ansiedade|cirurgia|tratamento|medicamento|afastamento|fumante)\b/g) || [];
  if (severeMatches.length) {
    loading += Math.min(0.45, severeMatches.length * 0.12);
    reasons.push("histórico clínico/familiar relevante");
  }
  if (moderateMatches.length) {
    loading += Math.min(0.25, moderateMatches.length * 0.06);
    reasons.push("fatores moderados de saúde");
  }
  if (/fumante|tabag/.test(healthText)) {
    loading += 0.18;
    reasons.push("tabagismo informado");
  }

  return {
    loading: Math.min(2.1, loading),
    reasons: [...new Set(reasons)]
  };
}

function riskKeywordLoading(text, keywords, increment, limit, reason) {
  const matches = keywords.filter(keyword => text.includes(keyword));
  return {
    loading: matches.length ? Math.min(limit, matches.length * increment) : 0,
    reason: matches.length ? reason : ""
  };
}

function actuarialBaseRates(age, gender) {
  const normalizedGender = searchText(gender);
  const genderFactor = normalizedGender.includes("fem") ? 0.88 : normalizedGender.includes("masc") ? 1.08 : 1;
  let mortalityRate = 1.25;
  let morbidityRate = 0.85;
  let disabilityRate = 0.55;

  if (age <= 30) {
    mortalityRate = 1.05;
    morbidityRate = 0.65;
    disabilityRate = 0.42;
  } else if (age <= 40) {
    mortalityRate = 1.65;
    morbidityRate = 0.9;
    disabilityRate = 0.62;
  } else if (age <= 50) {
    mortalityRate = 2.85;
    morbidityRate = 1.35;
    disabilityRate = 0.92;
  } else if (age <= 60) {
    mortalityRate = 5.15;
    morbidityRate = 2.2;
    disabilityRate = 1.35;
  } else if (age <= 70) {
    mortalityRate = 9.4;
    morbidityRate = 3.65;
    disabilityRate = 1.95;
  } else {
    mortalityRate = 15.8;
    morbidityRate = 5.2;
    disabilityRate = 2.85;
  }

  return {
    mortalityRate: mortalityRate * genderFactor,
    morbidityRate: morbidityRate * genderFactor,
    disabilityRate: disabilityRate * genderFactor,
    genderFactor
  };
}

function actuarialPricingProfile(client, age, bmi) {
  const base = actuarialBaseRates(age, client.gender);
  const healthRisk = healthRiskLoading(client, bmi);
  const occupationText = searchText([client.occupation, client.companyRole].join(" "));
  const sportsText = searchText(client.sportsHobbies);
  const lifestyleText = searchText([client.smoker, client.healthNotes].join(" "));
  const occupationRisk = riskKeywordLoading(
    occupationText,
    ["altura", "construcao", "obra", "motoboy", "motorista", "seguranca", "policial", "bombeiro", "eletricista", "mineracao", "industria pesada"],
    0.08,
    0.32,
    "profissão com exposição operacional"
  );
  const sportsRisk = riskKeywordLoading(
    sportsText,
    ["mergulho", "aviacao", "paraqued", "motocicl", "escalada", "trilha", "luta", "corrida longa", "ciclismo competitivo"],
    0.07,
    0.28,
    "esporte ou hobby com risco adicional"
  );
  const lifestyleRisk = riskKeywordLoading(
    lifestyleText,
    ["fumante", "tabag", "alcool", "bebida", "sedentar"],
    0.1,
    0.3,
    "estilo de vida com agravamento"
  );
  const expenseLoad = 1.26;
  const profitLoad = 1.1;
  const interestDiscount = age <= 45 ? 0.94 : age <= 60 ? 0.97 : 1;
  const loading = Math.min(
    2.6,
    healthRisk.loading + occupationRisk.loading + sportsRisk.loading + lifestyleRisk.loading
  );
  const pureRiskRate = base.mortalityRate + base.morbidityRate * 0.45 + base.disabilityRate * 0.35;
  const technicalRate = pureRiskRate * loading * expenseLoad * profitLoad * interestDiscount;
  const reasons = [
    ...healthRisk.reasons,
    occupationRisk.reason,
    sportsRisk.reason,
    lifestyleRisk.reason
  ].filter(Boolean);

  return {
    ...base,
    pureRiskRate,
    loading,
    expenseLoad,
    profitLoad,
    interestDiscount,
    technicalRate,
    reasons: [...new Set(reasons)]
  };
}

function clientDeathCoverages(client, recommendedCoverage = 0) {
  const baseCapital = Math.max(100000, safeNumber(recommendedCoverage, 100000, 0, 10000000000));
  return clientDeathCoverageFields.map(([field, label, purpose]) => {
    const fallback = {
      lifetimeDeathCoverage: Math.round(baseCapital * 0.15),
      decreasingDeathCoverage: Math.round(baseCapital * 0.7),
      termDeathCoverage: Math.round(baseCapital * 0.3)
    }[field] || 0;
    const value = safeNumber(client[field], 0, 0, 10000000000) || fallback;
    return { field, label, purpose, value, isDaily: false };
  }).filter(item => item.value > 0);
}

function clientCoverageComponents(client, recommendedCoverage = 0, monthlyNeed = 0) {
  const baseCapital = Math.max(100000, safeNumber(recommendedCoverage, 100000, 0, 10000000000));
  const dailyBase = safeNumber(monthlyNeed, 0, 0, 100000000) ? Math.round(monthlyNeed / 30) : 0;
  return clientCoverageComponentFields.map(([field, label, purpose]) => {
    const fallback = {
      disabilityCoverage: Math.round(baseCapital * 0.55),
      criticalIllnessCoverage: Math.round(baseCapital * 0.2),
      boneFractureCoverage: 100000,
      funeralCoverage: 10000,
      surgeryCoverage: Math.round(baseCapital * 0.08),
      hospitalDailyCoverage: Math.max(0, dailyBase),
      disabilityDailyCoverage: Math.max(0, dailyBase)
    }[field] || 0;
    const value = safeNumber(client[field], 0, 0, 10000000000) || fallback;
    const isDaily = /Daily/.test(field);
    return { field, label, purpose, value, isDaily };
  }).filter(item => item.value > 0);
}

function pricingBandRiskFactor(riskProfile = {}) {
  const loading = safeNumber(riskProfile.loading, 1, 0.5, 3);
  const pureRiskRate = safeNumber(riskProfile.pureRiskRate, 0, 0, 100);
  const mortalityRate = safeNumber(riskProfile.mortalityRate, 0, 0, 100);
  const morbidityRate = safeNumber(riskProfile.morbidityRate, 0, 0, 100);
  const disabilityRate = safeNumber(riskProfile.disabilityRate, 0, 0, 100);
  const reasons = Array.isArray(riskProfile.reasons) ? riskProfile.reasons : [];
  let factor = 1;
  if (loading > 1) factor += Math.min(0.45, (loading - 1) * 0.42);
  if (pureRiskRate >= 12) factor += 0.18;
  else if (pureRiskRate >= 7) factor += 0.1;
  else if (pureRiskRate >= 4) factor += 0.05;
  if (mortalityRate >= 9 || morbidityRate >= 3.5 || disabilityRate >= 1.9) factor += 0.08;
  if (reasons.length >= 3) factor += 0.12;
  else if (reasons.length >= 1) factor += 0.06;
  return Math.max(1, Math.min(1.8, factor));
}

function calibrateMonthlyPremium(baseMonthlyPremium, incomeBasis, coverageFactor = 1, riskProfile = {}) {
  const calibration = normalizePricingCalibration(state.pricingCalibration);
  const baseMonthly = safeNumber(baseMonthlyPremium, 0, 0, 100000000);
  const income = safeNumber(incomeBasis, 0, 0, 100000000);
  const riskBandFactor = pricingBandRiskFactor(riskProfile);
  if (!calibration.applyIncomeFloor || !income) {
    return {
      monthlyPremium: baseMonthly,
      annualPremium: Math.round(baseMonthly * 12),
      incomeBasis: income,
      incomeMinPremium: 0,
      incomeTargetPremium: 0,
      incomeMaxPremium: 0,
      riskBandFactor,
      calibrationApplied: false,
      calibrationNote: income ? "Calibração por renda desativada." : "Renda familiar não informada para calibrar prêmio."
    };
  }

  const scenarioWeight = Math.max(0.55, Math.min(1, safeNumber(coverageFactor, 1, 0.1, 1)));
  const adjustedWeight = scenarioWeight * riskBandFactor;
  const incomeMinPremium = income * (calibration.incomeMinPercent / 100) * adjustedWeight;
  const incomeTargetPremium = income * (calibration.incomeTargetPercent / 100) * adjustedWeight;
  const incomeMaxPremium = income * (calibration.incomeMaxPercent / 100) * adjustedWeight;
  const belowRecommendedBand = baseMonthly < incomeTargetPremium;
  const aboveMarketBand = baseMonthly > incomeMaxPremium;
  const monthlyPremium = belowRecommendedBand ? incomeTargetPremium : baseMonthly;
  const riskNote = riskBandFactor > 1
    ? ` com fator de risco ${formatNumberBR(riskBandFactor, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}x`
    : "";
  return {
    monthlyPremium,
    annualPremium: Math.round(monthlyPremium * 12),
    incomeBasis: income,
    incomeMinPremium,
    incomeTargetPremium,
    incomeMaxPremium,
    riskBandFactor,
    calibrationApplied: belowRecommendedBand,
    calibrationNote: belowRecommendedBand
      ? `Prêmio ajustado para a referência recomendada de ${formatNumberBR(calibration.incomeTargetPercent * adjustedWeight, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% da renda familiar${riskNote}.`
      : aboveMarketBand
        ? `Prêmio técnico acima da referência superior de ${formatNumberBR(calibration.incomeMaxPercent * adjustedWeight, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% da renda familiar; manter somente com justificativa de subscrição.`
        : `Prêmio técnico dentro da banda de ${formatNumberBR(calibration.incomeMinPercent * adjustedWeight, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% a ${formatNumberBR(calibration.incomeMaxPercent * adjustedWeight, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}% da renda familiar${riskNote}.`
  };
}

function calculateClientPricing(client) {
  const children = Array.isArray(client.children) ? client.children.filter(child => child.name || child.birthDate) : [];
  const childAges = children.map(child => ageFromBirthDate(child.birthDate)).filter(age => Number.isFinite(age));
  const youngestChildAge = childAges.length ? Math.min(...childAges) : null;
  const defaultYears = youngestChildAge !== null ? Math.max(5, Math.min(25, 24 - youngestChildAge)) : 10;
  const statedAge = client.age || ageFromBirthDate(client.birthDate);
  const age = statedAge === null || statedAge === "" ? 40 : safeNumber(statedAge, 40, 18, 85);
  const monthlyIncome = safeNumber(client.monthlyIncome, 0, 0, 100000000);
  const spouseMonthlyIncome = safeNumber(client.spouseMonthlyIncome, 0, 0, 100000000);
  const extraMonthlyIncome = safeNumber(client.extraMonthlyIncome, 0, 0, 100000000);
  const deathPensionIncome = safeNumber(client.deathPensionIncome, 0, 0, 100000000);
  const familyMonthlyIncome = monthlyIncome + spouseMonthlyIncome + extraMonthlyIncome;
  const monthlyNeedInput = safeNumber(client.monthlyNeed, 0, 0, 100000000);
  const monthlyNeed = monthlyNeedInput || (familyMonthlyIncome ? familyMonthlyIncome * 0.75 : 0);
  const deathIncomeOffset = Math.min(monthlyNeed, spouseMonthlyIncome + extraMonthlyIncome + deathPensionIncome);
  const netMonthlyDeathNeed = Math.max(0, monthlyNeed - deathIncomeOffset);
  const protectionYearsInput = safeNumber(client.protectionYears, 0, 0, 40);
  const protectionYears = Math.round(protectionYearsInput || defaultYears);
  const debts = safeNumber(client.debts, 0, 0, 10000000000);
  const educationFundInput = safeNumber(client.educationFund, 0, 0, 10000000000);
  const educationFund = educationFundInput || (children.length ? children.length * 120000 : 0);
  const reserve = safeNumber(client.reserve, 0, 0, 10000000000);
  const requestedCoverage = safeNumber(client.coverage, 0, 0, 10000000000);
  const requestedDeathCoverage = clientDeathCoverageFields.reduce((sum, [field]) => {
    return sum + safeNumber(client[field], 0, 0, 10000000000);
  }, 0);
  const incomeReplacement = netMonthlyDeathNeed * 12 * protectionYears;
  const reserveCredit = Math.min(reserve * 0.5, incomeReplacement + debts + educationFund);
  const needCoverage = Math.max(100000, Math.round(incomeReplacement + debts + educationFund - reserveCredit));
  const recommendedCoverage = Math.max(requestedCoverage, requestedDeathCoverage, needCoverage);
  const bmi = calculateBmi(client.weightKg, client.heightCm);
  const actuarialRisk = actuarialPricingProfile(client, age, bmi);
  const familyFactor = 1 + Math.min(0.25, children.length * 0.04 + (client.spouseName ? 0.04 : 0));
  const reserveFactor = reserve >= recommendedCoverage * 0.25 ? 0.92 : 1;
  const profileFactor = /sucessao|patrimonial|planejamento/i.test(client.profile) ? 1.08 : 1;
  const technicalRate = actuarialRisk.technicalRate * familyFactor * reserveFactor * profileFactor;
  const baseAnnualPremium = Math.max(1200, Math.round((recommendedCoverage / 1000) * technicalRate));
  const baseMonthlyPremium = baseAnnualPremium / 12;
  const incomeBasis = pricingIncomeBasis(familyMonthlyIncome, monthlyNeed);
  const calibratedPremium = calibrateMonthlyPremium(baseMonthlyPremium, incomeBasis, 1, actuarialRisk);
  const deathCoverages = clientDeathCoverages(client, recommendedCoverage);
  const coverageComponents = [...deathCoverages, ...clientCoverageComponents(client, recommendedCoverage, monthlyNeed)];
  const coverageComponentsTotal = coverageComponents.reduce((sum, component) => {
    if (component.isDaily) return sum + component.value * 30;
    return sum + component.value;
  }, 0);
  const annualPremium = calibratedPremium.annualPremium;
  const monthlyPremium = calibratedPremium.monthlyPremium;
  const targetMonthlyPremium = safeNumber(client.monthlyPremium, 0, 0, 100000000);

  return {
    age,
    monthlyIncome,
    spouseMonthlyIncome,
    extraMonthlyIncome,
    deathPensionIncome,
    familyMonthlyIncome,
    monthlyNeed,
    netMonthlyDeathNeed,
    deathIncomeOffset,
    protectionYears,
    debts,
    educationFund,
    incomeReplacement,
    reserveCredit,
    needCoverage,
    requestedDeathCoverage,
    recommendedCoverage,
    baseAnnualPremium,
    baseMonthlyPremium,
    annualPremium,
    monthlyPremium,
    targetMonthlyPremium,
    premiumGap: targetMonthlyPremium ? monthlyPremium - targetMonthlyPremium : 0,
    technicalRate,
    incomeBasis: calibratedPremium.incomeBasis,
    incomeMinPremium: calibratedPremium.incomeMinPremium,
    incomeTargetPremium: calibratedPremium.incomeTargetPremium,
    incomeMaxPremium: calibratedPremium.incomeMaxPremium,
    riskBandFactor: calibratedPremium.riskBandFactor,
    calibrationApplied: calibratedPremium.calibrationApplied,
    calibrationNote: calibratedPremium.calibrationNote,
    coverageComponents,
    coverageComponentsTotal,
    bmi,
    healthRisk: actuarialRisk,
    actuarialRisk,
    factors: [
      familyMonthlyIncome ? `Renda familiar considerada: ${formatCurrencyDetailed(familyMonthlyIncome)}.` : "Renda familiar ainda precisa ser validada.",
      monthlyNeed ? `Necessidade mensal familiar considerada: ${formatCurrencyDetailed(monthlyNeed)}.` : "Necessidade mensal familiar ainda precisa ser validada.",
      deathIncomeOffset ? `Rendas preservadas no cenário de morte abatidas da necessidade: ${formatCurrencyDetailed(deathIncomeOffset)} por mes.` : "Sem renda de conjuge, extra ou previdencia informada para abatimento no cenário de morte.",
      calibratedPremium.incomeBasis ? `Banda por renda familiar: mínimo ${formatCurrencyDetailed(calibratedPremium.incomeMinPremium)}, recomendado ${formatCurrencyDetailed(calibratedPremium.incomeTargetPremium)} e referência superior ${formatCurrencyDetailed(calibratedPremium.incomeMaxPremium)} por mes.` : "Sem renda familiar para calibracao comercial do premio.",
      calibratedPremium.calibrationApplied ? `Premio tecnico original ${formatCurrencyDetailed(baseMonthlyPremium)} ajustado para ${formatCurrencyDetailed(monthlyPremium)} por mes.` : `Premio tecnico mantido em ${formatCurrencyDetailed(monthlyPremium)} por mes.`,
      bmi.value ? `IMC calculado: ${formatNumberBR(bmi.value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (${bmi.label}).` : "Peso e altura nao informados para calculo de IMC.",
      `Taxa biométrica aproximada: morte ${formatNumberBR(actuarialRisk.mortalityRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}, morbidez ${formatNumberBR(actuarialRisk.morbidityRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} e invalidez ${formatNumberBR(actuarialRisk.disabilityRate, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} por mil.`,
      actuarialRisk.reasons.length ? `Fator de subscrição aplicado por ${actuarialRisk.reasons.join(", ")}.` : "Sem carga adicional de subscrição por IMC, saúde, profissão, esportes ou estilo de vida informado.",
      `Horizonte de protecao: ${protectionYears} anos.`,
      children.length ? `Dependentes considerados no calculo: ${children.length}.` : "Sem dependentes estruturados no cadastro.",
      debts ? `Dividas e obrigacoes adicionadas: ${formatCurrency(debts)}.` : "Sem dividas informadas.",
      educationFund ? `Reserva de educacao considerada: ${formatCurrency(educationFund)}.` : "Reserva de educacao nao informada.",
      reserveCredit ? `Abatimento tecnico por reserva existente: ${formatCurrency(reserveCredit)}.` : "Sem abatimento por reserva existente."
    ]
  };
}

function calculateProtectionScore(client, pricing) {
  const currentCoverage = safeNumber(client.coverage, 0, 0, 10000000000);
  const recommendedCoverage = Math.max(1, safeNumber(pricing.recommendedCoverage, 1, 1, 10000000000));
  const reserveCredit = safeNumber(pricing.reserveCredit, 0, 0, recommendedCoverage);
  const coverageRatio = Math.min(1, currentCoverage / recommendedCoverage);
  const reserveRatio = Math.min(1, reserveCredit / recommendedCoverage);
  const score = Math.max(0, Math.min(100, Math.round(coverageRatio * 85 + reserveRatio * 15)));
  const gap = Math.max(0, recommendedCoverage - currentCoverage);
  const coveredPercent = Math.min(100, Math.round(coverageRatio * 100));
  const risk = score >= 75 ? "Baixo" : score >= 45 ? "Médio" : "Alto";
  return {
    score,
    risk,
    currentCoverage,
    recommendedCoverage,
    reserveCredit,
    gap,
    coveredPercent
  };
}

function proposalScenarioRows(pricing) {
  const recommendedCoverage = Math.max(100000, safeNumber(pricing.recommendedCoverage, 100000, 100000, 10000000000));
  const technicalRate = safeNumber(pricing.technicalRate, 2.4, 0.1, 100);
  const scenarios = [
    ["Essencial", 0.4, "Entrada para reduzir a maior lacuna de proteção."],
    ["Recomendado", 0.7, "Equilíbrio entre proteção familiar e esforço mensal."],
    ["Ideal", 1, "Cobertura integral da necessidade calculada."]
  ];
  return scenarios.map(([name, factor, note]) => {
    const coverage = Math.round(recommendedCoverage * factor);
    const baseAnnualPremium = Math.max(1200, Math.round((coverage / 1000) * technicalRate));
    const calibratedPremium = calibrateMonthlyPremium(baseAnnualPremium / 12, pricing.incomeBasis, factor, pricing.actuarialRisk);
    return {
      name,
      coverage,
      monthlyPremium: calibratedPremium.monthlyPremium,
      annualPremium: calibratedPremium.annualPremium,
      note
    };
  });
}

function renderProtectionScore(score) {
  const currentWidth = Math.max(2, Math.min(100, score.coveredPercent));
  return `
    <section class="proposal-score-section">
      <div class="proposal-score-card">
        <span>Índice de Proteção Familiar</span>
        <strong>${score.score}/100</strong>
        <small>Risco ${safeText(score.risk)}</small>
      </div>
      <div class="protection-bars" aria-label="Comparativo de proteção atual e necessária">
        <div>
          <span>Proteção atual</span>
          <strong>${formatCurrency(score.currentCoverage)}</strong>
          <div class="protection-track"><i style="width: ${currentWidth}%"></i></div>
        </div>
        <div>
          <span>Proteção necessária</span>
          <strong>${formatCurrency(score.recommendedCoverage)}</strong>
          <div class="protection-track ideal"><i style="width: 100%"></i></div>
        </div>
      </div>
    </section>
  `;
}

function renderCalculationExplanation(client, pricing, score) {
  const monthlyNeed = safeNumber(pricing.monthlyNeed, 0, 0, 100000000);
  const incomeReplacement = safeNumber(pricing.incomeReplacement, 0, 0, 10000000000);
  return `
    <section class="proposal-calculation">
      <h4>Como chegamos ao capital recomendado</h4>
      <div class="calculation-flow">
        <div><span>Renda familiar</span><strong>${pricing.familyMonthlyIncome ? formatCurrencyDetailed(pricing.familyMonthlyIncome) : "A validar"}</strong></div>
        <div><span>Necessidade mensal</span><strong>${monthlyNeed ? formatCurrencyDetailed(monthlyNeed) : "A validar"}</strong></div>
        <div><span>Rendas preservadas</span><strong>-${formatCurrencyDetailed(pricing.deathIncomeOffset || 0)}</strong></div>
        <div><span>Necessidade líquida morte</span><strong>${formatCurrencyDetailed(pricing.netMonthlyDeathNeed || monthlyNeed)}</strong></div>
        <div><span>Meses por ano</span><strong>12</strong></div>
        <div><span>Horizonte</span><strong>${pricing.protectionYears} anos</strong></div>
        <div><span>Reposição de renda</span><strong>${formatCurrency(incomeReplacement)}</strong></div>
        <div><span>Dívidas e obrigações</span><strong>${formatCurrency(pricing.debts)}</strong></div>
        <div><span>Educação dos dependentes</span><strong>${formatCurrency(pricing.educationFund)}</strong></div>
        <div><span>Abatimento da reserva</span><strong>-${formatCurrency(pricing.reserveCredit)}</strong></div>
        <div class="calculation-total"><span>Capital recomendado</span><strong>${formatCurrency(pricing.recommendedCoverage)}</strong></div>
      </div>
      <p class="muted">Cobertura atual informada: ${formatCurrency(score.currentCoverage)}. Déficit estimado: ${formatCurrency(score.gap)}.</p>
      <p class="muted">IMC: ${pricing.bmi?.value ? `${formatNumberBR(pricing.bmi.value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (${safeText(pricing.bmi.label)})` : "não informado"}.</p>
      <p class="muted">Precificação: ${safeText(pricing.calibrationNote, 240)} ${pricing.baseMonthlyPremium && pricing.baseMonthlyPremium !== pricing.monthlyPremium ? `Base técnica original: ${formatCurrencyDetailed(pricing.baseMonthlyPremium)} por mês.` : ""}</p>
    </section>
  `;
}

function renderProposalScenarios(pricing) {
  const rows = proposalScenarioRows(pricing);
  return `
    <section>
      <h4>Cenários de contratação</h4>
      <div class="proposal-scenario-table">
        <table>
          <thead>
            <tr>
              <th>Cenário</th>
              <th>Capital</th>
              <th>Mensalidade estimada</th>
              <th>Uso sugerido</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(row => `
              <tr>
                <td>${safeText(row.name)}</td>
                <td class="money-cell">${formatCurrency(row.coverage)}</td>
                <td class="money-cell">${formatCurrencyDetailed(row.monthlyPremium)}</td>
                <td>${safeText(row.note, 220)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function proposalPersonalizedRecommendations(client, pricing, score) {
  const recommendations = [];
  const coveredPercent = score.coveredPercent;
  const gap = score.gap;
  recommendations.push(`A proteção atual cobre aproximadamente ${coveredPercent}% da necessidade financeira estimada.`);
  if (gap > 0) {
    recommendations.push(`Há um déficit aproximado de ${formatCurrency(gap)} em relação ao capital recomendado.`);
  } else {
    recommendations.push("A cobertura informada já alcança a necessidade estimada; vale revisar carências, exclusões e custo-benefício.");
  }
  if (pricing.targetMonthlyPremium && pricing.monthlyPremium > pricing.targetMonthlyPremium) {
    recommendations.push(`O prêmio ideal está acima do alvo mensal em ${formatCurrencyDetailed(pricing.monthlyPremium - pricing.targetMonthlyPremium)}; apresente também os cenários essencial e recomendado.`);
  } else if (pricing.targetMonthlyPremium) {
    recommendations.push("O prêmio estimado está dentro do alvo informado, favorecendo avanço para validação de DPS e subscrição.");
  }
  if (client.spouseName || Number(client.dependents) || (Array.isArray(client.children) && client.children.length)) {
    recommendations.push("Como há composição familiar informada, priorize coberturas que protejam renda, educação e sucessão patrimonial.");
  }
  if (pricing.reserveCredit) {
    recommendations.push(`Foi considerado abatimento técnico de ${formatCurrency(pricing.reserveCredit)} pela reserva existente; confirme liquidez, titularidade e disponibilidade desses recursos.`);
  }
  return recommendations;
}

function renderProposalRecommendations(client, pricing, score) {
  const recommendations = proposalPersonalizedRecommendations(client, pricing, score);
  return `
    <section>
      <h4>Recomendações personalizadas</h4>
      <ul class="proposal-recommendations">
        ${recommendations.map(item => `<li>${safeText(item, 320)}</li>`).join("")}
      </ul>
    </section>
  `;
}

function proposalPlanningIncome(pricing) {
  const monthlyIncome = safeNumber(pricing.monthlyIncome, 0, 0, 100000000);
  return monthlyIncome || (pricing.monthlyNeed ? pricing.monthlyNeed / 0.7 : 0);
}

function renderProposalCover(client, referenceInsurer) {
  const year = new Date().getFullYear();
  return `
    <section class="proposal-page proposal-cover">
      <div class="proposal-cover-brand">
        <img src="assets/logo-seguroweb.png" alt="SeguroWeb">
        <span>${year}</span>
      </div>
      <div class="proposal-cover-content">
        <p class="eyebrow">Proposta personalizada</p>
        <h1>Planejamento financeiro sustentável</h1>
        <p>Proposta de seguro estruturada para proteger as necessidades de hoje, os imprevistos e os objetivos do amanhã.</p>
        <dl>
          <div><dt>Cliente</dt><dd>${safeText(client.name, 160)}</dd></div>
          <div><dt>Seguradora de referência</dt><dd>${safeText(referenceInsurer.name, 180)}</dd></div>
        </dl>
      </div>
      <div class="proposal-cover-mark" aria-hidden="true"></div>
    </section>
  `;
}

function renderIncomeAllocation(pricing) {
  const income = proposalPlanningIncome(pricing);
  const present = income * 0.7;
  const future = income * 0.2;
  const unexpected = income * 0.1;
  return `
    <section class="proposal-page proposal-allocation">
      <div>
        <h2>Presente, imprevistos e futuro</h2>
        <p class="muted">Renda líquida considerada: ${income ? formatCurrencyDetailed(income) : "A validar"}</p>
      </div>
      <div class="allocation-layout">
        <div class="allocation-pie" aria-label="Distribuição sugerida de renda">
          <span class="pie-label present">${formatCurrencyDetailed(present)}</span>
          <span class="pie-label future">${formatCurrencyDetailed(future)}</span>
          <span class="pie-label unexpected">${formatCurrencyDetailed(unexpected)}</span>
        </div>
        <div class="allocation-legend">
          <div><i class="present"></i><strong>Presente</strong><span>70% para padrão de vida e compromissos atuais.</span></div>
          <div><i class="future"></i><strong>Futuro</strong><span>20% para sonhos, reservas e educação.</span></div>
          <div><i class="unexpected"></i><strong>Imprevistos</strong><span>10% para riscos que exigem liquidez e proteção.</span></div>
        </div>
      </div>
    </section>
  `;
}

function renderPlanningPyramid() {
  return `
    <section class="proposal-page proposal-pyramid-page">
      <h2>O que normalmente falta em um bom planejamento financeiro</h2>
      <div class="planning-pyramid incomplete">
        <div><span>Legado familiar</span></div>
        <div><span>Reservas, padrão de vida, educação e sonhos</span></div>
        <div><span>Sua saúde e força de trabalho</span></div>
      </div>
    </section>
    <section class="proposal-page proposal-pyramid-page">
      <h2>Um planejamento completo inclui proteção financeira</h2>
      <div class="planning-pyramid complete">
        <div><span>Legado familiar</span><b></b></div>
        <div><span>Reservas, padrão de vida, educação e sonhos</span><b></b></div>
        <div><span>Proteção financeira</span></div>
        <div><span>Sua saúde e força de trabalho</span></div>
      </div>
    </section>
  `;
}

function renderVidaRisks() {
  const risks = [
    ["V", "Viver muito"],
    ["I", "Invalidez"],
    ["D", "Doenças graves"],
    ["A", "Ausência prematura"],
    ["S", "Sucessão"]
  ];
  return `
    <section class="proposal-page proposal-risks-page">
      <h2>Os riscos que você corre todos os dias</h2>
      <div class="vida-list">
        ${risks.map(([letter, label]) => `<div><strong>${letter}</strong><span>${safeText(label)}</span></div>`).join("")}
      </div>
    </section>
  `;
}

function renderNeedsMatrix(pricing, score) {
  const monthlyNeed = safeNumber(pricing.monthlyNeed, 0, 0, 100000000);
  const monthlyIncome = proposalPlanningIncome(pricing);
  const preservedIncome = safeNumber(pricing.spouseMonthlyIncome, 0, 0, 100000000)
    + safeNumber(pricing.extraMonthlyIncome, 0, 0, 100000000)
    + safeNumber(pricing.deathPensionIncome, 0, 0, 100000000);
  const debtsMonthly = pricing.debts ? Math.round(pricing.debts / 60) : 0;
  const educationMonthly = pricing.educationFund ? Math.round(pricing.educationFund / Math.max(12, pricing.protectionYears * 12)) : 0;
  const installments = Math.max(0, Math.round(monthlyNeed * 0.03));
  const todayNeed = monthlyNeed + debtsMonthly + educationMonthly + installments;
  const deathNeed = Math.max(0, todayNeed - preservedIncome);
  const disabilityNeed = Math.round(todayNeed * 1.25);
  const diseaseNeed = Math.round(todayNeed * 0.95);
  const diseaseCapital = Math.max(Math.round(pricing.recommendedCoverage * 0.18), diseaseNeed * 18);
  const rows = [
    ["Dia a dia", monthlyNeed, Math.max(0, monthlyNeed * 0.8), Math.round(monthlyNeed * 1.25), Math.round(monthlyNeed * 0.65)],
    ["Financ. imóvel", debtsMonthly, debtsMonthly, debtsMonthly, Math.round(debtsMonthly * 0.5)],
    ["Educação", educationMonthly, educationMonthly, educationMonthly, 0],
    ["Parcelados", installments, installments, installments, installments]
  ];
  return `
    <section class="proposal-page proposal-needs-page">
      <h2>Matriz de necessidade financeira</h2>
      <div class="needs-table-wrap">
        <table class="needs-table">
          <thead>
            <tr>
              <th></th>
              <th>Hoje</th>
              <th>Falecimento</th>
              <th>Invalidez</th>
              <th>Doença</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(row => `
              <tr>
                <th>${safeText(row[0])}</th>
                <td>${formatCurrencyDetailed(row[1])}</td>
                <td>${formatCurrencyDetailed(row[2])}</td>
                <td>${formatCurrencyDetailed(row[3])}</td>
                <td>${formatCurrencyDetailed(row[4])}</td>
              </tr>
            `).join("")}
            <tr class="needs-emphasis">
              <th>Total necessidade mensal</th>
              <td>${formatCurrencyDetailed(todayNeed)}</td>
              <td>${formatCurrencyDetailed(deathNeed)}</td>
              <td>${formatCurrencyDetailed(disabilityNeed)}</td>
              <td>${formatCurrencyDetailed(diseaseNeed)}</td>
            </tr>
            <tr>
              <th>Renda preservada</th>
              <td>${formatCurrencyDetailed(monthlyIncome)}</td>
              <td>-${formatCurrencyDetailed(preservedIncome)}</td>
              <td>-${formatCurrencyDetailed(preservedIncome)}</td>
              <td>-${formatCurrencyDetailed(preservedIncome)}</td>
            </tr>
            <tr>
              <th>Reserva financeira</th>
              <td>${formatCurrency(score.reserveCredit)}</td>
              <td>${formatCurrency(score.reserveCredit)}</td>
              <td>${formatCurrency(score.reserveCredit)}</td>
              <td>${formatCurrency(score.reserveCredit)}</td>
            </tr>
            <tr class="needs-total">
              <th>Capital segurado necessário</th>
              <td>${formatCurrency(score.gap)}</td>
              <td>${formatCurrency(pricing.recommendedCoverage)}</td>
              <td>${formatCurrency(Math.round(pricing.recommendedCoverage * 1.15))}</td>
              <td>${formatCurrency(diseaseCapital)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="muted">Matriz estimativa para conversa comercial. A contratação depende de subscrição, DPS, regras da seguradora e validação das condições gerais.</p>
    </section>
  `;
}

function renderCoverageOverview(pricing) {
  const baseCapital = Math.max(100000, safeNumber(pricing.recommendedCoverage, 100000, 100000, 10000000000));
  const monthlyPremium = safeNumber(pricing.monthlyPremium, 100, 0, 100000000);
  const components = Array.isArray(pricing.coverageComponents) ? pricing.coverageComponents : [];
  const componentTotal = components.reduce((sum, component) => {
    return sum + (component.isDaily ? component.value * 30 : component.value);
  }, 0) || baseCapital;
  const lifePremium = monthlyPremium * 0.42;
  const remainingPremium = Math.max(0, monthlyPremium - lifePremium);
  const coverages = [
    ["Vida total", baseCapital, "Inventário e sucessão", lifePremium],
    ...components.map(component => {
      const capital = component.isDaily ? component.value * 30 : component.value;
      const share = componentTotal ? capital / componentTotal : 0;
      return [
        component.isDaily ? `${component.label} (${formatCurrencyDetailed(component.value)}/dia)` : component.label,
        capital,
        component.purpose,
        remainingPremium * share
      ];
    })
  ];
  const totalMonthly = coverages.reduce((sum, item) => sum + item[3], 0);
  return `
    <section class="proposal-page proposal-coverages-page">
      <h2>Conheça suas coberturas sugeridas</h2>
      <div class="coverage-layout">
        <div class="coverage-list">
          ${coverages.map((coverage, index) => `
            <div style="--coverage-color: var(--coverage-${index + 1});">
              <strong>${safeText(coverage[0], 120)}</strong>
              <span>${formatCurrency(coverage[1])}</span>
            </div>
          `).join("")}
        </div>
        <div class="coverage-benefits">
          ${coverages.slice(0, 4).map(coverage => `<span>${safeText(coverage[2], 120)}</span>`).join("")}
        </div>
      </div>
    </section>
    <section class="proposal-page proposal-coverages-page proposal-coverages-table-page">
      <h2>Resumo de capitais e prêmios</h2>
      <div class="proposal-scenario-table coverage-table">
        <table>
          <thead>
            <tr>
              <th>Cobertura</th>
              <th>Capital sugerido</th>
              <th>Prêmio mensal estimado</th>
              <th>Prêmio anual estimado</th>
            </tr>
          </thead>
          <tbody>
            ${coverages.map(coverage => `
              <tr>
                <td>${safeText(coverage[0], 120)}</td>
                <td class="money-cell">${formatCurrency(coverage[1])}</td>
                <td class="money-cell">${formatCurrencyDetailed(coverage[3])}</td>
                <td class="money-cell">${formatCurrencyDetailed(coverage[3] * 12)}</td>
              </tr>
            `).join("")}
            <tr class="coverage-total">
              <td>Total estimado</td>
              <td></td>
              <td class="money-cell">${formatCurrencyDetailed(totalMonthly)}</td>
              <td class="money-cell">${formatCurrencyDetailed(totalMonthly * 12)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="muted">Valores estimativos para estruturação da conversa. A seguradora poderá alterar capitais, coberturas e prêmios após análise técnica.</p>
    </section>
  `;
}

function renderProposalExecutiveDeck(client, pricing, score, referenceInsurer) {
  return [
    renderProposalCover(client, referenceInsurer),
    renderIncomeAllocation(pricing),
    renderPlanningPyramid(),
    renderVidaRisks(),
    renderNeedsMatrix(pricing, score),
    renderCoverageOverview(pricing)
  ].join("");
}

function clientHasIncompleteRegistration(client) {
  const requiredFields = [
    client.name,
    client.document,
    client.birthDate || client.age,
    client.gender,
    client.phone || client.email,
    client.profile,
    client.monthlyIncome,
    client.monthlyNeed,
    client.coverage || client.monthlyPremium,
    client.notes
  ];
  return requiredFields.some(value => {
    if (typeof value === "number") return value <= 0;
    return !plainText(value, 120);
  });
}

function renderCrmDashboard() {
  const clients = state.clients || [];
  const total = clients.length;
  const genderCounts = clients.reduce((counts, client) => {
    const gender = searchText(client.gender);
    if (gender.includes("fem")) counts.feminino += 1;
    else if (gender.includes("masc")) counts.masculino += 1;
    else counts.outroNaoInformado += 1;
    return counts;
  }, { feminino: 0, masculino: 0, outroNaoInformado: 0 });
  const incomplete = clients.filter(clientHasIncompleteRegistration).length;
  const missingContact = clients.filter(client => !client.phone && !client.email).length;
  const birthdaysToday = clients.filter(client => isBirthdayToday(client.birthDate)).length;
  const completionRate = total ? Math.round(((total - incomplete) / total) * 100) : 0;

  const totalElement = document.querySelector("#crm-total-clients");
  const totalNote = document.querySelector("#crm-total-note");
  const genderSummary = document.querySelector("#crm-gender-summary");
  const genderNote = document.querySelector("#crm-gender-note");
  const incompleteElement = document.querySelector("#crm-incomplete-clients");
  const incompleteNote = document.querySelector("#crm-incomplete-note");
  const missingContactElement = document.querySelector("#crm-missing-contact");
  const birthdayNote = document.querySelector("#crm-birthday-note");

  if (totalElement) totalElement.textContent = String(total);
  if (totalNote) totalNote.textContent = total === 1 ? "1 cliente na carteira" : `${total} clientes na carteira`;
  if (genderSummary) genderSummary.textContent = `F ${genderCounts.feminino} / M ${genderCounts.masculino}`;
  if (genderNote) genderNote.textContent = `Outro/NI ${genderCounts.outroNaoInformado}`;
  if (incompleteElement) incompleteElement.textContent = String(incomplete);
  if (incompleteNote) incompleteNote.textContent = `${completionRate}% com dados essenciais`;
  if (missingContactElement) missingContactElement.textContent = String(missingContact);
  if (birthdayNote) birthdayNote.textContent = birthdaysToday === 1 ? "1 aniversariante hoje" : `${birthdaysToday} aniversariantes hoje`;
}

function renderClients() {
  const table = document.querySelector("#clients-table");
  if (!table) return;
  renderCrmDashboard();
  renderCrmClientPicker();

  const filteredClients = sortedCrmClients();

  table.innerHTML = filteredClients.map(client => `
    ${(() => {
      const childrenSummary = formatChildren(client.children, client.dependents);
      const pricing = calculateClientPricing(client);
      const capitalLabel = pricing.recommendedCoverage
        ? formatCurrency(pricing.recommendedCoverage)
        : client.coverage ? formatCurrency(client.coverage) : "A definir";
      return `
    <tr>
      <td data-label="Cliente" class="client-cell">
        <strong>${safeText(client.name)}</strong><br>
        <span class="muted">${safeText(client.email || client.phone || "Contato pendente")}</span><br>
        <span class="muted">${safeText([
          client.birthDate ? `Nasc. ${formatDateBR(client.birthDate)}` : "",
          client.spouseName ? `Conjuge: ${client.spouseName}` : "",
          childrenSummary ? `Dependentes: ${childrenSummary}` : ""
        ].filter(Boolean).join(" Â· ") || "Dados familiares pendentes", 260)}</span>
      </td>
      <td data-label="Documento">${safeText(client.document || "A validar")}</td>
      <td data-label="Perfil">${safeText(client.profile)}</td>
      <td data-label="Premio alvo" class="money-cell">${client.monthlyPremium ? formatCurrencyDetailed(client.monthlyPremium) : "A definir"}</td>
      <td data-label="Capital recomendado" class="money-cell">${capitalLabel}</td>
      <td data-label="Status"><span class="badge neutral">${safeText(client.status)}</span></td>
      <td data-label="Acoes">
        <div class="row-actions">
          <button class="secondary-button edit-client" type="button" data-client-id="${safeText(client.id)}">Editar</button>
          <button class="secondary-button use-client" type="button" data-client-id="${safeText(client.id)}">Analisar</button>
          <button class="secondary-button proposal-client" type="button" data-client-id="${safeText(client.id)}">Proposta</button>
          <button class="secondary-button danger-button delete-client" type="button" data-client-id="${safeText(client.id)}">Excluir</button>
        </div>
      </td>
    </tr>
      `;
    })()}
  `).join("") || `
    <tr>
      <td colspan="7" class="muted">Nenhum cliente encontrado para a busca atual.</td>
    </tr>
  `;

  if (!state.selectedClient && state.clients.length) {
    state.selectedClient = state.clients[0];
  }
}

function renderCrmClientPicker() {
  const picker = document.querySelector("#crm-client-picker");
  if (!picker) return;
  const currentValue = picker.value || state.selectedClient?.id || "";
  const sortedClients = sortedCrmClients();
  const query = searchText(state.search).trim();
  picker.innerHTML = `
    <option value="">${query ? "Resultados da busca" : "Buscar ou selecionar um cliente"}</option>
    ${sortedClients.map(client => `
      <option value="${safeText(client.id, 80)}">${safeText(client.name, 120)}${client.document ? ` - ${safeText(client.document, 40)}` : ""}</option>
    `).join("")}
  `;
  picker.value = sortedClients.some(client => client.id === currentValue) ? currentValue : "";
}

function sortedCrmClients() {
  const query = searchText(state.search).trim();
  const source = query
    ? state.clients.filter(client => clientMatchesQuery(client, query))
    : state.clients;
  return [...source].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

function loadClientIntoCrm(client, options = {}) {
  if (!client) return;
  state.selectedClient = client;
  fillClientForm(client, { scroll: options.scroll !== false });
  safeRenderClientProposal(client);
  if (options.toast !== false) showToast("Cliente carregado no cadastro.");
}

function navigateCrmClient(direction = 1) {
  const clients = sortedCrmClients();
  if (!clients.length) {
    showToast(state.search ? "Nenhum cliente encontrado para a busca atual." : "Nenhum cliente na carteira.");
    return;
  }
  const currentId = document.querySelector("#crm-client-picker")?.value || state.selectedClient?.id || "";
  const currentIndex = clients.findIndex(client => client.id === currentId);
  const nextIndex = currentIndex >= 0
    ? (currentIndex + direction + clients.length) % clients.length
    : direction >= 0 ? 0 : clients.length - 1;
  loadClientIntoCrm(clients[nextIndex], { scroll: false });
}

function renderBirthdayReport() {
  const list = document.querySelector("#birthday-list");
  const dateBadge = document.querySelector("#birthday-date");
  if (!list) return;

  if (dateBadge) dateBadge.textContent = formatBirthdayDate();

  const birthdays = state.clients
    .filter(client => isBirthdayToday(client.birthDate))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  list.innerHTML = birthdays.map(client => {
    const age = ageFromBirthDate(client.birthDate);
    const whatsappLink = birthdayActionLink(client, "whatsapp");
    const emailLink = birthdayActionLink(client, "email");
    return `
      <article class="birthday-card">
        <div>
          <strong>${safeText(client.name)}</strong>
          <p class="muted">${age !== null ? `${age} anos hoje` : "Idade a validar"} Â· ${safeText(client.profile || "Perfil nao informado")}</p>
          <p class="muted">${safeText([client.phone || "Telefone pendente", client.email || "E-mail pendente"].join(" Â· "))}</p>
        </div>
        <div class="birthday-actions">
          ${whatsappLink
            ? `<a class="secondary-button" href="${safeText(whatsappLink, 500)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`
            : `<button class="secondary-button" type="button" disabled>WhatsApp</button>`}
          ${emailLink
            ? `<a class="secondary-button" href="${safeText(emailLink, 900)}" target="_blank" rel="noopener noreferrer">E-mail</a>`
            : `<button class="secondary-button" type="button" disabled>E-mail</button>`}
        </div>
      </article>
    `;
  }).join("") || `
    <div class="empty-state">
      <strong>Nenhum aniversariante hoje.</strong>
      <p class="muted">Cadastre a data de nascimento dos clientes para ativar este relatorio automaticamente.</p>
    </div>
  `;
  sanitizeRenderedContent(list);
}

function agendaDate(value = state.agendaFocusDate) {
  const date = value instanceof Date ? value : new Date(`${value || new Date().toISOString().slice(0, 10)}T00:00:00`);
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function inputDate(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function inputTime(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(11, 16);
}

function agendaDateTime(date, time) {
  return `${date}T${time || "09:00"}:00`;
}

function agendaDayKey(value) {
  return String(value || "").slice(0, 10);
}

function agendaEventDate(event) {
  return new Date(event.scheduledAt || event.scheduled_at || Date.now());
}

function agendaStatusLabel(status) {
  return {
    pendente: "Pendente",
    realizado: "Realizado",
    cancelado: "Cancelado",
    nao_realizado: "Nao realizado"
  }[status] || "Pendente";
}

function agendaResultLabel(result) {
  return {
    pendente: "Resultado pendente",
    venda: "Venda fechada",
    nao_venda: "Nao fechou",
    neutro: "Neutro"
  }[result] || "Resultado pendente";
}

function normalizeAgendaEvent(event = {}) {
  return {
    id: plainText(event.id, 120) || `AGE-${Date.now()}`,
    clientId: plainText(event.clientId, 120),
    clientName: plainText(event.clientName, 160) || "Tempo reservado",
    scheduledAt: plainText(event.scheduledAt, 80) || new Date().toISOString(),
    contactType: plainText(event.contactType, 40) || "telefone",
    product: plainText(event.product, 120),
    durationMinutes: safeNumber(event.durationMinutes, 30, 15, 240),
    notes: plainText(event.notes, 1200),
    status: plainText(event.status, 40) || "pendente",
    result: plainText(event.result, 40) || "pendente",
    cancellationReason: plainText(event.cancellationReason, 500),
    noShowReason: plainText(event.noShowReason, 500),
    completedAt: plainText(event.completedAt, 80),
    actualDurationMinutes: safeNumber(event.actualDurationMinutes, 0, 0, 240),
    resultNotes: plainText(event.resultNotes, 1500),
    proposalValue: safeNumber(event.proposalValue, 0, 0, 1000000000),
    estimatedCommission: safeNumber(event.estimatedCommission, 0, 0, 1000000000),
    followUpDate: plainText(event.followUpDate, 80),
    recurrence: plainText(event.recurrence, 40) || "none",
    recurrenceUntil: plainText(event.recurrenceUntil, 80),
    createdAt: plainText(event.createdAt, 80),
    updatedAt: plainText(event.updatedAt, 80)
  };
}

function filteredAgendaEvents(events = state.agendaEvents) {
  return events
    .filter(event => state.agendaStatusFilter === "todos" || event.status === state.agendaStatusFilter)
    .filter(event => {
      const query = searchText(state.search);
      if (!query) return true;
      return searchText([event.clientName, event.product, event.contactType, event.notes, event.resultNotes].join(" ")).includes(query);
    })
    .sort((a, b) => agendaEventDate(a) - agendaEventDate(b));
}

function agendaEventsForDay(dayKey, events = filteredAgendaEvents()) {
  return events.filter(event => agendaDayKey(event.scheduledAt) === dayKey);
}

function agendaEventsForRange(startDate, endDate, events = filteredAgendaEvents()) {
  const start = agendaDate(startDate);
  start.setHours(0, 0, 0, 0);
  const end = agendaDate(endDate);
  end.setHours(23, 59, 59, 999);
  return events.filter(event => {
    const date = agendaEventDate(event);
    return date >= start && date <= end;
  });
}

function agendaStats(events = state.agendaEvents) {
  const total = events.length;
  const realized = events.filter(event => event.status === "realizado").length;
  const pending = events.filter(event => event.status === "pendente").length;
  const canceled = events.filter(event => event.status === "cancelado").length;
  const sales = events.filter(event => event.result === "venda");
  const followUps = events.filter(event => event.followUpDate).length;
  const proposalValue = sales.reduce((sum, event) => sum + event.proposalValue, 0);
  const commission = sales.reduce((sum, event) => sum + event.estimatedCommission, 0);
  return {
    total,
    realized,
    pending,
    canceled,
    sales: sales.length,
    closeRate: realized ? Math.round((sales.length / realized) * 1000) / 10 : 0,
    followUps,
    proposalValue,
    commission
  };
}

function renderAgendaDashboard() {
  const focus = agendaDate();
  const month = focus.getMonth();
  const year = focus.getFullYear();
  const monthEvents = state.agendaEvents.filter(event => {
    const date = agendaEventDate(event);
    return date.getMonth() === month && date.getFullYear() === year;
  });
  const stats = agendaStats(monthEvents);
  const monthLabel = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(focus);
  document.querySelector("#agenda-total").textContent = String(stats.total);
  document.querySelector("#agenda-period-label").textContent = monthLabel;
  document.querySelector("#agenda-realized").textContent = String(stats.realized);
  document.querySelector("#agenda-realized-note").textContent = `${stats.pending} pendentes Â· ${stats.canceled} cancelados`;
  document.querySelector("#agenda-close-rate").textContent = `${formatNumberBR(stats.closeRate, { maximumFractionDigits: 1 })}%`;
  document.querySelector("#agenda-sales-note").textContent = stats.sales === 1 ? "1 venda" : `${stats.sales} vendas`;
  document.querySelector("#agenda-sales-value").textContent = formatCurrency(stats.proposalValue);
  document.querySelector("#agenda-commission-note").textContent = `Comissao estimada ${formatCurrency(stats.commission)}`;
}

function renderAgendaClientOptions() {
  const select = document.querySelector("#agenda-client");
  if (!select) return;
  const current = select.value;
  select.innerHTML = `
    <option value="">Selecione um cliente do CRM</option>
    ${state.clients.map(client => `<option value="${safeText(client.id)}">${safeText(client.name, 140)}</option>`).join("")}
  `;
  select.value = current;
}

function suggestedAgendaSlots(dateValue = state.agendaFocusDate, duration = 30) {
  const busy = agendaEventsForDay(dateValue, state.agendaEvents).filter(event => event.status !== "cancelado");
  const baseSlots = ["08:00", "09:00", "10:30", "14:00", "15:30", "16:30"];
  return baseSlots.filter(time => {
    const start = new Date(agendaDateTime(dateValue, time)).getTime();
    const end = start + duration * 60000;
    return !busy.some(event => {
      const eventStart = agendaEventDate(event).getTime();
      const eventEnd = eventStart + event.durationMinutes * 60000;
      return start < eventEnd && end > eventStart;
    });
  }).slice(0, 5);
}

function renderAgendaSuggestions() {
  const form = document.querySelector("#agenda-form");
  const container = document.querySelector("#agenda-suggestions");
  if (!form || !container) return;
  const dateValue = form.elements.date.value || state.agendaFocusDate;
  const duration = Number(form.elements.durationMinutes.value || 30);
  const slots = suggestedAgendaSlots(dateValue, duration);
  container.innerHTML = `
    <span>Horarios sugeridos</span>
    <div>
      ${slots.map(time => `<button class="secondary-button agenda-slot" type="button" data-time="${time}">${time}</button>`).join("") || `<small class="muted">Sem horario livre neste dia.</small>`}
    </div>
  `;
}

function renderAgendaList(events, title = "", options = {}) {
  const list = document.querySelector("#agenda-list");
  if (!list) return;
  const showDate = Boolean(options.showDate);
  list.innerHTML = `
    ${title ? `<div class="agenda-list-title">${title}</div>` : ""}
    ${events.map(event => {
      const date = agendaEventDate(event);
      const time = inputTime(date);
      const end = inputTime(new Date(date.getTime() + event.durationMinutes * 60000));
      const dateLabel = new Intl.DateTimeFormat("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" }).format(date);
      return `
        <article class="agenda-card status-${safeText(event.status)}">
          <div class="agenda-time">
            ${showDate ? `<span>${safeText(dateLabel)}</span>` : ""}
            <strong>${safeText(time)}-${safeText(end)}</strong>
            <span>${event.durationMinutes} min</span>
          </div>
          <div>
            <h3>${safeText(event.clientName, 160)}</h3>
            <p class="muted">${safeText(event.product || "Produto a definir", 140)} Â· ${safeText(event.contactType)} Â· ${safeText(agendaStatusLabel(event.status))}</p>
            <p>${safeText(event.notes || event.resultNotes || "Sem notas adicionais.", 360)}</p>
            ${event.result !== "pendente" ? `<small class="muted">${safeText(agendaResultLabel(event.result))}</small>` : ""}
          </div>
          <div class="agenda-card-actions">
            <button class="secondary-button edit-agenda" type="button" data-agenda-id="${safeText(event.id)}">Editar</button>
            <button class="secondary-button result-agenda" type="button" data-agenda-id="${safeText(event.id)}">Resultado</button>
            <button class="secondary-button cancel-agenda" type="button" data-agenda-id="${safeText(event.id)}">Cancelar</button>
            <button class="secondary-button danger-button delete-agenda" type="button" data-agenda-id="${safeText(event.id)}">Excluir</button>
          </div>
        </article>
      `;
    }).join("") || `<div class="empty-state"><strong>Nenhum contato neste periodo.</strong><p class="muted">Use o formulario ao lado para agendar um contato ou reservar tempo de prospeccao.</p></div>`}
  `;
}

function renderAgendaDay() {
  const date = agendaDate();
  const key = inputDate(date);
  const title = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "long", year: "numeric" }).format(date);
  document.querySelector("#agenda-calendar").innerHTML = `<div class="agenda-current-period">Agenda do dia - ${safeText(title)}</div>`;
  renderAgendaList(agendaEventsForDay(key), "");
}

function startOfAgendaWeek(date = agendaDate()) {
  const start = new Date(date);
  const day = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - day);
  return start;
}

function renderAgendaWeek() {
  const start = startOfAgendaWeek();
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
  document.querySelector("#agenda-calendar").innerHTML = `
    <div class="agenda-week-grid">
      ${days.map(date => {
        const key = inputDate(date);
        const events = agendaEventsForDay(key);
        const highDemand = events.length >= 3;
        return `
          <button class="agenda-day-tile ${key === state.agendaFocusDate ? "active" : ""} ${highDemand ? "busy" : ""}" type="button" data-agenda-day="${key}">
            <span>${safeText(new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(date))}</span>
            <strong>${date.getDate()}</strong>
            <small>${events.length} contatos</small>
          </button>
        `;
      }).join("")}
    </div>
  `;
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const weekEvents = agendaEventsForRange(start, end);
  const startLabel = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" }).format(start);
  const endLabel = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(end);
  renderAgendaList(weekEvents, `Compromissos da semana - ${startLabel} a ${endLabel}`, { showDate: true });
}

function renderAgendaMonth() {
  const focus = agendaDate();
  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(first);
  start.setDate(first.getDate() - offset);
  const days = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
  document.querySelector("#agenda-calendar").innerHTML = `
    <div class="agenda-current-period">${safeText(new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(focus))}</div>
    <div class="agenda-month-grid">
      ${days.map(date => {
        const key = inputDate(date);
        const events = agendaEventsForDay(key);
        const outside = date.getMonth() !== focus.getMonth();
        const hasEvents = events.length > 0;
        return `
          <button class="agenda-month-day ${outside ? "outside" : ""} ${hasEvents ? "has-events" : ""} ${key === state.agendaFocusDate ? "active" : ""}" type="button" data-agenda-day="${key}">
            <strong>${date.getDate()}</strong>
            <span>${events.length ? "•".repeat(Math.min(4, events.length)) : ""}</span>
            <small>${events.length || ""}</small>
          </button>
        `;
      }).join("")}
    </div>
  `;
  const monthStart = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const monthEnd = new Date(focus.getFullYear(), focus.getMonth() + 1, 0);
  const monthEvents = agendaEventsForRange(monthStart, monthEnd);
  const monthLabel = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric" }).format(focus);
  renderAgendaList(monthEvents, `Compromissos do mês - ${monthLabel}`, { showDate: true });
}

function renderAgenda() {
  renderOverviewAgenda();
  renderAgendaDashboard();
  renderAgendaClientOptions();
  document.querySelectorAll(".agenda-view").forEach(button => {
    button.classList.toggle("active", button.dataset.agendaView === state.agendaView);
  });
  const filter = document.querySelector("#agenda-status-filter");
  if (filter) filter.value = state.agendaStatusFilter;
  if (state.agendaView === "week") renderAgendaWeek();
  else if (state.agendaView === "month") renderAgendaMonth();
  else renderAgendaDay();
  renderAgendaSuggestions();
  sanitizeRenderedContent(document.querySelector("#agenda"));
}

function renderOverviewAgenda() {
  const summary = document.querySelector("#overview-agenda-summary");
  const list = document.querySelector("#overview-agenda-list");
  if (!summary || !list) return;

  const todayKey = inputDate(new Date());
  const todayEvents = state.agendaEvents
    .filter(event => agendaDayKey(event.scheduledAt) === todayKey)
    .sort((a, b) => agendaEventDate(a) - agendaEventDate(b));
  const pending = todayEvents.filter(event => event.status === "pendente").length;
  const realized = todayEvents.filter(event => event.status === "realizado").length;
  const canceled = todayEvents.filter(event => event.status === "cancelado").length;
  const nextEvents = todayEvents.filter(event => event.status === "pendente").slice(0, 3);

  summary.innerHTML = `
    <div><strong>${todayEvents.length}</strong><span>Total</span></div>
    <div><strong>${pending}</strong><span>Pendentes</span></div>
    <div><strong>${realized}</strong><span>Realizados</span></div>
    <div><strong>${canceled}</strong><span>Cancelados</span></div>
  `;

  list.innerHTML = nextEvents.map(event => {
    const date = agendaEventDate(event);
    return `
      <article class="overview-agenda-item">
        <strong>${safeText(inputTime(date))}</strong>
        <div>
          <span>${safeText(event.clientName, 140)}</span>
          <small>${safeText(event.product || "Produto a definir", 120)} Â· ${safeText(event.contactType)}</small>
        </div>
      </article>
    `;
  }).join("") || `
    <div class="empty-state compact">
      <strong>Nenhum contato pendente hoje.</strong>
      <p class="muted">Abra a agenda para programar o proximo contato com seus clientes.</p>
    </div>
  `;
  sanitizeRenderedContent(summary);
  sanitizeRenderedContent(list);
}

function readAgendaForm() {
  const form = document.querySelector("#agenda-form");
  const data = Object.fromEntries(new FormData(form));
  const client = state.clients.find(item => item.id === data.clientId);
  if (!client) {
    throw new Error("Selecione um cliente do CRM para criar o agendamento.");
  }
  return normalizeAgendaEvent({
    id: data.id || "",
    clientId: data.clientId,
    clientName: client.name,
    scheduledAt: agendaDateTime(data.date, data.time),
    contactType: data.contactType,
    product: data.product,
    durationMinutes: data.durationMinutes,
    notes: data.notes,
    recurrence: data.recurrence,
    recurrenceUntil: data.recurrenceUntil,
    status: "pendente",
    result: "pendente"
  });
}

function recurringAgendaEvents(baseEvent) {
  if (!baseEvent.recurrence || baseEvent.recurrence === "none" || !baseEvent.recurrenceUntil) return [baseEvent];
  const events = [];
  const start = agendaEventDate(baseEvent);
  const limit = new Date(`${baseEvent.recurrenceUntil}T23:59:59`);
  let cursor = new Date(start);
  while (cursor <= limit && events.length < 60) {
    events.push({ ...baseEvent, id: events.length ? "" : baseEvent.id, scheduledAt: agendaDateTime(inputDate(cursor), inputTime(start)) });
    if (baseEvent.recurrence === "daily") cursor.setDate(cursor.getDate() + 1);
    else if (baseEvent.recurrence === "weekly") cursor.setDate(cursor.getDate() + 7);
    else if (baseEvent.recurrence === "monthly") cursor.setMonth(cursor.getMonth() + 1);
    else break;
  }
  return events;
}

function fillAgendaForm(event) {
  const form = document.querySelector("#agenda-form");
  if (!form || !event) return;
  const date = agendaEventDate(event);
  form.elements.id.value = event.id || "";
  form.elements.clientId.value = event.clientId || "";
  form.elements.date.value = inputDate(date);
  form.elements.time.value = inputTime(date);
  form.elements.contactType.value = event.contactType || "telefone";
  form.elements.product.value = event.product || "Seguro de Vida";
  form.elements.durationMinutes.value = String(event.durationMinutes || 30);
  form.elements.recurrence.value = event.recurrence || "none";
  form.elements.recurrenceUntil.value = event.recurrenceUntil || "";
  form.elements.notes.value = event.notes || "";
  document.querySelector("#agenda-form-title").textContent = "Editar agendamento";
  form.querySelector("button[type='submit']").textContent = "Salvar";
  renderAgendaSuggestions();
}

function resetAgendaForm() {
  const form = document.querySelector("#agenda-form");
  if (!form) return;
  form.reset();
  form.elements.id.value = "";
  form.elements.date.value = state.agendaFocusDate;
  form.elements.time.value = "09:00";
  form.elements.durationMinutes.value = "30";
  document.querySelector("#agenda-form-title").textContent = "Agendar contato";
  form.querySelector("button[type='submit']").textContent = "Agendar";
  renderAgendaSuggestions();
}

function fillAgendaResultForm(event) {
  const form = document.querySelector("#agenda-result-form");
  if (!form || !event) return;
  form.hidden = false;
  form.elements.id.value = event.id;
  form.elements.result.value = event.result === "pendente" ? "neutro" : event.result;
  form.elements.status.value = event.status === "nao_realizado" ? "nao_realizado" : "realizado";
  form.elements.actualDurationMinutes.value = event.actualDurationMinutes || event.durationMinutes || "";
  form.elements.proposalValue.value = event.proposalValue || "";
  form.elements.estimatedCommission.value = event.estimatedCommission || "";
  form.elements.followUpDate.value = event.followUpDate || "";
  form.elements.resultNotes.value = event.resultNotes || "";
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetAgendaResultForm() {
  const form = document.querySelector("#agenda-result-form");
  if (!form) return;
  form.reset();
  form.hidden = true;
}

async function syncAgendaFromBackend() {
  const syncUserId = state.auth.user?.id || null;
  try {
    const response = await apiRequest("/api/agenda");
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    state.agendaEvents = (response.events || []).map(normalizeAgendaEvent);
    renderAgenda();
  } catch (error) {
    if (!syncUserId || state.auth.user?.id !== syncUserId) return;
    state.agendaEvents = [];
    renderAgenda();
    showToast("Agenda indisponivel no backend. Verifique o servidor SQLite.");
  }
}

async function saveAgendaEventsToBackend(events) {
  const response = await apiRequest("/api/agenda", {
    method: "POST",
    body: JSON.stringify({ events })
  });
  state.agendaEvents = mergeById(state.agendaEvents, (response.events || []).map(normalizeAgendaEvent));
  renderAgenda();
  return response.events || [];
}

function mergeById(existing, incoming) {
  const map = new Map(existing.map(item => [item.id, item]));
  incoming.forEach(item => map.set(item.id, item));
  return Array.from(map.values()).sort((a, b) => agendaEventDate(a) - agendaEventDate(b));
}

function clientNumberInputValue(value) {
  if (value === null || value === undefined || value === "") return "";
  const number = Number(value);
  if (!Number.isFinite(number) || number === 0) return "";
  return String(value);
}

function fillClientForm(client, options = {}) {
  const form = document.querySelector("#client-form");
  if (!form || !client) return;
  const picker = document.querySelector("#crm-client-picker");
  if (picker) picker.value = client.id || "";

  form.id.value = client.id || "";
  form.name.value = client.name || "";
  form.document.value = client.document || "";
  form.age.value = clientNumberInputValue(client.age);
  form.birthDate.value = client.birthDate || "";
  form.gender.value = client.gender || "";
  form.phone.value = client.phone || "";
  form.email.value = client.email || "";
  form.profile.value = client.profile || "Protecao familiar";
  form.monthlyPremium.value = clientNumberInputValue(client.monthlyPremium);
  form.coverage.value = clientNumberInputValue(client.coverage);
  form.reserve.value = clientNumberInputValue(client.reserve);
  form.monthlyIncome.value = clientNumberInputValue(client.monthlyIncome);
  form.spouseMonthlyIncome.value = clientNumberInputValue(client.spouseMonthlyIncome);
  form.extraMonthlyIncome.value = clientNumberInputValue(client.extraMonthlyIncome);
  form.deathPensionIncome.value = clientNumberInputValue(client.deathPensionIncome);
  form.monthlyNeed.value = clientNumberInputValue(client.monthlyNeed);
  form.protectionYears.value = clientNumberInputValue(client.protectionYears);
  form.debts.value = clientNumberInputValue(client.debts);
  form.educationFund.value = clientNumberInputValue(client.educationFund);
  clientDeathCoverageFields.forEach(([field]) => {
    if (form[field]) form[field].value = clientNumberInputValue(client[field]);
  });
  clientCoverageComponentFields.forEach(([field]) => {
    if (form[field]) form[field].value = clientNumberInputValue(client[field]);
  });
  form.spouseName.value = client.spouseName || "";
  form.spouseAge.value = clientNumberInputValue(client.spouseAge);
  form.spouseBirthDate.value = client.spouseBirthDate || "";
  [1, 2, 3, 4, 5].forEach(index => {
    const child = client.children?.[index - 1] || {};
    form[`child${index}Name`].value = child.name || "";
    form[`child${index}BirthDate`].value = child.birthDate || "";
  });
  clientOptionalFields.forEach(field => {
    if (form[field]) form[field].value = client[field] || "";
  });
  if (form.weightKg) form.weightKg.value = clientNumberInputValue(client.weightKg);
  if (form.heightCm) form.heightCm.value = clientNumberInputValue(client.heightCm);
  form.notes.value = client.notes || "";
  form.querySelector("button[type='submit']").textContent = "Atualizar cliente";
  if (options.scroll !== false) {
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function resetClientForm() {
  const form = document.querySelector("#client-form");
  if (!form) return;
  form.reset();
  form.id.value = "";
  const picker = document.querySelector("#crm-client-picker");
  if (picker) picker.value = "";
  form.querySelector("button[type='submit']").textContent = "Salvar cliente";
}

async function deleteClient(clientId) {
  const client = state.clients.find(item => item.id === clientId);
  if (!client) return;
  const confirmed = window.confirm(`Excluir o cliente "${client.name}" da carteira CRMEsta acao nao pode ser desfeita.`);
  if (!confirmed) return;

  state.clients = state.clients.filter(item => item.id !== clientId);
  if (state.selectedClient?.id === clientId) {
    state.selectedClient = state.clients[0] || null;
    resetClientForm();
    renderClientProposal(state.selectedClient);
  }
  saveClients();
  await deleteClientFromBackend(clientId);
  clearGlobalSearch({ render: false });
  renderSearchableViews();
  showToast("Cliente excluido da carteira CRM.");
}

function clearGlobalSearch(options = {}) {
  state.search = "";
  const searchInput = document.querySelector("#global-search");
  if (searchInput) searchInput.value = "";
  if (options.render !== false) renderSearchableViews();
}

function clientToPolicy(client) {
  const pricing = calculateClientPricing(client);
  const annualPremium = pricing.annualPremium;
  const coverage = pricing.recommendedCoverage;
  const reserveRatio = coverage ? client.reserve / coverage : 0;
  const score = Math.max(45, Math.min(96, Math.round(72 + reserveRatio * 20 - (annualPremium / coverage) * 120)));
  const childrenSummary = formatChildren(client.children, client.dependents);

  return {
    client: client.name,
    product: "Vida",
    insurer: "Proposta em formatacao",
    validUntil: "A definir",
    premium: annualPremium,
    coverage,
    deductible: 0,
    score,
    risk: score >= 82 ? "baixo" : score >= 68 ? "medio" : "alto",
    status: "Cliente CRM em analise",
    issues: [
      client.reserve ? `Reserva/valor de resgate informado: ${formatCurrency(client.reserve)}.` : "Reserva matematica ainda nao informada.",
      client.age ? `Idade informada: ${client.age}. Validar idade de saida e carencias.` : "Idade pendente para validar carencias e idade de saida.",
      client.spouseName ? `Conjuge informado: ${client.spouseName}${client.spouseAge ? `, ${client.spouseAge} anos` : ""}.` : "Conjuge nao informado.",
      childrenSummary ? `Dependentes declarados: ${childrenSummary}.` : "Dependentes nao informados.",
      `Capital recomendado por necessidade: ${formatCurrency(pricing.recommendedCoverage)}; premio tecnico estimado: ${formatCurrencyDetailed(pricing.monthlyPremium)} por mes.`,
      client.notes || "Sem observacoes comerciais adicionais."
    ],
    recommendations: [
      "Conferir coberturas contratadas contra necessidade familiar e patrimonial.",
      "Validar a precificacao com taxa final da seguradora, declaracao pessoal de saude e enquadramento ocupacional.",
      "Formatar proposta com premio, capital segurado, carencias, exclusoes e valor de resgate.",
      "Registrar consentimento LGPD para dados financeiros e medicos."
    ]
  };
}

function renderOptionalClientDetails(client) {
  const groups = [
    ["Familia e educacao", [
      ["Estado civil", client.maritalStatus],
      ["Regime de bens", client.marriageRegime],
      ["Educacao dos dependentes", client.educationNotes],
      ["Responsabilidades familiares", client.familyResponsibility]
    ]],
    ["Patrimonio e seguros", [
      ["Profissao", client.occupation],
      ["Empresa/cargo", client.companyRole],
      ["Seguros atuais", client.existingInsurance],
      ["Patrimonio e compromissos", client.assetsSummary]
    ]],
    ["Saude e planejamento", [
      ["Fumante", client.smoker],
      ["Esportes/hobbies", client.sportsHobbies],
      ["Historico de saude", client.healthNotes],
      ["Historico familiar", client.familyHealthHistory],
      ["Objetivos", client.planningGoals],
      ["Beneficiarios", client.beneficiaries],
      ["Indicacoes", client.referrals]
    ]]
  ];

  const content = groups.map(([title, rows]) => {
    const filled = rows.filter(([, value]) => value);
    if (!filled.length) return "";
    return `
      <section>
        <h4>${safeText(title)}</h4>
        <dl class="proposal-facts optional-facts">
          ${filled.map(([label, value]) => `<div><dt>${safeText(label)}</dt><dd>${safeText(value, 900)}</dd></div>`).join("")}
        </dl>
      </section>
    `;
  }).filter(Boolean).join("");

  return content ? `<section><h4>Informacoes opcionais do ADN</h4>${content}</section>` : "";
}

function renderClientProposal(client = state.selectedClient) {
  const preview = document.querySelector("#client-proposal-preview");
  if (!preview) return;

  if (!client) {
    preview.innerHTML = `<p class="muted">Selecione ou cadastre um cliente para formatar a proposta.</p>`;
    return;
  }

  const childrenSummary = formatChildren(client.children, client.dependents);
  const pricing = calculateClientPricing(client);
  const premiumGapText = pricing.targetMonthlyPremium
    ?
    `${pricing.premiumGap >= 0 ? "+" : ""}${formatCurrencyDetailed(pricing.premiumGap)} vs. premio alvo`
    : "Premio alvo a definir";
  const issuedAt = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date());
  const referenceInsurer = getProposalReferenceInsurer();
  const protectionScore = calculateProtectionScore(client, pricing);

  renderReferenceInsurerOptions();

  if (!referenceInsurer) {
    preview.innerHTML = `
      <div class="insight-block">
        <h3>Selecione a seguradora de referência</h3>
        <p class="muted">A proposta precisa ser pautada nas condições, tabela e observações técnicas de uma seguradora cadastrada. Defina uma seguradora padrão em Configurações ou selecione uma seguradora acima para esta proposta.</p>
      </div>
    `;
    sanitizeRenderedContent(preview);
    return;
  }

  preview.innerHTML = `
    <article class="proposal-document" id="printable-client-proposal">
      ${renderProposalExecutiveDeck(client, pricing, protectionScore, referenceInsurer)}
      <section class="proposal-page proposal-technical-page">
      <header>
        <div class="document-brand-header">
          <img src="assets/logo-seguroweb.png" alt="SeguroWeb">
          <div>
            <p class="eyebrow">Proposta comercial</p>
            <h3>${safeText(client.name)}</h3>
            <p class="muted">Emitida em ${safeText(issuedAt)}</p>
            <p class="muted">Seguradora de referencia: ${safeText(referenceInsurer.name, 180)}</p>
            <p class="muted">${safeText(client.profile)} Â· ${safeText(client.status)}</p>
          </div>
        </div>
      </header>
      <dl class="proposal-facts">
        <div><dt>Documento</dt><dd>${safeText(client.document || "A validar")}</dd></div>
        <div><dt>Idade</dt><dd>${safeText(client.age || "A validar")}</dd></div>
        <div><dt>Nascimento</dt><dd>${safeText(client.birthDate ? formatDateBR(client.birthDate) : "A validar")}</dd></div>
        <div><dt>Premio alvo</dt><dd>${client.monthlyPremium ? `${formatCurrencyDetailed(client.monthlyPremium)} / mes` : "A definir"}</dd></div>
        <div><dt>Capital segurado</dt><dd>${client.coverage ? formatCurrency(client.coverage) : "A definir"}</dd></div>
        <div><dt>Reserva</dt><dd>${client.reserve ? formatCurrency(client.reserve) : "A validar"}</dd></div>
      </dl>
      ${renderProtectionScore(protectionScore)}
      <section class="pricing-breakdown">
        <h4>Precificacao por necessidade</h4>
        <dl class="proposal-facts">
          <div><dt>Capital recomendado</dt><dd>${formatCurrency(pricing.recommendedCoverage)}</dd></div>
          <div><dt>Premio estimado</dt><dd>${formatCurrencyDetailed(pricing.monthlyPremium)} / mes</dd></div>
          <div><dt>Premio anual</dt><dd>${formatCurrency(pricing.annualPremium)}</dd></div>
          <div><dt>Horizonte</dt><dd>${pricing.protectionYears} anos</dd></div>
          <div><dt>Reposicao de renda</dt><dd>${formatCurrency(pricing.incomeReplacement)}</dd></div>
          <div><dt>Comparacao alvo</dt><dd>${safeText(premiumGapText)}</dd></div>
        </dl>
        <p class="muted">Formula: necessidade mensal x 12 x anos de protecao + dividas + educacao dos filhos - abatimento parcial da reserva existente.</p>
        <ul>${pricing.factors.map(item => `<li>${safeText(item, 260)}</li>`).join("")}</ul>
      </section>
      ${renderCalculationExplanation(client, pricing, protectionScore)}
      ${renderProposalScenarios(pricing)}
      ${renderProposalRecommendations(client, pricing, protectionScore)}
      ${summarizeReferenceInsurer(referenceInsurer)}
      <section>
        <h4>Composicao familiar</h4>
        <dl class="proposal-facts">
          <div><dt>Conjuge</dt><dd>${safeText(client.spouseName || "Nao informado")}</dd></div>
          <div><dt>Idade do conjuge</dt><dd>${safeText(client.spouseAge || "A validar")}</dd></div>
          <div><dt>Nascimento do conjuge</dt><dd>${safeText(client.spouseBirthDate ? formatDateBR(client.spouseBirthDate) : "A validar")}</dd></div>
          <div><dt>Dependentes</dt><dd>${safeText(childrenSummary || "Nao informados", 700)}</dd></div>
        </dl>
      </section>
      ${renderOptionalClientDetails(client)}
      <section>
        <h4>Direcionamento da proposta</h4>
        <ul>
          <li>Validar lacuna de protecao, sucessao patrimonial e necessidade mensal.</li>
          <li>Apresentar coberturas, carencias, exclusoes, valor de resgate e custo-beneficio tecnico.</li>
          <li>Usar estes dados como base da analise IA e dos relatorios do cliente.</li>
        </ul>
      </section>
      <section>
        <h4>Observacoes do corretor</h4>
        <p>${safeText(client.notes || "Sem observacoes adicionais.", 900)}</p>
      </section>
      ${brokerProposalSignature()}
      </section>
    </article>
  `;
  sanitizeRenderedContent(preview);
}

function safeRenderClientProposal(client = state.selectedClient) {
  try {
    renderClientProposal(client);
  } catch (error) {
    console.error("Falha ao renderizar proposta do cliente", error);
    const preview = document.querySelector("#client-proposal-preview");
    if (preview) {
      preview.innerHTML = `
        <div class="insight-block">
          <h3>Prévia da proposta indisponível</h3>
          <p class="muted">Os clientes foram carregados, mas houve uma falha ao montar a proposta deste cadastro. Revise os campos financeiros/de saúde ou tente outro cliente.</p>
        </div>
      `;
    }
  }
}

function renderAnalysis(policy = state.selectedPolicy) {
  state.selectedPolicy = policy;
  document.querySelector("#analysis-score").textContent = policy.score;
  document.querySelector("#analysis-result").innerHTML = `
    <div class="insight-block">
      <h3>${safeText(policy.client)}</h3>
      <p class="muted">${safeText(policy.product)} com prÃªmio anual de ${formatCurrency(policy.premium)} e cobertura de ${formatCurrency(policy.coverage)}.</p>
    </div>
    <div class="insight-block">
      <h3>Principais achados</h3>
      <ul>${policy.issues.map(item => `<li>${safeText(item, 300)}</li>`).join("")}</ul>
    </div>
    <div class="insight-block">
      <h3>RecomendaÃ§Ãµes</h3>
      <ul>${policy.recommendations.map(item => `<li>${safeText(item, 300)}</li>`).join("")}</ul>
    </div>
    <div class="insight-block">
      <h3>Leitura automÃ¡tica</h3>
      <p class="muted">A IA classificou o contrato como ${safeText(riskLabel[normalizeRiskValue(policy.risk)].toLowerCase())}, com prioridade baseada em prÃªmio, lacunas de cobertura, franquia, histÃ³rico de sinistros e proximidade da renovaÃ§Ã£o.</p>
    </div>
  `;
}

function printPolicyAnalysis() {
  const policy = state.selectedPolicy;
  const printable = document.querySelector("#analysis-result");

  if (!policy || !printable || !printable.textContent.trim()) {
    showToast("Execute uma anÃ¡lise antes de imprimir.");
    return;
  }

  const title = `AnÃ¡lise individual - ${plainText(policy.client)} - ${plainText(policy.product)}`;
  const frame = document.createElement("iframe");
  frame.className = "print-frame";
  frame.setAttribute("aria-hidden", "true");
  document.body.appendChild(frame);

  const frameDocument = frame.contentDocument || frame.contentWindow.document;
  frameDocument.open();
  frameDocument.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>${safeText(title, 180)}</title>
        <style>
          ${collectPrintFrameStyles()}
          body {
            margin: 0;
            padding: 24px;
            background: #fff;
            color: #111;
          }
          .analysis-print-header {
            margin-bottom: 18px;
            padding-bottom: 14px;
            border-bottom: 1px solid #d9e0d8;
          }
          .analysis-print-header p {
            margin: 0 0 4px;
            color: #69717d;
            font-weight: 800;
            text-transform: uppercase;
          }
          .analysis-print-header h1 {
            margin: 0 0 10px;
            font-size: 1.6rem;
          }
          .analysis-print-meta {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
          }
          .analysis-print-meta div {
            padding: 10px;
            border: 1px solid #d9e0d8;
            border-radius: 8px;
          }
          .analysis-print-meta span {
            display: block;
            color: #69717d;
            font-size: .76rem;
            font-weight: 800;
            text-transform: uppercase;
          }
          .analysis-print-meta strong {
            display: block;
            margin-top: 4px;
          }
          .analysis-print-body {
            display: grid;
            gap: 14px;
          }
        </style>
      </head>
      <body>
        <header class="analysis-print-header">
          <div class="document-brand-header">
            <img src="assets/logo-seguroweb.png" alt="SeguroWeb">
            <div>
              <p>SeguroWeb</p>
              <h1>${safeText(title, 180)}</h1>
            </div>
          </div>
          <section class="analysis-print-meta">
            <div><span>Seguradora</span><strong>${safeText(policy.insurer)}</strong></div>
            <div><span>Prêmio</span><strong>${formatCurrency(policy.premium)}</strong></div>
            <div><span>Cobertura</span><strong>${formatCurrency(policy.coverage)}</strong></div>
            <div><span>Score IA</span><strong>${policy.score}/100</strong></div>
          </section>
        </header>
        <main class="analysis-print-body">${printable.innerHTML}</main>
      </body>
    </html>
  `);
  frameDocument.close();

  window.setTimeout(() => {
    frame.contentWindow.focus();
    frame.contentWindow.print();
    showToast("Janela de impressão aberta para a análise individual.");
    window.setTimeout(() => frame.remove(), 1000);
  }, 120);
}

function comparisonValue(policy) {
  const premiumRate = policy.coverage ? policy.premium / policy.coverage : 1;
  const deductibleRate = policy.coverage ? policy.deductible / policy.coverage : 1;
  const riskPenalty = { baixo: 0, medio: 8, alto: 18 }[policy.risk] || 10;
  const coverageScore = Math.min(35, Math.round((policy.coverage / 5000000) * 35));
  const priceScore = Math.max(0, 30 - Math.round(premiumRate * 500));
  const deductibleScore = Math.max(0, 20 - Math.round(deductibleRate * 650));
  const qualityScore = Math.round(policy.score * 0.25);

  return Math.max(0, Math.min(100, coverageScore + priceScore + deductibleScore + qualityScore - riskPenalty));
}

function formatPercent(value) {
  return `${value > 0 ? "+" : ""}${formatNumberBR(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

function comparePolicies(policyA, policyB) {
  const valueA = comparisonValue(policyA);
  const valueB = comparisonValue(policyB);
  const winner = valueA === valueB ? null : valueA > valueB ? policyA : policyB;
  const runnerUp = winner === policyA ? policyB : policyA;
  const premiumDiff = policyB.premium ? ((policyA.premium - policyB.premium) / policyB.premium) * 100 : 0;
  const coverageDiff = policyB.coverage ? ((policyA.coverage - policyB.coverage) / policyB.coverage) * 100 : 0;
  const deductibleDiff = policyB.deductible ? ((policyA.deductible - policyB.deductible) / policyB.deductible) * 100 : 0;

  return {
    valueA,
    valueB,
    winner,
    runnerUp,
    premiumDiff,
    coverageDiff,
    deductibleDiff
  };
}

function competitiveClosingPlan(ourPolicy, competitorPolicy, comparison) {
  const premiumGap = ourPolicy.premium - competitorPolicy.premium;
  const coverageGap = ourPolicy.coverage - competitorPolicy.coverage;
  const deductibleGap = ourPolicy.deductible - competitorPolicy.deductible;
  const actions = [];
  const argumentsList = [];

  if (comparison.valueA >= comparison.valueB) {
    actions.push("Manter a proposta principal e reforcar tecnicamente os diferenciais antes de negociar desconto.");
    if (ourPolicy.premium > competitorPolicy.premium) {
      actions.push(`Preparar uma concessao controlada: desconto maximo sugerido de ${formatCurrency(Math.max(0, Math.round(premiumGap * 0.45)))} para nao entregar margem sem necessidade.`);
    }
    if (ourPolicy.coverage > competitorPolicy.coverage) {
      argumentsList.push(`Cobertura superior em ${formatCurrency(coverageGap)}, que deve ser traduzida em protecao adicional concreta para o cliente.`);
    }
    if (ourPolicy.deductible < competitorPolicy.deductible) {
      argumentsList.push(`Franquia menor em ${formatCurrency(Math.abs(deductibleGap))}, reduzindo desembolso no sinistro.`);
    }
    argumentsList.push("Usar score tecnico, qualidade da seguradora, exclusoes e prazo de regulacao como argumentos de valor, nao apenas preco.");
  } else {
    actions.push("Rever a proposta antes do envio final: a alternativa concorrente esta mais competitiva no indice tecnico-comercial.");
    if (ourPolicy.premium > competitorPolicy.premium) {
      actions.push(`Negociar premio para aproximar de ${formatCurrency(competitorPolicy.premium)} ou justificar claramente a diferenca de ${formatCurrency(premiumGap)}.`);
    }
    if (ourPolicy.coverage < competitorPolicy.coverage) {
      actions.push(`Avaliar elevar a cobertura em pelo menos ${formatCurrency(Math.abs(coverageGap))} ou criar camada complementar para igualar o concorrente.`);
    }
    if (ourPolicy.deductible > competitorPolicy.deductible) {
      actions.push(`Solicitar reducao de franquia de ${formatCurrency(ourPolicy.deductible)} para perto de ${formatCurrency(competitorPolicy.deductible)}.`);
    }
    if (ourPolicy.score < competitorPolicy.score) {
      actions.push("Revisar exclusoes, carencias, sublimites e assistencias para melhorar o score tecnico percebido.");
    }
    argumentsList.push("Se nao houver margem para mexer no preco, compensar com coberturas, assistencias, menor franquia ou facilidades de emissao.");
  }

  const followUp = [
    "Separar argumentos em tres blocos: preco, protecao e facilidade de sinistro.",
    "Registrar quais concessoes foram feitas para preservar margem e historico de negociacao.",
    "Se o cliente ja tem apolice concorrente, destacar lacunas e riscos de renovacao sem revisao tecnica."
  ];

  return { actions, argumentsList, followUp };
}

function policyOptionLabel(policy) {
  return `${policy.client} | ${policy.insurer} | ${policy.product}`;
}

function comparisonPolicyById(id) {
  return state.comparisonDocuments.find(document => document.id === id)?.policy || null;
}

function comparisonDocumentLabel(document) {
  return `${document.role === "ours" ? "Nossa proposta" : "Concorrente"} | ${document.fileName} | ${document.policy?.insurer || "Seguradora a identificar"}`;
}

async function addComparisonDocument(file, role) {
  if (!file) return null;
  const content = await readUploadedPolicy(file);
  const basePolicy = buildPolicyFromUpload(file, content);
  const policy = await enrichPolicyWithBackendAnalysis(file, content, {
    ...basePolicy,
    status: role === "ours" ? "Nossa proposta importada" : "Documento concorrente importado"
  });
  const document = {
    id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    role,
    fileName: file.name,
    policy: sanitizePolicy(policy)
  };
  state.comparisonDocuments = [
    document,
    ...state.comparisonDocuments.filter(item => item.role !== role)
  ];
  renderComparisonOptions();
  return document;
}

function selectedComparisonClient() {
  const form = document.querySelector("#comparison-form");
  const clientId = form?.elements?.clientId?.value || state.selectedClient?.id || "";
  return state.clients.find(client => client.id === clientId) || state.selectedClient || null;
}

function clientAwarePolicy(basePolicy, client, role = "ours") {
  if (!basePolicy) return null;
  if (!client) return basePolicy;
  const clientPolicy = clientToPolicy(client);
  if (role === "ours") {
    return sanitizePolicy({
      ...basePolicy,
      client: client.name,
      insurer: basePolicy.insurer || "Nossa proposta",
      product: basePolicy.product || clientPolicy.product,
      status: "Nossa proposta importada e contextualizada pelo CRM",
      issues: [
        ...(basePolicy.issues || []),
        `Capital recomendado pelo CRM para este cliente: ${formatCurrency(clientPolicy.coverage)}.`,
        `Premio tecnico estimado pelo CRM: ${formatCurrency(clientPolicy.premium)} ao ano.`
      ],
      recommendations: [
        ...(basePolicy.recommendations || []),
        "Comparar os valores importados do documento com a necessidade real calculada no CRM."
      ]
    });
  }

  return sanitizePolicy({
    ...basePolicy,
    client: client.name,
    product: basePolicy.product || client.profile || "Vida",
    issues: [
      ...(basePolicy.issues || []),
      `Comparar contra necessidade real do cliente: ${client.name}.`
    ]
  });
}

function clientComparisonContext(client, ourPolicy, competitorPolicy) {
  if (!client) return "";
  const pricing = calculateClientPricing(client);
  const contact = [client.phone, client.email].filter(Boolean).join(" Â· ") || "Contato pendente";
  const premiumTarget = pricing.targetMonthlyPremium ? formatCurrencyDetailed(pricing.targetMonthlyPremium) : "A definir";
  const premiumEstimated = formatCurrencyDetailed(pricing.monthlyPremium);
  const annualGap = competitorPolicy.premium - ourPolicy.premium;
  return `
    <section class="client-comparison-context">
      <div>
        <span>Cliente</span>
        <strong>${safeText(client.name, 140)}</strong>
        <small>${safeText([client.profile, contact].filter(Boolean).join(" Â· "), 220)}</small>
      </div>
      <div>
        <span>Necessidade tecnica</span>
        <strong>${formatCurrency(pricing.recommendedCoverage)}</strong>
        <small>Capital recomendado para ${pricing.protectionYears} anos</small>
      </div>
      <div>
        <span>Premio mensal</span>
        <strong>${premiumEstimated}</strong>
        <small>Alvo informado: ${premiumTarget}</small>
      </div>
      <div>
        <span>Margem competitiva</span>
        <strong>${annualGap >= 0 ? "+" : ""}${formatCurrency(annualGap)}</strong>
        <small>DiferenÃ§a anual concorrente - nossa proposta</small>
      </div>
    </section>
  `;
}

function renderComparisonOptions() {
  const selectA = document.querySelector("#compare-policy-a");
  const selectB = document.querySelector("#compare-policy-b");
  const clientSelect = document.querySelector("#comparison-client");
  if (!selectA || !selectB) return;

  const selectedClientId = clientSelect?.value || state.selectedClient?.id || "";
  const selectedA = selectA.value || "";
  const selectedB = selectB.value || "";
  const ourDocuments = state.comparisonDocuments.filter(document => document.role === "ours");
  const competitorDocuments = state.comparisonDocuments.filter(document => document.role === "competitor");
  const ourOptions = ourDocuments.map(document => `
    <option value="${safeText(document.id)}">${safeText(comparisonDocumentLabel(document), 260)}</option>
  `).join("");
  const competitorOptions = competitorDocuments.map(document => `
    <option value="${safeText(document.id)}">${safeText(comparisonDocumentLabel(document), 260)}</option>
  `).join("");
  if (clientSelect) {
    clientSelect.innerHTML = `
      <option value="">Usar cliente selecionado no CRM</option>
      ${state.clients.map(client => `<option value="${safeText(client.id)}">${safeText(client.name, 160)}</option>`).join("")}
    `;
    clientSelect.value = selectedClientId;
  }
  selectA.innerHTML = ourOptions || `<option value="">Carregue o documento da nossa proposta</option>`;
  selectB.innerHTML = competitorOptions || `<option value="">Carregue o documento concorrente</option>`;
  selectA.value = ourDocuments.some(document => document.id === selectedA) ? selectedA : (ourDocuments[0]?.id || "");
  selectB.value = competitorDocuments.some(document => document.id === selectedB) ? selectedB : (competitorDocuments[0]?.id || "");
  renderPolicyComparison();
}

function renderPolicyComparison() {
  const form = document.querySelector("#comparison-form");
  const output = document.querySelector("#comparison-result");
  if (!form || !output) return;

  const policyA = policies[safeIndex(form.policyA.value, policies.length)];
  const policyB = policies[safeIndex(form.policyB.value, policies.length)];
  if (!policyA || !policyB) {
    output.innerHTML = `<p class="muted">Selecione duas propostas para comparar.</p>`;
    return;
  }

  if (policyA === policyB) {
    output.innerHTML = `<p class="muted">Escolha duas propostas diferentes para gerar uma recomendaÃ§Ã£o comparativa.</p>`;
    return;
  }

  const comparison = comparePolicies(policyA, policyB);
  const verdict = comparison.winner
    ? `${comparison.winner.insurer} é mais vantajosa para ${comparison.winner.client}, considerando preço, cobertura, franquia, risco e score técnico.`
    : "As propostas estÃ£o tecnicamente empatadas; negocie franquia, exclusÃµes e sublimites antes da decisÃ£o.";
  const reasons = comparison.winner ? [
    `${comparison.winner.insurer} obteve índice comparativo ${Math.max(comparison.valueA, comparison.valueB)}/100 contra ${Math.min(comparison.valueA, comparison.valueB)}/100 da alternativa.`,
    comparison.winner.premium <= comparison.runnerUp.premium
      ? `Prêmio menor em ${formatCurrency(comparison.runnerUp.premium - comparison.winner.premium)}.`
      : `Prêmio maior, mas compensado por melhor cobertura, score ou franquia.`,
    comparison.winner.coverage >= comparison.runnerUp.coverage
      ? `Cobertura superior em ${formatCurrency(comparison.winner.coverage - comparison.runnerUp.coverage)}.`
      : `Cobertura menor; validar se os sublimites atendem à exposição real.`,
    comparison.winner.deductible <= comparison.runnerUp.deductible
      ? `Franquia menor em ${formatCurrency(comparison.runnerUp.deductible - comparison.winner.deductible)}.`
      : `Franquia mais alta; vale negociar redução ou contrapartida no prêmio.`
  ] : [
    "Os indicadores econÃ´micos e tÃ©cnicos ficaram muito prÃ³ximos.",
    "A decisÃ£o deve priorizar exclusÃµes, prazos de regulaÃ§Ã£o e qualidade do atendimento da seguradora."
  ];

  output.innerHTML = `
    <div class="comparison-verdict">
      <span class="badge neutral">RecomendaÃ§Ã£o</span>
      <h3>${safeText(verdict, 360)}</h3>
      <ul>${reasons.map(reason => `<li>${safeText(reason, 280)}</li>`).join("")}</ul>
    </div>

    <div class="comparison-cards">
      ${[policyA, policyB].map((policy, index) => `
        <article class="comparison-card ${comparison.winner === policy ? "winner" : ""}">
          <p class="eyebrow">Proposta ${index === 0 ? "A" : "B"}</p>
          <h3>${safeText(policy.insurer)}</h3>
          <p class="muted">${safeText(policy.client)} Â· ${safeText(policy.product)}</p>
          <dl>
            <div><dt>Índice</dt><dd>${index === 0 ? comparison.valueA : comparison.valueB}/100</dd></div>
            <div><dt>Prêmio</dt><dd>${formatCurrency(policy.premium)}</dd></div>
            <div><dt>Cobertura</dt><dd>${formatCurrency(policy.coverage)}</dd></div>
            <div><dt>Franquia</dt><dd>${formatCurrency(policy.deductible)}</dd></div>
            <div><dt>Risco</dt><dd>${safeText(riskLabel[normalizeRiskValue(policy.risk)])}</dd></div>
          </dl>
        </article>
      `).join("")}
    </div>

    <table class="comparison-table">
      <thead>
        <tr>
          <th>CritÃ©rio</th>
          <th>Proposta A</th>
          <th>Proposta B</th>
          <th>Leitura</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Prêmio anual</td>
          <td>${formatCurrency(policyA.premium)}</td>
          <td>${formatCurrency(policyB.premium)}</td>
          <td>${formatPercent(comparison.premiumDiff)} em A contra B</td>
        </tr>
        <tr>
          <td>ImportÃ¢ncia segurada</td>
          <td>${formatCurrency(policyA.coverage)}</td>
          <td>${formatCurrency(policyB.coverage)}</td>
          <td>${formatPercent(comparison.coverageDiff)} em A contra B</td>
        </tr>
        <tr>
          <td>Franquia</td>
          <td>${formatCurrency(policyA.deductible)}</td>
          <td>${formatCurrency(policyB.deductible)}</td>
          <td>${formatPercent(comparison.deductibleDiff)} em A contra B</td>
        </tr>
        <tr>
          <td>CondiÃ§Ãµes crÃ­ticas</td>
          <td>${safeText(policyA.issues.slice(0, 2).join("; "), 360)}</td>
          <td>${safeText(policyB.issues.slice(0, 2).join("; "), 360)}</td>
          <td>Priorize menor lacuna de cobertura e menor restriÃ§Ã£o operacional.</td>
        </tr>
      </tbody>
    </table>
  `;
  sanitizeRenderedContent(output);
}

function renderPolicyComparison() {
  const form = document.querySelector("#comparison-form");
  const output = document.querySelector("#comparison-result");
  if (!form || !output) return;

  const comparisonClient = selectedComparisonClient();
  const ourBasePolicy = comparisonPolicyById(form.policyA.value);
  const competitorBasePolicy = comparisonPolicyById(form.policyB.value);
  if (!ourBasePolicy || !competitorBasePolicy) {
    output.innerHTML = `<p class="muted">Carregue o documento da nossa proposta e o documento concorrente/apolice atual para comparar.</p>`;
    return;
  }
  const ourPolicy = clientAwarePolicy(ourBasePolicy, comparisonClient, "ours");
  const competitorPolicy = clientAwarePolicy(competitorBasePolicy, comparisonClient, "competitor");

  if (form.policyA.value && form.policyA.value === form.policyB.value) {
    output.innerHTML = `<p class="muted">Escolha alternativas diferentes para avaliar competitividade comercial.</p>`;
    return;
  }

  const comparison = comparePolicies(ourPolicy, competitorPolicy);
  const plan = competitiveClosingPlan(ourPolicy, competitorPolicy, comparison);
  const isCompetitive = comparison.valueA >= comparison.valueB;
  const verdict = isCompetitive
    ? `Nossa proposta esta competitiva para fechamento: ${ourPolicy.insurer} marca ${comparison.valueA}/100 contra ${comparison.valueB}/100 do concorrente/apolice atual.`
    : `Nossa proposta precisa de ajuste antes do fechamento: ${ourPolicy.insurer} marca ${comparison.valueA}/100 contra ${comparison.valueB}/100 do concorrente/apolice atual.`;
  const reasons = [
    ourPolicy.premium <= competitorPolicy.premium
      ? `Preco: nossa proposta e ${formatCurrency(competitorPolicy.premium - ourPolicy.premium)} mais barata.`
      : `Preco: nossa proposta esta ${formatCurrency(ourPolicy.premium - competitorPolicy.premium)} acima do concorrente.`,
    ourPolicy.coverage >= competitorPolicy.coverage
      ? `Cobertura: vantagem de ${formatCurrency(ourPolicy.coverage - competitorPolicy.coverage)} em importancia segurada.`
      : `Cobertura: deficit de ${formatCurrency(competitorPolicy.coverage - ourPolicy.coverage)} frente ao concorrente.`,
    ourPolicy.deductible <= competitorPolicy.deductible
      ? `Franquia: melhor posicao para o cliente em ${formatCurrency(competitorPolicy.deductible - ourPolicy.deductible)}.`
      : `Franquia: ponto de fragilidade, ${formatCurrency(ourPolicy.deductible - competitorPolicy.deductible)} acima da alternativa.`
  ];

  output.innerHTML = `
    ${clientComparisonContext(comparisonClient, ourPolicy, competitorPolicy)}

    <div class="comparison-verdict ${isCompetitive ? "winner" : "attention"}">
      <span class="badge neutral">Diagnostico de fechamento</span>
      <h3>${safeText(verdict, 420)}</h3>
      <ul>${reasons.map(reason => `<li>${safeText(reason, 300)}</li>`).join("")}</ul>
    </div>

    <section class="closing-plan">
      <article>
        <h3>Ajustes recomendados na nossa proposta</h3>
        <ul>${plan.actions.map(item => `<li>${safeText(item, 360)}</li>`).join("")}</ul>
      </article>
      <article>
        <h3>Argumentos para fechamento</h3>
        <ul>${plan.argumentsList.map(item => `<li>${safeText(item, 360)}</li>`).join("")}</ul>
      </article>
      <article>
        <h3>Proximo passo comercial</h3>
        <ul>${plan.followUp.map(item => `<li>${safeText(item, 360)}</li>`).join("")}</ul>
      </article>
    </section>

    <div class="comparison-cards">
      ${[ourPolicy, competitorPolicy].map((policy, index) => `
        <article class="comparison-card ${index === 0 && isCompetitive ? "winner" : ""} ${index === 0 && !isCompetitive ? "needs-work" : ""}">
          <p class="eyebrow">${index === 0 ? "Nossa proposta" : "Concorrente / apolice atual"}</p>
          <h3>${safeText(policy.insurer)}</h3>
          <p class="muted">${safeText(policy.client)} Â· ${safeText(policy.product)}</p>
          <dl>
            <div><dt>Indice</dt><dd>${index === 0 ? comparison.valueA : comparison.valueB}/100</dd></div>
            <div><dt>Premio</dt><dd>${formatCurrency(policy.premium)}</dd></div>
            <div><dt>Cobertura</dt><dd>${formatCurrency(policy.coverage)}</dd></div>
            <div><dt>Franquia</dt><dd>${formatCurrency(policy.deductible)}</dd></div>
            <div><dt>Risco</dt><dd>${safeText(riskLabel[normalizeRiskValue(policy.risk)])}</dd></div>
          </dl>
        </article>
      `).join("")}
    </div>

    <table class="comparison-table">
      <thead>
        <tr>
          <th>Criterio</th>
          <th>Nossa proposta</th>
          <th>Concorrente / apolice atual</th>
          <th>Impacto no fechamento</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Premio anual</td>
          <td>${formatCurrency(ourPolicy.premium)}</td>
          <td>${formatCurrency(competitorPolicy.premium)}</td>
          <td>${ourPolicy.premium <= competitorPolicy.premium ? "Usar preco como argumento direto." : "Negociar premio ou justificar valor por cobertura/servico."}</td>
        </tr>
        <tr>
          <td>Importancia segurada</td>
          <td>${formatCurrency(ourPolicy.coverage)}</td>
          <td>${formatCurrency(competitorPolicy.coverage)}</td>
          <td>${ourPolicy.coverage >= competitorPolicy.coverage ? "Vantagem tecnica para defesa de valor." : "Ponto a melhorar ou compensar com assistencias e clausulas."}</td>
        </tr>
        <tr>
          <td>Franquia</td>
          <td>${formatCurrency(ourPolicy.deductible)}</td>
          <td>${formatCurrency(competitorPolicy.deductible)}</td>
          <td>${ourPolicy.deductible <= competitorPolicy.deductible ? "Menor desembolso no sinistro favorece nossa proposta." : "Pedir reducao ou contrapartida comercial."}</td>
        </tr>
        <tr>
          <td>Condicoes criticas</td>
          <td>${safeText(ourPolicy.issues.slice(0, 2).join("; "), 360)}</td>
          <td>${safeText(competitorPolicy.issues.slice(0, 2).join("; "), 360)}</td>
          <td>Transformar lacunas do concorrente em perguntas objetivas para o cliente.</td>
        </tr>
      </tbody>
    </table>
  `;
  sanitizeRenderedContent(output);
}

function printPolicyComparison() {
  const comparisonResult = document.querySelector("#comparison-result");
  if (!comparisonResult || !comparisonResult.textContent.trim()) {
    renderPolicyComparison();
  }

  const printable = document.querySelector("#comparison-result");
  if (!printable || !printable.textContent.trim()) {
    showToast("Gere uma comparaÃ§Ã£o antes de imprimir.");
    return;
  }

  const form = document.querySelector("#comparison-form");
  const policyA = policies[safeIndex(form.policyA.value, policies.length)];
  const policyB = policies[safeIndex(form.policyB.value, policies.length)];
  const title = `Analise competitiva de fechamento - ${plainText(policyA.insurer)} x ${plainText(policyB.insurer)}`;

  const frame = document.createElement("iframe");
  frame.className = "print-frame";
  frame.setAttribute("aria-hidden", "true");
  document.body.appendChild(frame);

  const frameDocument = frame.contentDocument || frame.contentWindow.document;
  frameDocument.open();
  frameDocument.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>${safeText(title, 180)}</title>
        <style>
          ${collectPrintFrameStyles()}
          body {
            margin: 0;
            padding: 24px;
            background: #fff;
            color: #111;
          }
          .comparison-print-header {
            margin-bottom: 18px;
            padding-bottom: 14px;
            border-bottom: 1px solid #d9e0d8;
          }
          .comparison-print-header p {
            margin: 0 0 4px;
            color: #69717d;
            font-weight: 800;
            text-transform: uppercase;
          }
          .comparison-print-header h1 {
            margin: 0;
            font-size: 1.6rem;
          }
          .comparison-result {
            margin-top: 0;
          }
        </style>
      </head>
      <body>
        <header class="comparison-print-header">
          <div class="document-brand-header">
            <img src="assets/logo-seguroweb.png" alt="SeguroWeb">
            <div>
              <p>SeguroWeb</p>
              <h1>${title}</h1>
            </div>
          </div>
        </header>
        <main class="comparison-result">${printable.innerHTML}</main>
      </body>
    </html>
  `);
  frameDocument.close();

  window.setTimeout(() => {
    frame.contentWindow.focus();
    frame.contentWindow.print();
    showToast("Janela de impressão aberta para o comparativo.");
    window.setTimeout(() => frame.remove(), 1000);
  }, 120);
}

const claimStatusLabel = {
  aberto: "Aberto",
  analise: "Em análise",
  documentacao_pendente: "Documentação pendente",
  aprovado: "Aprovado",
  negado: "Negado",
  pago: "Pago",
  encerrado: "Encerrado"
};

const claimTypeLabel = {
  vida: "Vida",
  auto: "Automóvel",
  residencial: "Residencial",
  empresarial: "Empresarial",
  saude: "Saúde",
  outro: "Outro"
};

function claimStatusRisk(status) {
  if (["negado", "documentacao_pendente"].includes(status)) return "alto";
  if (["aberto", "analise"].includes(status)) return "medio";
  return "baixo";
}

function renderClaimClientOptions() {
  const select = document.querySelector("#claim-client");
  if (!select) return;
  const currentValue = select.value;
  select.innerHTML = [
    `<option value="">Selecione um cliente</option>`,
    ...state.clients.map(client => `<option value="${safeText(client.id)}">${safeText(client.name, 160)}</option>`)
  ].join("");
  select.value = state.clients.some(client => client.id === currentValue) ? currentValue : "";
}

function renderClaimPolicyOptions() {
  const select = document.querySelector("#claim-policy");
  if (!select) return;
  const currentValue = select.value;
  const clientId = document.querySelector("#claim-client")?.value || "";
  const policies = state.closedPolicies.filter(policy => !clientId || policy.clientId === clientId);
  select.innerHTML = [
    `<option value="">Sem apólice vinculada</option>`,
    ...policies.map(policy => `<option value="${safeText(policy.id)}">${safeText([policy.insurer, policy.product, policy.policyNumber].filter(Boolean).join(" | "), 220)}</option>`)
  ].join("");
  select.value = policies.some(policy => policy.id === currentValue) ? currentValue : "";
}

function resetClaimForm() {
  const form = document.querySelector("#claim-form");
  if (!form) return;
  form.reset();
  form.elements.id.value = "";
  const fileInput = document.querySelector("#claim-attachments");
  if (fileInput) fileInput.value = "";
  const title = document.querySelector("#claim-form-title");
  if (title) title.textContent = "Registrar sinistro";
  state.selectedClaim = null;
  renderClaimClientOptions();
  renderClaimPolicyOptions();
  renderClaimAttachmentList();
}

function fillClaimForm(claim) {
  const form = document.querySelector("#claim-form");
  if (!form || !claim) return;
  const normalized = normalizeClaim(claim);
  renderClaimClientOptions();
  form.elements.clientId.value = normalized.clientId;
  renderClaimPolicyOptions();
  Object.entries(normalized).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value ?? "";
  });
  const title = document.querySelector("#claim-form-title");
  if (title) title.textContent = "Editar sinistro";
  renderClaimAttachmentList(normalized.id);
  syncClaimAttachmentsFromBackend(normalized.id).catch(() => {});
}

function renderClaimAttachmentList(claimId = state.selectedClaim?.id || "") {
  const container = document.querySelector("#claim-attachment-list");
  if (!container) return;
  const currentAttachments = claimId ? attachmentsForClaim(claimId) : [];
  const pendingFiles = Array.from(document.querySelector("#claim-attachments")?.files || []);
  const existingHtml = currentAttachments.length ? currentAttachments.map(attachment => `
    <div class="attachment-chip">
      <button class="link-button download-claim-attachment" type="button" data-attachment-id="${safeText(attachment.id)}">${safeText(attachment.fileName, 180)}</button>
      <small>${formatNumberBR(Math.ceil((attachment.size || 0) / 1024))} KB</small>
      <button class="icon-button delete-claim-attachment" type="button" data-attachment-id="${safeText(attachment.id)}" title="Excluir anexo" aria-label="Excluir anexo">×</button>
    </div>
  `).join("") : "";
  const pendingHtml = pendingFiles.length ? `
    <div class="muted">A enviar ao salvar: ${pendingFiles.map(file => safeText(file.name, 120)).join(", ")}</div>
  ` : "";
  container.innerHTML = existingHtml || pendingHtml
    ? `${existingHtml}${pendingHtml}`
    : `<p class="muted">Nenhum documento anexado a este sinistro.</p>`;
}

function claimMatchesQuery(claim) {
  return matchesGlobalSearch(
    claim.clientName,
    claim.claimType,
    claim.insurer,
    claim.claimNumber,
    claim.description,
    claim.status,
    claim.nextAction,
    claim.notes
  );
}

function renderClaims() {
  renderClaimClientOptions();
  renderClaimPolicyOptions();
  const claimsList = state.claims || [];
  const openStatuses = new Set(["aberto", "analise", "documentacao_pendente"]);
  const pending = claimsList.filter(claim => openStatuses.has(claim.status)).length;
  const today = new Date().toISOString().slice(0, 10);
  const nextActionsDue = claimsList.filter(claim => claim.nextActionDate && claim.nextActionDate <= today && openStatuses.has(claim.status)).length;
  const totalEstimated = claimsList.reduce((sum, claim) => sum + claim.estimatedLoss, 0);
  const totalIndemnified = claimsList.reduce((sum, claim) => sum + claim.indemnifiedValue, 0);
  const summary = document.querySelector("#claims-summary");
  if (summary) {
    summary.innerHTML = [
      ["Total", claimsList.length, "sinistros cadastrados"],
      ["Pendentes", pending, "exigem acompanhamento"],
      ["Ações vencidas", nextActionsDue, "próxima ação até hoje"],
      ["Indenizado", formatCurrency(totalIndemnified), `${formatCurrency(totalEstimated)} estimado`]
    ].map(([label, value, note]) => `
      <article class="metric-card">
        <span>${safeText(label)}</span>
        <strong>${safeText(value)}</strong>
        <small>${safeText(note)}</small>
      </article>
    `).join("");
  }

  const filteredClaims = claimsList.filter(claimMatchesQuery);
  const list = document.querySelector("#claims-list");
  if (!list) return;
  list.innerHTML = filteredClaims.map(claim => `
    <article class="claim-item">
      <div>
        <strong>${safeText(claim.clientName, 160)}</strong>
        <p class="muted">${safeText(claimTypeLabel[claim.claimType] || claim.claimType)} · ${safeText(claim.insurer || "Seguradora a informar")} · ocorrência ${safeText(formatDateBR(claim.occurrenceDate) || "A informar")}</p>
        <p>${safeText(claim.description || "Sem descrição cadastrada.", 360)}</p>
        <small class="muted">${safeText(claim.nextAction ? `Próxima ação: ${claim.nextAction}${claim.nextActionDate ? ` em ${formatDateBR(claim.nextActionDate)}` : ""}` : "Sem próxima ação cadastrada.", 260)}</small>
        <small class="muted">${attachmentsForClaim(claim.id).length} anexo(s)</small>
      </div>
      <div class="claim-actions">
        <span class="risk-pill risk-${claimStatusRisk(claim.status)}">${safeText(claimStatusLabel[claim.status] || claim.status)}</span>
        <button class="secondary-button edit-claim" type="button" data-claim-id="${safeText(claim.id)}">Editar</button>
        <button class="secondary-button danger-button delete-claim" type="button" data-claim-id="${safeText(claim.id)}">Excluir</button>
      </div>
    </article>
  `).join("") || `<p class="muted">Nenhum sinistro real cadastrado para este corretor.</p>`;
}

function renderReports() {
  const filteredReports = reports
    .map((report, index) => ({ report, index }))
    .filter(item => matchesGlobalSearch(item.report[0], item.report[1]));

  document.querySelector("#reports-grid").innerHTML = filteredReports.map(({ report, index }) => {
    const reportKey = report[2];
    const range = getReportRange(reportKey);
    const dateFilters = reportSupportsDateRange(reportKey) ? `
        <div class="report-filter-grid" data-report-filter="${safeText(reportKey)}">
          <label>
            Data inicial
            <input type="date" data-report-start value="${safeText(range.startDate)}">
          </label>
          <label>
            Data final
            <input type="date" data-report-end value="${safeText(range.endDate)}">
          </label>
          <small>${safeText(dateRangeReportHints[reportKey] || "Filtra registros pela data disponível.")}</small>
        </div>
      ` : "";
    return `
    <article class="report-card">
      <h2>${report[0]}</h2>
      <p>${report[1]}</p>
      ${dateFilters}
      <button class="secondary-button report-action" type="button" data-report-index="${index}" data-report-key="${safeText(reportKey)}">Gerar relatório</button>
    </article>
  `;
  }).join("") || `<p class="muted">Nenhum relatorio encontrado para a busca atual.</p>`;

  document.querySelectorAll(".report-action").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      const card = button.closest(".report-card");
      const reportKey = button.dataset.reportKey || "";
      const startInput = card?.querySelector("[data-report-start]");
      const endInput = card?.querySelector("[data-report-end]");
      const startDate = startInput?.value || "";
      const endDate = endInput?.value || "";
      if (reportSupportsDateRange(reportKey)) {
        setReportRange(reportKey, startDate, endDate);
      }
      renderGeneratedReport(Number(button.dataset.reportIndex || 0), {
        startDate,
        endDate
      });
    });
  });
}

function renderSearchableViews() {
  renderQueue();
  renderPoliciesTable();
  renderClients();
  renderBirthdayReport();
  renderClosedPolicyClientOptions();
  renderClosedPolicyAnalysis();
  renderSimulatorClientOptions();
  resetAgendaForm();
  renderAgenda();
  renderComparisonOptions();
  renderClaims();
  renderInsurers();
  renderReports();
}

function syncClientFormFromSearch() {
  const client = findClientFromSearch();
  if (!client) return;
  if (state.selectedClient?.id === client.id && state.currentSection === "clientes") return;
  state.selectedClient = client;
  switchSection("clientes");
  renderClientProposal(client);
  fillClientForm(client, { scroll: false });
  const picker = document.querySelector("#crm-client-picker");
  if (picker) picker.value = client.id;
}

function buildReport(index) {
  const [title, description] = reports[index] || reports[0];
  const totalPremium = policies.reduce((sum, policy) => sum + policy.premium, 0);
  const totalCoverage = policies.reduce((sum, policy) => sum + policy.coverage, 0);
  const avgScore = Math.round(policies.reduce((sum, policy) => sum + policy.score, 0) / policies.length);
  const highRiskPolicies = policies.filter(policy => policy.risk === "alto");
  const renewalFocus = policies
    .slice()
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  return {
    title,
    description,
    generatedAt: new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "short",
      timeStyle: "short"
    }).format(new Date()),
    metrics: [
      ["ApÃ³lices avaliadas", policies.length],
      ["Prêmio monitorado", formatCurrency(totalPremium)],
      ["Cobertura total", formatCurrency(totalCoverage)],
      ["Score mÃ©dio IA", `${avgScore}/100`]
    ],
    highlights: [
      `${highRiskPolicies.length} apólice${highRiskPolicies.length === 1 ? "" : "s"} com risco alto exigem revisão prioritária.`,
      `Potencial de economia estimado em ${formatCurrency(Math.round(totalPremium * 0.084))}.`,
      "Recomenda-se validar clÃ¡usulas crÃ­ticas, franquias e limites antes das prÃ³ximas renovaÃ§Ãµes."
    ],
    policies: renewalFocus
  };
}

function parsePolicyYear(policy) {
  const match = String(policy.validUntil || "").match(/(\d{4})/);
  return match ? Number(match[1]) : null;
}

function estimateMathematicalReserve(policy) {
  return Math.round((policy.coverage * 0.028) + (policy.premium * 0.9));
}

function renewalWindow(policy) {
  const year = parsePolicyYear(policy);
  if (!year) return "Vigencia pendente";
  if (year <= 2026) return "Curto prazo";
  if (year <= 2028) return "Medio prazo";
  return "Longo prazo";
}

function buildReportSections(index, context) {
  const { highRiskPolicies, renewalFocus, longTermPolicies, reserveTotal, totalPremium } = context;
  const firstHighRisk = highRiskPolicies[0] || policies[0];
  const firstRenewal = renewalFocus[0] || policies[0];
  const sectionsByReport = [
    [
      {
        title: "Consolidacao de riscos",
        bullets: [
          `${highRiskPolicies.length} cliente(s) concentram vulnerabilidades criticas em clausulas, preco, franquia ou LGPD.`,
          `${longTermPolicies.length} apolice(s) tem vigencia longa ou sem revisao anual explicita; monitorar lacuna de protecao antes de 2029.`,
          `Cliente prioritario: ${firstHighRisk.client}, por ${firstHighRisk.issues.slice(0, 2).join("; ")}.`
        ]
      },
      {
        title: "Dashboard de ativos financeiros",
        rows: [
          ["Provisoes matematicas estimadas", formatCurrency(reserveTotal), "Soma simulada dos valores de resgate da carteira."],
          ["Reserva media por apolice", formatCurrency(Math.round(reserveTotal / policies.length)), "Usar como argumento de ativo financeiro."],
          ["Premio anual monitorado", formatCurrency(totalPremium), "Base para revisao de custo-beneficio."]
        ]
      }
    ],
    [
      {
        title: "Checklist de coberturas obrigatorias vs. contratadas",
        rows: policies.slice(0, 4).map(policy => [
          policy.client,
          policy.product,
          policy.product === "Responsabilidade Civil" ? "Validar extensao para atividade profissional" : "Validar invalidez, doencas graves e assistencia",
          policy.product === "Responsabilidade Civil" ? "Checar modalidade majorada para profissionais de saude" : "Checar condicoes especiais contratadas"
        ])
      },
      {
        title: "Riscos excluidos e desalinhamentos",
        bullets: [
          "Cruzar hobbies, viagens e atividade profissional com riscos excluidos como pandemias, fenomenos da natureza e praticas perigosas.",
          `Prioridade de auditoria: ${firstHighRisk.client}, pois o diagnostico aponta ${firstHighRisk.issues[0]}.`,
          "Quando houver atividade de saude, verificar invalidez acidental majorada e limitacoes por profissao."
        ]
      }
    ],
    [
      {
        title: "Custo-beneficio tecnico de premio",
        rows: policies.slice(0, 4).map(policy => [
          policy.client,
          `${formatNumberBR(policy.premium / policy.coverage * 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`,
          policy.risk === "alto" ? "Premio exige justificativa tecnica" : "Premio compativel com exposicao estimada",
          policy.score >= 80 ? "Boa eficiencia tecnica" : "Renegociar franquia, sublimites ou reenquadramento"
        ])
      },
      {
        title: "Premio nivelado, reenquadramento e juros",
        bullets: [
          "Comparar planos com premio nivelado contra reenquadramento etario anual em janela de 20 anos.",
          "Simular Prudential nivelado contra Bradesco com reenquadramento agressivo antes de recomendar troca apenas por preco inicial.",
          "Exibir taxa de juros da reserva matematica por seguradora; referencia de analise: MetLife 3% a.a. quando disponivel no produto."
        ]
      }
    ],
    [
      {
        title: "Mapa de documentacao por cobertura",
        rows: [
          ["Morte natural", "Certidao de obito, documentos pessoais, formulario de aviso, comprovantes dos beneficiarios"],
          ["Morte acidental", "Documentos de morte natural, boletim de ocorrencia, laudo do IML, CAT quando aplicavel"],
          ["Doencas graves", "Laudos medicos, exames comprobatorios, relatorio do especialista, historico clinico"],
          ["Invalidez acidental", "Relatorio medico, exames, boletim de ocorrencia e comprovacao de sequelas permanentes"]
        ]
      },
      {
        title: "Carencias e franquias criticas",
        bullets: [
          "Destacar carencia de 90 dias para doencas graves quando a condicao especial exigir espera.",
          "Destacar prazo de 2 anos para suicidio, quando aplicavel.",
          `Cliente para orientacao imediata: ${firstHighRisk.client}, por risco operacional e lacunas de documentacao.`
        ]
      }
    ],
    [
      {
        title: "Renovacao assistida alem da agenda",
        rows: renewalFocus.map(policy => [
          policy.client,
          policy.validUntil,
          renewalWindow(policy),
          policy.risk === "alto" ? "Renovar com revisao tecnica completa" : "Renovar com checklist de coberturas"
        ])
      },
      {
        title: "Idade de saida e conversao patrimonial",
        bullets: [
          "Alertar quando o segurado se aproximar de 65 ou 70 anos em coberturas com idade limite de permanencia.",
          "Identificar apolices temporarias proximas do fim e sugerir conversao para Vida Inteira/Vitalicia.",
          `Caso prioritario: ${firstRenewal.client}, pois combina score ${firstRenewal.score}/100 com janela de renovacao ${renewalWindow(firstRenewal).toLowerCase()}.`
        ]
      }
    ],
    [
      {
        title: "Auditoria de dados sensiveis",
        rows: policies.slice(0, 4).map(policy => [
          policy.client,
          "Dados medicos e financeiros",
          "Validar canal de Ouvidoria, DPO e retencao documental",
          policy.risk === "alto" ? "Prioridade alta" : "Prioridade normal"
        ])
      },
      {
        title: "Vida digital e diferenciais de assistencia",
        bullets: [
          "Verificar se a seguradora informa claramente canais de protecao de dados medicos e exercicio de direitos LGPD.",
          "Sugerir assistencia Gestor de Vida Digital do Bradesco como diferencial quando o cliente precisar organizar ativos digitais.",
          "Registrar consentimento, finalidade e retencao de laudos medicos usados na subscricao e no sinistro."
        ]
      }
    ]
  ];

  return sectionsByReport[index] || sectionsByReport[0];
}

function buildOperationalReport(key, title, description, options = {}) {
  const generatedAt = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date());
  const range = reportSupportsDateRange(key) ? getReportRange(key, options) : { startDate: "", endDate: "" };
  const periodLabel = reportPeriodLabel(range.startDate, range.endDate);
  const clients = state.clients || [];
  const closedPolicies = (state.closedPolicies || [])
    .filter(policy => isDateInReportRange(reportDateForClosedPolicy(policy, key), range.startDate, range.endDate));
  const agendaEvents = (state.agendaEvents || [])
    .filter(event => isDateInReportRange(event.scheduledAt, range.startDate, range.endDate));
  const claimsList = (state.claims || [])
    .filter(claim => isDateInReportRange(reportDateForClaim(claim), range.startDate, range.endDate));
  const realComparablePolicies = closedPolicies.map(closedPolicyToComparablePolicy);
  const totalClosedPremium = closedPolicies.reduce((sum, policy) => sum + policy.premium, 0);
  const totalClosedCoverage = closedPolicies.reduce((sum, policy) => sum + policy.coverage, 0);
  const averageClosedScore = closedPolicies.length
    ? Math.round(closedPolicies.reduce((sum, policy) => sum + policy.score, 0) / closedPolicies.length)
    : 0;
  const realHighRiskPolicies = closedPolicies.filter(policy => normalizeRiskValue(policy.risk) === "alto" || policy.score < 60);
  const realRenewalRows = closedPolicies
    .map(policy => {
      const renewalDate = dateFromBR(policy.validUntil);
      const days = daysUntilDate(renewalDate);
      return { policy, renewalDate, days };
    })
    .sort((a, b) => {
      if (a.days === null && b.days === null) return 0;
      if (a.days === null) return 1;
      if (b.days === null) return -1;
      return a.days - b.days;
    });
  const realRenewalFocus = realRenewalRows.filter(item => item.days === null || item.days <= 90);

  if (key === "executivo-real") {
    const agendaStatsValue = agendaStats(agendaEvents);
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Clientes CRM", clients.length],
        ["Apólices fechadas", closedPolicies.length],
        ["Prêmio anual real", formatCurrency(totalClosedPremium)],
        ["Renovações até 90 dias", realRenewalRows.filter(item => item.days !== null && item.days >= 0 && item.days <= 90).length]
      ],
      highlights: [
        closedPolicies.length ? "Relatório baseado somente nas apólices fechadas cadastradas pelo corretor." : "Ainda não há apólices fechadas cadastradas; o relatório não usa dados simulados.",
        `${realHighRiskPolicies.length} apólice(s) reais exigem revisão por score baixo ou risco alto.`,
        `${agendaStatsValue.pending} compromisso(s) pendente(s) na agenda comercial.`
      ],
      policies: realComparablePolicies.slice(0, 5),
      sections: [
        {
          title: "Resumo da carteira real",
          rows: [
            ["Capital segurado real", formatCurrency(totalClosedCoverage), "Soma das apólices fechadas cadastradas."],
            ["Score médio real", `${averageClosedScore}/100`, "Calculado apenas com apólices fechadas."],
            ["Agenda pendente", agendaStatsValue.pending, "Compromissos ainda não realizados."]
          ]
        }
      ]
    };
  }

  if (key === "auditoria-real") {
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Apólices auditadas", closedPolicies.length],
        ["Com observações", closedPolicies.filter(policy => policy.notes).length],
        ["Risco alto", realHighRiskPolicies.length],
        ["Score médio", `${averageClosedScore}/100`]
      ],
      highlights: [
        closedPolicies.length ? "Auditoria construída somente sobre apólices reais fechadas pelo corretor." : "Nenhuma apólice real fechada foi cadastrada para auditoria.",
        "Use as observações da apólice para registrar exclusões, carências, franquias e cláusulas sensíveis.",
        "Apólices sem observações devem ser complementadas antes da próxima revisão técnica."
      ],
      policies: realComparablePolicies.slice(0, 5),
      sections: [
        {
          title: "Auditoria de cláusulas por apólice real",
          rows: closedPolicies.length ? closedPolicies.map(policy => [
            policy.clientName,
            policy.product,
            policy.insurer || "Seguradora a informar",
            policy.notes || "Sem cláusulas/observações registradas",
            policy.risk === "alto" || policy.score < 60 ? "Revisão prioritária" : "Revisão normal"
          ]) : [["Sem apólices reais", "Cadastre apólices fechadas para gerar auditoria.", "", "", ""]]
        }
      ]
    };
  }

  if (key === "benchmark-real") {
    const premiumRates = closedPolicies
      .filter(policy => policy.coverage > 0)
      .map(policy => policy.premium / policy.coverage);
    const avgRate = premiumRates.length ? premiumRates.reduce((sum, rate) => sum + rate, 0) / premiumRates.length : 0;
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Apólices comparadas", closedPolicies.length],
        ["Prêmio anual real", formatCurrency(totalClosedPremium)],
        ["Capital segurado", formatCurrency(totalClosedCoverage)],
        ["Taxa média", avgRate ? `${formatNumberBR(avgRate * 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%` : "Sem base"]
      ],
      highlights: [
        periodLabel,
        closedPolicies.length ? "Benchmark calculado internamente apenas com apólices fechadas do corretor." : "Sem apólices reais para benchmark.",
        "A comparação é interna; não utiliza carteira simulada nem benchmark externo fictício.",
        "Apólices acima da taxa média interna devem ser revisadas quanto a cobertura, franquia e perfil de risco."
      ],
      policies: realComparablePolicies.slice(0, 5),
      sections: [
        {
          title: "Benchmark interno de prêmio",
          rows: closedPolicies.length ? closedPolicies.map(policy => {
            const rate = policy.coverage ? policy.premium / policy.coverage : 0;
            return [
              policy.clientName,
              policy.product,
              policy.insurer || "Seguradora a informar",
              formatCurrency(policy.premium),
              formatCurrency(policy.coverage),
              rate ? `${formatNumberBR(rate * 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%` : "Sem capital",
              avgRate && rate > avgRate ? "Acima da média interna" : "Dentro/abaixo da média interna"
            ];
          }) : [["Sem apólices reais", "Cadastre apólices fechadas para comparar prêmios.", "", "", "", "", ""]]
        }
      ]
    };
  }

  if (key === "sinistralidade-real") {
    const openClaims = claimsList.filter(claim => ["aberto", "analise", "documentacao_pendente"].includes(claim.status));
    const totalEstimatedLoss = claimsList.reduce((sum, claim) => sum + claim.estimatedLoss, 0);
    const totalIndemnified = claimsList.reduce((sum, claim) => sum + claim.indemnifiedValue, 0);
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Sinistros reais", claimsList.length],
        ["Pendentes", openClaims.length],
        ["Prejuízo estimado", formatCurrency(totalEstimatedLoss)],
        ["Indenizado", formatCurrency(totalIndemnified)]
      ],
      highlights: [
        periodLabel,
        "Este relatório usa somente sinistros reais cadastrados pelo corretor.",
        claimsList.length ? `${openClaims.length} sinistro(s) ainda exigem acompanhamento.` : "Não há sinistros cadastrados para este corretor.",
        totalEstimatedLoss > totalIndemnified ? "Há diferença entre prejuízo estimado e valor indenizado que merece acompanhamento." : "Valores indenizados acompanham ou superam a estimativa registrada."
      ],
      policies: claimsList.slice(0, 5).map(claim => ({
        client: claim.clientName,
        product: claimTypeLabel[claim.claimType] || claim.claimType,
        insurer: claim.insurer || "Seguradora a informar",
        premium: claim.estimatedLoss,
        coverage: claim.indemnifiedValue,
        deductible: 0,
        validUntil: claim.occurrenceDate,
        score: claim.status === "pago" || claim.status === "encerrado" ? 85 : 55,
        risk: claimStatusRisk(claim.status),
        status: claimStatusLabel[claim.status] || claim.status
      })),
      sections: [
        {
          title: "Sinistros cadastrados",
          rows: claimsList.length ? claimsList.map(claim => [
            claim.clientName,
            claimTypeLabel[claim.claimType] || claim.claimType,
            claim.insurer || "Seguradora a informar",
            formatDateBR(claim.occurrenceDate),
            claimStatusLabel[claim.status] || claim.status,
            formatCurrency(claim.estimatedLoss),
            claim.nextAction || "Sem próxima ação"
          ]) : [["Sem sinistros cadastrados", "Cadastre sinistros no módulo Sinistros para gerar este relatório.", "", "", "", "", ""]]
        }
      ]
    };
  }

  if (key === "renovacao-real") {
    const next90 = realRenewalRows.filter(item => item.days !== null && item.days >= 0 && item.days <= 90);
    const overdue = realRenewalRows.filter(item => item.days !== null && item.days < 0);
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Apólices reais", closedPolicies.length],
        ["Renovam em 90 dias", next90.length],
        ["Vencidas", overdue.length],
        ["Sem vigência", realRenewalRows.filter(item => item.days === null).length]
      ],
      highlights: [
        periodLabel,
        closedPolicies.length ? "Renovação assistida baseada somente nas apólices fechadas cadastradas pelo corretor." : "Nenhuma apólice real fechada foi cadastrada para renovação assistida.",
        next90.length ? `${next90.length} apólice(s) precisam de ação comercial nos próximos 90 dias.` : "Não há apólices reais vencendo nos próximos 90 dias.",
        overdue.length ? `${overdue.length} apólice(s) aparecem vencidas e precisam de regularização.` : "Nenhuma apólice vencida identificada pela vigência cadastrada."
      ],
      policies: realRenewalRows.map(item => closedPolicyToComparablePolicy(item.policy)).slice(0, 5),
      sections: [
        {
          title: "Fila real de renovação",
          rows: realRenewalRows.length ? realRenewalRows.map(({ policy, days }) => [
            policy.clientName,
            policy.product,
            policy.insurer || "Seguradora a informar",
            policy.validUntil || "Vigência a informar",
            days === null ? "Data não interpretada" : days < 0 ? `${Math.abs(days)} dia(s) vencida` : `${days} dia(s) até vencer`,
            policy.risk === "alto" || policy.score < 60 ? "Revisão técnica completa" : "Renovar com checklist de cobertura"
          ]) : [["Sem apólices reais", "Cadastre apólices fechadas para montar a fila de renovação.", "", "", "", ""]]
        }
      ]
    };
  }

  if (key === "lgpd-real") {
    const incomplete = clients.filter(client => incompleteClientFields(client).length).length;
    const clientsWithSensitiveNotes = clients.filter(client => /saúde|saude|médic|medic|doença|doenca|renda|patrim/i.test([
      client.healthNotes,
      client.familyHealthHistory,
      client.assetsSummary,
      client.notes
    ].join(" ")));
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Clientes", clients.length],
        ["Cadastros incompletos", incomplete],
        ["Com dados sensíveis", clientsWithSensitiveNotes.length],
        ["Apólices reais", closedPolicies.length]
      ],
      highlights: [
        "Checklist LGPD baseado nos clientes e apólices reais cadastrados pelo corretor.",
        clientsWithSensitiveNotes.length ? "Há registros com possíveis dados sensíveis em saúde, patrimônio ou renda." : "Não foram identificadas observações sensíveis nos campos analisados.",
        "Padronize consentimento, finalidade e retenção para documentos e dados de subscrição."
      ],
      policies: [],
      sections: [
        {
          title: "Checklist LGPD por cliente",
          rows: clients.length ? clients.map(client => [
            client.name,
            client.phone || client.email ? "Contato cadastrado" : "Contato pendente",
            incompleteClientFields(client).length ? `Campos pendentes: ${incompleteClientFields(client).join(", ")}` : "Cadastro essencial ok",
            /saúde|saude|médic|medic|doença|doenca|renda|patrim/i.test([client.healthNotes, client.familyHealthHistory, client.assetsSummary, client.notes].join(" ")) ? "Possui dados sensíveis" : "Sem sensibilidade evidente",
            "Revisar consentimento e retenção documental"
          ]) : [["Sem clientes reais", "Cadastre clientes para gerar checklist LGPD.", "", "", ""]]
        }
      ]
    };
  }

  if (key === "clientes") {
    const incomplete = clients.filter(client => incompleteClientFields(client).length).length;
    const totalCapital = clients.reduce((sum, client) => sum + calculateClientPricing(client).recommendedCoverage, 0);
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Clientes", clients.length],
        ["Cadastros incompletos", incomplete],
        ["Capital recomendado", formatCurrency(totalCapital)],
        ["Com contatos", clients.filter(client => client.phone || client.email).length]
      ],
      highlights: [
        `${incomplete} cadastro(s) precisam de complemento para melhorar a precisão das análises.`,
        `Capital recomendado consolidado de ${formatCurrency(totalCapital)} com base nos dados atuais do CRM.`,
        "Priorize clientes sem telefone, e-mail, renda ou necessidade mensal informada."
      ],
      policies: [],
      sections: [
        {
          title: "Carteira de clientes",
          rows: clients.map(client => {
            const pricing = calculateClientPricing(client);
            return [
              client.name,
              client.profile || "Perfil a definir",
              client.phone || client.email || "Contato pendente",
              incompleteClientFields(client).length ? "Cadastro incompleto" : "Cadastro essencial ok",
              formatCurrency(pricing.recommendedCoverage),
              formatCurrencyDetailed(pricing.monthlyPremium)
            ];
          })
        }
      ]
    };
  }

  if (key === "apolices-fechadas") {
    const totalPremium = closedPolicies.reduce((sum, policy) => sum + policy.premium, 0);
    const totalCoverage = closedPolicies.reduce((sum, policy) => sum + policy.coverage, 0);
    const avgScore = closedPolicies.length ? Math.round(closedPolicies.reduce((sum, policy) => sum + policy.score, 0) / closedPolicies.length) : 0;
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Apólices fechadas", closedPolicies.length],
        ["Prêmio anual", formatCurrency(totalPremium)],
        ["Capital segurado", formatCurrency(totalCoverage)],
        ["Score médio", `${avgScore}/100`]
      ],
      highlights: [
        periodLabel,
        closedPolicies.length ? "Relatório baseado nas apólices reais cadastradas pelo corretor." : "Ainda não há apólices fechadas cadastradas para este corretor.",
        "Use a coluna de observações para registrar coberturas, exclusões e pontos de melhoria.",
        "Apólices com score menor devem ser priorizadas para revisão de capital, franquia e cláusulas."
      ],
      policies: closedPolicies.map(closedPolicyToComparablePolicy).slice(0, 5),
      sections: [
        {
          title: "Apólices registradas",
          rows: closedPolicies.map(policy => [
            policy.clientName,
            policy.product,
            policy.insurer,
            policy.validUntil || "Vigência a informar",
            formatCurrency(policy.premium),
            formatCurrency(policy.coverage),
            `${policy.score}/100`,
            policy.notes || "Sem observações"
          ])
        }
      ]
    };
  }

  if (key === "agenda-periodo") {
    const filteredAgendaEvents = agendaEvents;
    const stats = agendaStats(filteredAgendaEvents);
    return {
      title,
      description,
      generatedAt,
      metrics: [
        ["Compromissos", stats.total],
        ["Pendentes", stats.pending],
        ["Realizados", stats.realized],
        ["Vendas", stats.sales]
      ],
      highlights: [
        periodLabel,
        `Taxa de fechamento atual: ${formatNumberBR(stats.closeRate, { maximumFractionDigits: 1 })}%.`,
        `Valor de propostas registradas: ${formatCurrency(stats.proposalValue)}.`,
        `Follow-ups em aberto ou recomendados: ${stats.followUps}.`
      ],
      policies: [],
      sections: [
        {
          title: "Agenda do corretor",
          rows: filteredAgendaEvents
            .slice()
            .sort((a, b) => agendaEventDate(a) - agendaEventDate(b))
            .map(event => [
              formatDateTimeBR(event.scheduledAt),
              event.clientName,
              event.product || "Produto a definir",
              event.contactType,
              agendaStatusLabel(event.status),
              agendaResultLabel(event.result),
              event.followUpDate ? formatDateBR(event.followUpDate) : "Sem follow-up"
            ])
        }
      ]
    };
  }

  const proposalRows = clients.map(client => {
    const pricing = calculateClientPricing(client);
    return [
      client.name,
      client.profile || "Perfil a definir",
      formatCurrency(pricing.recommendedCoverage),
      formatCurrencyDetailed(pricing.monthlyPremium),
      pricing.targetMonthlyPremium ? formatCurrencyDetailed(pricing.targetMonthlyPremium) : "Alvo a definir",
      pricing.factors.slice(0, 2).join(" ")
    ];
  });
  return {
    title,
    description,
    generatedAt,
    metrics: [
      ["Propostas potenciais", clients.length],
      ["Com prêmio alvo", clients.filter(client => client.monthlyPremium).length],
      ["Com capital atual", clients.filter(client => client.coverage).length],
      ["Capital recomendado", formatCurrency(clients.reduce((sum, client) => sum + calculateClientPricing(client).recommendedCoverage, 0))]
    ],
    highlights: [
      "Relatório montado a partir dos dados de proposta disponíveis no CRM.",
      "Clientes sem renda, necessidade mensal ou dependentes informados devem ter ADN complementado antes da proposta final.",
      "Use este relatório como fila de revisão comercial e técnica."
    ],
    policies: [],
    sections: [
      {
        title: "Propostas por cliente",
        rows: proposalRows
      }
    ]
  };
}

function buildDetailedReport(index, options = {}) {
  const [title, description, key] = reports[index] || reports[0];
  if (key) return buildOperationalReport(key, title, description, options);
  const totalPremium = policies.reduce((sum, policy) => sum + policy.premium, 0);
  const totalCoverage = policies.reduce((sum, policy) => sum + policy.coverage, 0);
  const reserveTotal = policies.reduce((sum, policy) => sum + estimateMathematicalReserve(policy), 0);
  const avgScore = Math.round(policies.reduce((sum, policy) => sum + policy.score, 0) / policies.length);
  const highRiskPolicies = policies.filter(policy => policy.risk === "alto");
  const longTermPolicies = policies.filter(policy => {
    const year = parsePolicyYear(policy);
    return !year || year >= 2029;
  });
  const renewalFocus = policies
    .slice()
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);
  const context = { highRiskPolicies, renewalFocus, longTermPolicies, reserveTotal, totalPremium };

  return {
    title,
    description,
    generatedAt: new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "short",
      timeStyle: "short"
    }).format(new Date()),
    metrics: [
      ["Apólices avaliadas", policies.length],
      ["Prêmio monitorado", formatCurrency(totalPremium)],
      ["Cobertura total", formatCurrency(totalCoverage)],
      ["Reserva estimada", formatCurrency(reserveTotal)],
      ["Score médio IA", `${avgScore}/100`]
    ],
    highlights: [
      `${highRiskPolicies.length} apólice${highRiskPolicies.length === 1 ? "" : "s"} com risco alto exigem revisão prioritária.`,
      `${longTermPolicies.length} apólice${longTermPolicies.length === 1 ? "" : "s"} precisam de trilha anual para evitar lacuna de proteção.`,
      `Provisões matemáticas estimadas em ${formatCurrency(reserveTotal)}, posicionando seguro como ativo financeiro.`,
      `Potencial de economia estimado em ${formatCurrency(Math.round(totalPremium * 0.084))}, condicionado a manter coberturas críticas.`
    ],
    policies: renewalFocus,
    sections: buildReportSections(index, context)
  };
}

function reportCellClass(value) {
  return /^[-+]?R\$\s/.test(String(value || "").trim()) ? ` class="money-cell"` : "";
}

function renderGeneratedReport(index, options = {}) {
  const report = buildDetailedReport(index, options);
  const container = document.querySelector("#generated-report");
  container.classList.remove("hidden");
  container.innerHTML = `
    <div class="report-preview-header">
      <div>
        <p class="eyebrow">Relatório gerado</p>
        <h2>${report.title}</h2>
        <p class="muted">${report.description}</p>
      </div>
      <div class="report-preview-actions">
        <button class="secondary-button" id="close-report-preview" type="button">Fechar</button>
        <button class="primary-button" id="print-report" type="button">Imprimir</button>
      </div>
    </div>

    <div class="printable-report" id="printable-report">
      <header class="print-header">
        <div class="document-brand-header">
          <img src="assets/logo-seguroweb.png" alt="SeguroWeb">
          <div>
            <p>SeguroWeb</p>
            <h1>${report.title}</h1>
            <span>Gerado em ${report.generatedAt}</span>
          </div>
        </div>
      </header>

      <section class="report-metrics">
        ${report.metrics.map(metric => `
          <div>
            <span>${metric[0]}</span>
            <strong>${metric[1]}</strong>
          </div>
        `).join("")}
      </section>

      <section class="report-section">
        <h2>Resumo executivo</h2>
        <ul>${report.highlights.map(item => `<li>${item}</li>`).join("")}</ul>
      </section>

      ${report.policies.length ? `<section class="report-section">
        <h2>Prioridades da carteira</h2>
        <table class="report-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Produto</th>
              <th>Risco</th>
              <th>Score</th>
              <th>Prêmio</th>
            </tr>
          </thead>
          <tbody>
            ${report.policies.map(policy => `
              <tr>
                <td>${safeText(policy.client)}</td>
                <td>${safeText(policy.product)}</td>
                <td>${safeText(riskLabel[normalizeRiskValue(policy.risk)])}</td>
                <td>${policy.score}/100</td>
                <td class="money-cell">${formatCurrency(policy.premium)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </section>` : ""}

      ${report.sections.map(section => `
        <section class="report-section">
          <h2>${safeText(section.title, 160)}</h2>
          ${section.bullets ? `<ul>${section.bullets.map(item => `<li>${safeText(item, 360)}</li>`).join("")}</ul>` : ""}
          ${section.rows ? `
            <table class="report-table">
              <tbody>
                ${section.rows.map(row => `
                  <tr>${row.map(cell => `<td${reportCellClass(cell)}>${safeText(cell, 360)}</td>`).join("")}</tr>
                `).join("")}
              </tbody>
            </table>
          ` : ""}
        </section>
      `).join("")}
    </div>
  `;
  document.querySelector("#print-report").addEventListener("click", event => {
    event.stopPropagation();
    printGeneratedReport();
  });
  document.querySelector("#close-report-preview").addEventListener("click", event => {
    event.stopPropagation();
    closeGeneratedReport();
  });
  sanitizeRenderedContent(container);
  container.scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Relatório gerado. Você pode revisar e imprimir.");
}

function closeGeneratedReport() {
  const container = document.querySelector("#generated-report");
  container.classList.add("hidden");
  container.innerHTML = "";
}

function isPrintMediaRule(rule) {
  const conditionText = rule.conditionText || "";
  const cssText = rule.cssText || "";
  return /\bprint\b/i.test(conditionText) || /^@media\s+print\b/i.test(cssText.trim());
}

function collectPrintStyles(options = {}) {
  const { includePrintMedia = true } = options;
  return Array.from(document.styleSheets).map(sheet => {
    try {
      return Array.from(sheet.cssRules).map(rule => {
        if (!includePrintMedia && isPrintMediaRule(rule)) {
          return "";
        }

        return rule.cssText;
      }).join("\n");
    } catch (error) {
      return "";
    }
  }).join("\n");
}

function collectPrintFrameStyles() {
  return `
    ${collectPrintStyles({ includePrintMedia: false })}
    @page {
      size: A4;
      margin: 10mm;
    }

    .proposal-page {
      min-height: 0 !important;
      page-break-after: always;
      break-after: page;
      page-break-inside: avoid;
      break-inside: avoid;
      border: 0 !important;
      border-radius: 0 !important;
      padding: 14px 0 !important;
      overflow: visible !important;
    }

    .proposal-technical-page {
      page-break-after: auto;
      break-after: auto;
      page-break-inside: auto;
      break-inside: auto;
    }

    .proposal-technical-page > section,
    .proposal-technical-page .proposal-score-section,
    .proposal-technical-page .proposal-facts,
    .proposal-technical-page .pricing-breakdown,
    .proposal-technical-page .proposal-calculation {
      page-break-inside: avoid;
      break-inside: avoid;
    }

    .proposal-technical-page h4 {
      page-break-after: avoid;
      break-after: avoid;
    }

    .proposal-page h1 {
      font-size: 2.42rem !important;
      line-height: 1.06 !important;
    }

    .proposal-page h2 {
      font-size: 1.62rem !important;
      line-height: 1.12 !important;
    }

    .proposal-cover {
      align-content: center;
      min-height: 900px !important;
    }

    .proposal-cover-brand img {
      width: 142px !important;
      max-height: 78px !important;
    }

    .proposal-cover-mark {
      right: -135px !important;
      top: 78px !important;
      width: 380px !important;
      height: 455px !important;
    }

    .allocation-pie {
      width: 310px !important;
    }

    .planning-pyramid {
      gap: 8px !important;
      max-width: 620px !important;
      margin: 0 auto !important;
    }

    .planning-pyramid div {
      min-height: 42px !important;
      padding: 11px 14px !important;
      margin: 0 auto !important;
      text-align: center !important;
    }

    .planning-pyramid div:nth-child(1) { width: 42% !important; }
    .planning-pyramid div:nth-child(2) { width: 64% !important; }
    .planning-pyramid div:nth-child(3) { width: 82% !important; }
    .planning-pyramid div:nth-child(4) { width: 98% !important; }

    .vida-list strong {
      width: 56px !important;
      font-size: 2.75rem !important;
    }

    .vida-list span {
      font-size: 1.42rem !important;
    }

    .needs-table {
      border-spacing: 2px !important;
      font-size: .58rem !important;
      table-layout: fixed !important;
      width: 100% !important;
    }

    .needs-table th,
    .needs-table td {
      padding: 4px 4px !important;
      white-space: nowrap !important;
    }

    .needs-table th:first-child {
      width: 31% !important;
    }

    .coverage-benefits {
      gap: 18px !important;
    }

    .coverage-layout {
      grid-template-columns: minmax(170px, .42fr) minmax(0, 1fr) !important;
      gap: 18px !important;
    }

    .coverage-list div {
      padding: 7px 10px !important;
    }

    .coverage-benefits span {
      padding: 7px 14px !important;
      max-width: 320px !important;
    }

    .proposal-scenario-table th,
    .proposal-scenario-table td {
      padding: 7px 8px !important;
    }

    @media print {
      body,
      body * {
        visibility: visible !important;
      }

      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
    }
  `;
}

function printGeneratedReport() {
  const report = document.querySelector("#printable-report");
  if (!report) {
    showToast("Gere um relatório antes de imprimir.");
    return;
  }

  const reportTitle = titleCasePt(report.querySelector(".print-header h1").textContent || document.querySelector("#generated-report h2").textContent || "Relatorio SeguroWeb");
  const previousDocumentTitle = document.title;
  const printDocumentTitle = `${reportTitle} - SeguroWeb _ Plataforma de Análise Inteligente de Seguros`;

  const frame = document.createElement("iframe");
  frame.className = "print-frame";
  frame.setAttribute("aria-hidden", "true");
  document.body.appendChild(frame);

  const frameDocument = frame.contentDocument || frame.contentWindow.document;
  frameDocument.open();
  frameDocument.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>${safeText(printDocumentTitle, 220)}</title>
        <style>
          ${collectPrintFrameStyles()}
          body {
            margin: 0;
            padding: 24px;
            background: #fff;
            color: #111;
          }
          .printable-report {
            border: 0;
            padding: 0;
          }
        </style>
      </head>
      <body>${report.outerHTML}</body>
    </html>
  `);
  frameDocument.close();

  window.setTimeout(() => {
    document.title = printDocumentTitle;
    frameDocument.title = printDocumentTitle;
    frame.contentWindow.focus();
    frame.contentWindow.print();
    showToast("Janela de impressão aberta para o relatório.");
    window.setTimeout(() => {
      frame.remove();
      document.title = previousDocumentTitle;
    }, 1600);
  }, 120);
}

function printClientProposal() {
  const proposal = document.querySelector("#printable-client-proposal");
  const client = state.selectedClient;
  if (!getProposalReferenceInsurer()) {
    showToast("Selecione a seguradora de referencia antes de imprimir a proposta.");
    return;
  }
  if (!proposal || !client) {
    showToast("Selecione um cliente antes de imprimir a proposta.");
    return;
  }

  const clientName = titleCasePt(plainText(client.name) || "Cliente");
  const previousDocumentTitle = document.title;
  const printDocumentTitle = `Proposta ${clientName} ${compactDateBR()} SeguroWeb _ Plataforma de Análise Inteligente de Seguros`;
  const frame = document.createElement("iframe");
  frame.className = "print-frame";
  frame.setAttribute("aria-hidden", "true");
  document.body.appendChild(frame);

  const frameDocument = frame.contentDocument || frame.contentWindow.document;
  frameDocument.open();
  frameDocument.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>${safeText(printDocumentTitle, 220)}</title>
        <style>
          ${collectPrintFrameStyles()}
          body { margin: 0; padding: 24px; background: #fff; color: #111; }
          .proposal-document { border: 0; padding: 0; box-shadow: none; }
        </style>
      </head>
      <body>${proposal.outerHTML}</body>
    </html>
  `);
  frameDocument.close();

  window.setTimeout(() => {
    document.title = printDocumentTitle;
    frameDocument.title = printDocumentTitle;
    frame.contentWindow.focus();
    frame.contentWindow.print();
    showToast("Janela de impressao aberta para a proposta.");
    window.setTimeout(() => {
      frame.remove();
      document.title = previousDocumentTitle;
    }, 1600);
  }, 120);
}

function renderAiConfig(config = state.aiConfig, options = {}) {
  const { syncForm = true } = options;
  const configured = hasAiKey(config);
  const statusDot = document.querySelector("#ai-status-dot");
  const statusLabel = document.querySelector("#ai-status-label");
  const settingsBadge = document.querySelector("#settings-ai-badge");
  const summary = document.querySelector("#ai-config-summary");
  const form = document.querySelector("#ai-settings-form");

  if (statusDot) statusDot.classList.toggle("ready", configured);
  if (statusLabel) statusLabel.textContent = configured ? "IA configurada" : "IA não configurada";
  if (settingsBadge) settingsBadge.textContent = configured ? "Configurada" : "Não configurada";

  if (form && syncForm) {
    form.provider.value = config.provider || "openai";
    form.model.value = config.model || "gpt-4.1-mini";
    form.endpoint.value = config.endpoint || "https://api.openai.com/v1";
    form.apiKey.value = "";
    form.apiKey.placeholder = configured ? "Chave salva no backend" : "Cole sua chave aqui";
  }

  if (summary) {
    summary.innerHTML = `
      <div class="config-line">
        <span>Status</span>
        <strong>${configured ? "Pronta para uso" : "Aguardando chave"}</strong>
      </div>
      <div class="config-line">
        <span>Provedor</span>
        <strong>${safeText(config.provider || "openai", 80)}</strong>
      </div>
      <div class="config-line">
        <span>Modelo</span>
        <strong>${safeText(config.model || "Nao definido", 120)}</strong>
      </div>
      <div class="config-line">
        <span>Endpoint</span>
        <strong>${safeText(config.endpoint || "Nao definido", 180)}</strong>
      </div>
      <div class="config-line">
        <span>Chave</span>
        <strong>${safeText(config.maskedKey || maskApiKey(config.apiKey), 80)}</strong>
      </div>
    `;
  }
}

function renderBrokerProfile(profile = state.brokerProfile, options = {}) {
  const { syncForm = true } = options;
  const configured = hasBrokerProfile(profile);
  const badge = document.querySelector("#broker-profile-badge");
  const form = document.querySelector("#broker-profile-form");
  const summary = document.querySelector("#broker-profile-summary");

  renderAuthUserSummary();

  if (badge) badge.textContent = configured ? "Configurado" : "Nao configurado";

  if (form && syncForm) {
    form.name.value = profile.name || "";
    form.susep.value = profile.susep || "";
    form.phone.value = profile.phone || "";
    form.email.value = profile.email || "";
    form.address.value = profile.address || "";
    if (form.referenceInsurerId) form.referenceInsurerId.value = findInsurerById(profile.referenceInsurerId) ? profile.referenceInsurerId : "";
    form.logoUrl.value = profile.logoUrl || "";
    form.signature.value = profile.signature || "";
  }

  if (summary) {
    const brokerInitial = safeText((profile.name || state.auth.user?.name || "C").slice(0, 1).toUpperCase(), 1);
    const photoUrl = brokerImageUrl(profile.logoUrl);
    const brokerPhoto = photoUrl
      ? `<img src="${safeText(photoUrl, 500000)}" alt="Foto do corretor" data-initial="${brokerInitial}">`
      : `<span>${brokerInitial}</span>`;
    summary.innerHTML = configured ? `
      <div class="broker-profile-card">
        <div class="broker-photo-preview">${brokerPhoto}</div>
        <div class="broker-profile-main">
          <span>Corretor</span>
          <strong>${safeText(profile.name || state.auth.user?.name || "Nao informado", 120)}</strong>
          <small>${safeText(profile.email || state.auth.user?.email || "E-mail nao informado", 140)}</small>
        </div>
      </div>
      <div class="broker-profile-line">
        <span>Nome</span>
        <strong>${safeText(profile.name || "Nao informado", 120)}</strong>
      </div>
      <div class="broker-profile-line">
        <span>SUSEP</span>
        <strong>${safeText(profile.susep || "Nao informado", 80)}</strong>
      </div>
      <div class="broker-profile-line">
        <span>Contato</span>
        <strong>${safeText([profile.phone, profile.email].filter(Boolean).join(" · ") || "Nao informado", 180)}</strong>
      </div>
      <div class="broker-profile-line">
        <span>Endereco</span>
        <strong>${safeText(profile.address || "Nao informado", 220)}</strong>
      </div>
      <div class="broker-profile-line">
        <span>Seguradora de referencia</span>
        <strong>${safeText(findInsurerById(profile.referenceInsurerId)?.name || profile.referenceInsurerName || "Selecionar na proposta", 180)}</strong>
      </div>
      <div class="broker-profile-line">
        <span>Assinatura</span>
        <strong>${safeText(brokerSignature(profile), 500)}</strong>
      </div>
    ` : `<p class="muted">Preencha o perfil profissional para personalizar mensagens, e-mails e materiais do corretor.</p>`;
    sanitizeRenderedContent(summary);
    summary.querySelectorAll(".broker-photo-preview img").forEach(image => {
      image.addEventListener("error", () => {
        const fallback = document.createElement("span");
        fallback.textContent = image.dataset.initial || "C";
        image.replaceWith(fallback);
      }, { once: true });
    });
  }
  if (syncForm) renderReferenceInsurerOptions();
}

function renderPricingCalibration(config = state.pricingCalibration) {
  const normalized = normalizePricingCalibration(config);
  const form = document.querySelector("#pricing-calibration-form");
  const badge = document.querySelector("#pricing-calibration-badge");
  const summary = document.querySelector("#pricing-calibration-summary");
  if (badge) {
    badge.textContent = normalized.applyIncomeFloor
      ? `${formatNumberBR(normalized.incomeMinPercent, { maximumFractionDigits: 1 })}% a ${formatNumberBR(normalized.incomeMaxPercent, { maximumFractionDigits: 1 })}%`
      : "Desativada";
  }
  if (summary) {
    summary.textContent = normalized.applyIncomeFloor
      ? `A renda familiar define a banda: mínimo ${formatNumberBR(normalized.incomeMinPercent, { maximumFractionDigits: 1 })}%, recomendado ${formatNumberBR(normalized.incomeTargetPercent, { maximumFractionDigits: 1 })}% e referência superior ${formatNumberBR(normalized.incomeMaxPercent, { maximumFractionDigits: 1 })}%. Fatores de risco podem elevar esses valores.`
      : "A precificação ficará apenas pela taxa técnica por capital segurado.";
  }
  if (form) {
    form.incomeMinPercent.value = normalized.incomeMinPercent;
    form.incomeTargetPercent.value = normalized.incomeTargetPercent;
    form.incomeMaxPercent.value = normalized.incomeMaxPercent;
    form.applyIncomeFloor.checked = normalized.applyIncomeFloor;
  }
}

function calculatePremium() {
  const form = document.querySelector("#simulator-form");
  if (!form) return;
  const selectedClient = state.clients.find(client => client.id === form.clientId?.value);
  const insured = Number(form.insuredValue.value);
  const severity = Number(form.severity.value);
  const claimCount = Number(form.claims.value);
  const deductible = Number(form.deductible.value);
  const riskFactor = 0.008 + severity * 0.0018 + claimCount * 0.0014;
  const deductibleDiscount = Math.min(deductible / insured, 0.08);
  const clientPricing = selectedClient ? calculateClientPricing(selectedClient) : null;
  const basePremium = Math.max(1200, insured * (riskFactor - deductibleDiscount * 0.28));
  const simulatedCalibration = selectedClient && clientPricing
    ? calibrateMonthlyPremium(basePremium / 12, clientPricing.incomeBasis, insured / Math.max(1, clientPricing.recommendedCoverage), clientPricing.actuarialRisk)
    : { monthlyPremium: basePremium / 12, annualPremium: basePremium };
  const premium = simulatedCalibration.annualPremium;
  const monthlyPremium = simulatedCalibration.monthlyPremium;
  const targetMonthlyPremium = clientPricing?.targetMonthlyPremium || 0;

  document.querySelector("#insured-output").textContent = formatCurrency(insured);
  document.querySelector("#severity-output").textContent = `${severity}/10`;
  document.querySelector("#claims-output").textContent = `${claimCount} evento${claimCount === 1 ? "" : "s"}`;
  document.querySelector("#deductible-output").textContent = formatCurrency(deductible);
  document.querySelector("#premium-estimate").textContent = formatCurrency(premium);
  document.querySelector("#pricing-note").textContent = selectedClient
    ? `Baseado em ${selectedClient.name}: ${formatCurrencyDetailed(monthlyPremium)} por mes, taxa tecnica de ${formatNumberBR(premium / insured * 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% sobre o valor segurado.`
    : `Taxa tecnica estimada de ${formatNumberBR(premium / insured * 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% sobre o valor segurado.`;

  const messages = [
    severity > 7 ? "Exigir plano de mitigacao antes da emissao." : "Perfil dentro da faixa tecnica esperada.",
    claimCount > 3 ? "Aplicar analise antifraude e revisao de franquia." : "Historico de sinistros administravel.",
    deductible < insured * 0.01 ? "Franquia baixa aumenta premio; simule uma franquia maior." : "Franquia compativel com reducao de premio."
  ];

  if (selectedClient && clientPricing) {
    messages.unshift(`Capital recomendado pelo CRM: ${formatCurrency(clientPricing.recommendedCoverage)}.`);
    if (targetMonthlyPremium) {
      messages.push(monthlyPremium > targetMonthlyPremium
        ? `Premio estimado acima do alvo do cliente em ${formatCurrencyDetailed(monthlyPremium - targetMonthlyPremium)} por mes.`
        : `Premio estimado dentro do alvo do cliente, com folga de ${formatCurrencyDetailed(targetMonthlyPremium - monthlyPremium)} por mes.`);
    } else {
      messages.push("Cliente sem premio alvo informado; use este resultado para calibrar a proposta.");
    }
  }

  document.querySelector("#pricing-recommendations").innerHTML = messages.map(message => `
    <div class="recommendation">${message}</div>
  `).join("");
}
function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = fixEncodingArtifacts(String(message || ""));
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function switchSection(sectionId) {
  renderAdminAccessControls();
  if (!isAdminUser() && sectionId === "administracao") {
    showToast("Area restrita a administradores.");
    sectionId = "visao-geral";
  }
  state.currentSection = sectionId;
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === sectionId));
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.section === sectionId));
  document.querySelector("#page-title").textContent = pageTitles[sectionId];
  const currentFeature = document.querySelector("#new-analysis");
  if (currentFeature) {
    currentFeature.textContent = sectionLabels[sectionId] || pageTitles[sectionId];
    currentFeature.setAttribute("aria-label", `Funcionalidade atual: ${sectionLabels[sectionId] || pageTitles[sectionId]}`);
  }
}

function downloadCsv(fileName, header, rows) {
  const csv = [header, ...rows].map(row => row.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function exportCsv() {
  const header = ["Cliente", "Produto", "Seguradora", "Numero", "Vigencia", "Premio", "Capital", "Franquia", "Score", "Status", "Observacoes"];
  const rows = state.closedPolicies.map(policy => [
    policy.clientName,
    policy.product,
    policy.insurer,
    policy.policyNumber,
    policy.validUntil,
    formatNumberBR(policy.premium, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    formatNumberBR(policy.coverage, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    formatNumberBR(policy.deductible, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    formatNumberBR(policy.score),
    policy.status,
    policy.notes
  ]);
  downloadCsv("apolices-seguroanalyzer.csv", header, rows);
  showToast("CSV exportado com as apolices fechadas do corretor.");
}

function exportClientsCsv() {
  const optionalHeader = ["Estado civil", "Regime de bens", "Educacao dependentes", "Responsabilidade familiar", "Profissao", "Empresa/cargo", "Seguros atuais", "Patrimonio", "Fumante", "Esportes/hobbies", "Historico saude", "Historico familiar", "Objetivos", "Beneficiarios", "Indicacoes"];
  const header = ["ID", "Cliente", "Documento", "Idade", "Data nascimento", "Telefone", "Email", "Conjuge", "Idade conjuge", "Nascimento conjuge", "Filho 1", "Nascimento filho 1", "Filho 2", "Nascimento filho 2", "Filho 3", "Nascimento filho 3", "Filho 4", "Nascimento filho 4", "Filho 5", "Nascimento filho 5", "Dependentes resumo", "Perfil", "Premio mensal", "Capital", "Reserva", "Renda mensal", "Necessidade mensal", "Anos protecao", "Dividas", "Reserva educacao", "Capital recomendado", "Premio estimado mensal", ...optionalHeader, "Status", "Observacoes"];
  const rows = state.clients.map(client => {
    const pricing = calculateClientPricing(client);
    return [
      client.id,
      client.name,
      client.document,
      client.age,
      formatDateBR(client.birthDate),
      client.phone,
      client.email,
      client.spouseName,
      client.spouseAge,
      formatDateBR(client.spouseBirthDate),
      client.children?.[0]?.name || "",
      formatDateBR(client.children?.[0]?.birthDate),
      client.children?.[1]?.name || "",
      formatDateBR(client.children?.[1]?.birthDate),
      client.children?.[2]?.name || "",
      formatDateBR(client.children?.[2]?.birthDate),
      client.children?.[3]?.name || "",
      formatDateBR(client.children?.[3]?.birthDate),
      client.children?.[4]?.name || "",
      formatDateBR(client.children?.[4]?.birthDate),
      formatChildren(client.children, client.dependents),
      client.profile,
      formatNumberBR(client.monthlyPremium, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(client.coverage, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(client.reserve, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(client.monthlyIncome, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(client.monthlyNeed, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(client.protectionYears),
      formatNumberBR(client.debts, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(client.educationFund, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(pricing.recommendedCoverage, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatNumberBR(pricing.monthlyPremium, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      ...clientOptionalFields.map(field => client[field] || ""),
      client.status,
      client.notes
    ];
  });
  downloadCsv("clientes-crm-seguroanalyzer.csv", header, rows);
  showToast("CRM exportado em CSV.");
}

function buildLocalDataBackup() {
  return {
    schema: "seguroAnalyzer.localDataBackup",
    version: 1,
    exportedAt: new Date().toISOString(),
    origin: window.location.origin,
    data: {
      "seguroAnalyzer.clients": state.clients,
      "seguroAnalyzer.brokerProfile": state.brokerProfile
    },
    notes: "Este backup exclui chaves de IA. Configure a IA novamente pelo backend seguro."
  };
}

function downloadJson(fileName, payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

function exportLocalDataBackup() {
  const date = new Date().toISOString().slice(0, 10);
  downloadJson(`seguroanalyzer-backup-${date}.json`, buildLocalDataBackup());
  showToast("Backup local exportado em JSON.");
}

function normalizeBackupPayload(payload) {
  const data = payload.data && typeof payload.data === "object" ? payload.data : payload;
  return {
    clients: Array.isArray(data?.["seguroAnalyzer.clients"]) ? data["seguroAnalyzer.clients"] : null,
    brokerProfile: data?.["seguroAnalyzer.brokerProfile"] && typeof data["seguroAnalyzer.brokerProfile"] === "object"
      ? data["seguroAnalyzer.brokerProfile"]
      : null
  };
}

async function restoreLocalDataFromBackup(payload) {
  const backup = normalizeBackupPayload(payload);
  if (!backup.clients && !backup.brokerProfile) {
    throw new Error("Backup invÃ¡lido ou sem dados migrÃ¡veis.");
  }

  if (backup.clients) {
    state.clients = backup.clients.map(sanitizeClient);
    saveClients();
    state.selectedClient = state.clients[0] || null;
  }

  if (backup.brokerProfile) {
    state.brokerProfile = normalizeBrokerProfile(backup.brokerProfile);
    if (state.auth.user) localStorage.setItem(scopedStorageKey("brokerProfile"), JSON.stringify(state.brokerProfile));
    try {
      await saveBrokerProfileToBackend(state.brokerProfile, { render: false });
    } catch (error) {
      // The local backup restore remains useful even when the backend is offline.
    }
  }

  renderClients();
  renderBirthdayReport();
  renderClientProposal();
  renderBrokerProfile();
  renderMigrationSummary();
}

function importLocalDataBackup(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        await restoreLocalDataFromBackup(JSON.parse(String(reader.result || "{}")));
        resolve();
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(new Error("NÃ£o foi possÃ­vel ler o arquivo de backup."));
    reader.readAsText(file, "utf-8");
  });
}

function renderMigrationSummary() {
  const summary = document.querySelector("#migration-summary");
  if (!summary) return;
  const configuredBroker = hasBrokerProfile(state.brokerProfile);
  summary.innerHTML = `
    <div class="config-line">
      <span>Clientes no navegador</span>
      <strong>${formatNumberBR(state.clients.length)}</strong>
    </div>
    <div class="config-line">
      <span>Perfil do corretor</span>
      <strong>${configuredBroker ? "Configurado" : "Não configurado"}</strong>
    </div>
    <div class="config-line">
      <span>Chave de IA</span>
      <strong>NÃ£o incluÃ­da no backup</strong>
    </div>
  `;
}

function normalizeText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function fileNameToClient(fileName) {
  const baseName = fileName.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
  return baseName
    .split(" ")
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function extractMoney(text, labels, fallback) {
  const normalized = normalizeText(text);
  for (const label of labels) {
    const pattern = new RegExp(`${label}[^0-9]{0,40}((:R\\$\\s*)[0-9.]+(:,[0-9]{2}))`, "i");
    const match = normalized.match(pattern);
    if (match) {
      const numeric = match[1].replace(/[R$\s.]/g, "").replace(",", ".");
      const value = Number(numeric);
      if (Number.isFinite(value) && value > 0) return Math.round(value);
    }
  }
  return fallback;
}

function extractNamedValue(text, labels, fallback) {
  const normalized = normalizeText(text);
  for (const label of labels) {
    const pattern = new RegExp(`${label}\\s*[:\\-]\\s*([^.;\\n]{4,80})`, "i");
    const match = normalized.match(pattern);
    if (match) return normalizeText(match[1]);
  }
  return fallback;
}

function inferProduct(text, fileName) {
  const source = `${text} ${fileName}`.toLowerCase();
  if (source.includes("frota") || source.includes("auto") || source.includes("veiculo")) return "Auto Frota";
  if (source.includes("residencial") || source.includes("imovel")) return "Residencial";
  if (source.includes("vida")) return "Vida";
  if (source.includes("cyber") || source.includes("cibern")) return "Cyber";
  if (source.includes("responsabilidade") || source.includes("civil")) return "Responsabilidade Civil";
  if (source.includes("condominio")) return "CondomÃ­nio";
  return "Empresarial";
}

function inferRisk(text, premium, coverage, deductible, fileSize) {
  const source = text.toLowerCase();
  const criticalWords = ["exclusao", "exclusÃ£o", "sinistro", "inadimpl", "agravamento", "franquia majorada", "ressalva"];
  const criticalHits = criticalWords.filter(word => source.includes(word)).length;
  const deductibleRate = coverage ? deductible / coverage : 0;
  const premiumRate = coverage ? premium / coverage : 0;

  if (criticalHits >= 3 || deductibleRate > 0.035 || premiumRate > 0.07 || fileSize > 3000000) return "alto";
  if (criticalHits >= 1 || deductibleRate > 0.015 || premiumRate > 0.035) return "medio";
  return "baixo";
}

function buildPolicyFromUpload(file, content = "") {
  const text = normalizeText(content);
  const fallbackCoverage = Math.max(300000, Math.round(file.size * 12));
  const coverage = extractMoney(text, ["importÃ¢ncia segurada", "importancia segurada", "valor segurado", "limite mÃ¡ximo", "limite maximo", "cobertura"], fallbackCoverage);
  const premium = extractMoney(text, ["prÃªmio", "premio", "custo anual", "valor do seguro"], Math.max(2400, Math.round(coverage * 0.028)));
  const deductible = extractMoney(text, ["franquia", "participaÃ§Ã£o obrigatÃ³ria", "participacao obrigatoria"], Math.max(1000, Math.round(coverage * 0.012)));
  const product = inferProduct(text, file.name);
  const client = extractNamedValue(text, ["segurado", "cliente", "contratante", "estipulante"], fileNameToClient(file.name));
  const insurer = extractNamedValue(text, ["seguradora", "companhia", "emitente"], "Seguradora importada");
  const risk = inferRisk(text, premium, coverage, deductible, file.size);
  const riskPenalty = { alto: 22, medio: 11, baixo: 4 }[risk];
  const score = Math.max(38, Math.min(96, Math.round(100 - riskPenalty - (deductible / coverage) * 220 - (premium / coverage) * 80)));
  const textAvailable = text.length > 80;
  const fileSizeKb = Math.max(1, Math.round(file.size / 1024));

  return {
    client,
    product,
    insurer,
    validUntil: extractNamedValue(text, ["vigÃªncia", "vigencia", "tÃ©rmino", "termino"], "A validar"),
    premium,
    coverage,
    deductible,
    score,
    risk,
    status: "AnÃ¡lise importada",
    issues: [
      textAvailable ? "Conteúdo textual lido e usado para estimar campos da apólice." : "Arquivo importado sem texto legível no navegador; análise baseada em metadados e nome do arquivo.",
      `Arquivo ${file.name} com ${fileSizeKb} KB processado na nova anÃ¡lise.`,
      `Franquia estimada em ${formatNumberBR(deductible / coverage * 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% da importÃ¢ncia segurada.`
    ],
    recommendations: [
      risk === "alto" ? "Priorizar revisão de exclusões, franquias e histórico de sinistros." : "Validar campos estimados contra a proposta original.",
      "Conferir seguradora, vigÃªncia e coberturas antes da emissÃ£o final.",
      "Salvar a anÃ¡lise na carteira para acompanhamento de renovaÃ§Ã£o."
    ]
  };
}

function commitPolicyAnalysis(policy) {
  const sanitizedPolicy = sanitizePolicy(policy);
  const existingIndex = policies.findIndex(item => item.client === sanitizedPolicy.client && item.product === sanitizedPolicy.product);
  if (existingIndex >= 0) {
    policies.splice(existingIndex, 1, sanitizedPolicy);
  } else {
    policies.unshift(sanitizedPolicy);
  }

  renderMetrics();
  renderQueue();
  renderPortfolio();
  renderPoliciesTable();
  renderAnalysis(sanitizedPolicy);
  renderComparisonOptions();
  sanitizeRenderedContent(document.body);
}

function updateManualForm(policy) {
  const form = document.querySelector("#manual-form");
  form.client.value = policy.client;
  form.product.value = [...form.product.options].some(option => option.value === policy.product) ? policy.product : "Empresarial";
  form.premium.value = policy.premium;
  form.coverage.value = policy.coverage;
  form.deductible.value = policy.deductible;
  form.risk.value = policy.risk;
}

function readUploadedPolicy(file) {
  return new Promise(resolve => {
    const isTextFile = file.type.startsWith("text/") || /\.(txt|csv|json)$/i.test(file.name);
    if (!isTextFile || file.size > MAX_TEXT_FILE_SIZE) {
      resolve("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => resolve("");
    reader.readAsText(file, "utf-8");
  });
}

async function enrichPolicyWithBackendAnalysis(file, content, policy) {
  try {
    const response = await apiRequest("/api/analyze-policy", {
      method: "POST",
      body: JSON.stringify({
        fileName: file.name,
        text: content,
        metadata: {
          size: file.size,
          type: file.type,
          client: policy.client,
          product: policy.product,
          premium: policy.premium,
          coverage: policy.coverage,
          deductible: policy.deductible
        }
      })
    });

    const analysis = response.analysis || {};
    return {
      ...policy,
      score: Number.isFinite(Number(analysis.score)) ? Number(analysis.score) : policy.score,
      risk: normalizeRiskValue(analysis.risk || policy.risk),
      issues: Array.isArray(analysis.issues) && analysis.issues.length ? analysis.issues : policy.issues,
      recommendations: Array.isArray(analysis.recommendations) && analysis.recommendations.length ? analysis.recommendations : policy.recommendations,
      status: analysis.source === "ai-provider" ? "Análise IA backend" : "Análise backend",
      backendSummary: plainText(analysis.summary, 1000)
    };
  } catch (error) {
    showToast(`Backend nÃ£o analisou o documento: ${error.message}`);
    return policy;
  }
}

function bindEvents() {
  document.querySelector("#show-login-form").addEventListener("click", () => {
    state.auth.pendingRegistrationEmail = "";
    showAuthForm("login");
  });
  document.querySelector("#show-register-form").addEventListener("click", () => {
    state.auth.pendingRegistrationEmail = "";
    showAuthForm("register");
  });
  document.querySelector("#show-pin-form").addEventListener("click", () => showAuthForm("pin"));

  const loginForm = document.querySelector("#login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitButton = form.querySelector("button[type='submit']");
      const data = Object.fromEntries(new FormData(form));
      if (submitButton) submitButton.disabled = true;
      renderAuthState("Validando acesso...");
      try {
        const authenticated = await loginUser(data.email, data.password);
        if (authenticated) {
          renderAuthenticatedApp();
          showToast("Login realizado com sucesso.");
        } else {
          renderAuthState("Nao foi possivel validar o usuario.");
        }
      } catch (error) {
        renderAuthState(error.message);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  const registerForm = document.querySelector("#register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitButton = form.querySelector("button[type='submit']");
      const data = Object.fromEntries(new FormData(form));
      if (data.password !== data.confirmPassword) {
        renderAuthState("A confirmacao da senha nao confere.");
        return;
      }
      if (String(data.password || "").length < 8) {
        renderAuthState("A senha deve ter pelo menos 8 caracteres.");
        return;
      }
      if (submitButton) submitButton.disabled = true;
      renderAuthState("Gerando PIN de confirmacao...");
      try {
        const response = await requestRegistrationPin(data);
        state.auth.pendingRegistrationEmail = response.email || data.email;
        const pinForm = document.querySelector("#pin-form");
        if (pinForm) pinForm.email.value = state.auth.pendingRegistrationEmail;
        showAuthForm("pin", response.message || "PIN enviado. Confira seu e-mail.");
      } catch (error) {
        renderAuthState(error.message);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  const pinForm = document.querySelector("#pin-form");
  if (pinForm) {
    pinForm.addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitButton = form.querySelector("button[type='submit']");
      const data = Object.fromEntries(new FormData(form));
      if (submitButton) submitButton.disabled = true;
      renderAuthState("Confirmando PIN...");
      try {
        const email = state.auth.pendingRegistrationEmail || data.email;
        const authenticated = await confirmRegistrationPin(email, data.pin);
        if (authenticated) {
          state.auth.pendingRegistrationEmail = "";
          renderAuthenticatedApp();
          showToast("Cadastro confirmado. Login realizado.");
        } else {
          renderAuthState("Nao foi possivel confirmar o cadastro.");
        }
      } catch (error) {
        renderAuthState(error.message);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  const logoutButton = document.querySelector("#logout-button");
  if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
      await logoutUser();
      showToast("Voce saiu da plataforma.");
    });
  }

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      switchSection(link.dataset.section);
    });
  });

  document.querySelector("#risk-filter").addEventListener("change", event => {
    state.riskFilter = event.target.value;
    renderQueue();
    renderPoliciesTable();
  });

  document.querySelector("#global-search").addEventListener("input", event => {
    state.search = event.target.value;
    renderSearchableViews();
    syncClientFormFromSearch();
  });

  document.querySelector("#crm-client-picker")?.addEventListener("change", event => {
    const client = state.clients.find(item => item.id === event.target.value);
    if (!client) return;
    loadClientIntoCrm(client, { scroll: false });
  });
  document.querySelector("#crm-prev-client")?.addEventListener("click", () => navigateCrmClient(-1));
  document.querySelector("#crm-next-client")?.addEventListener("click", () => navigateCrmClient(1));

  document.addEventListener("click", event => {
    const inspectButton = event.target.closest(".inspect-policy");
    if (inspectButton) {
      const policy = policies.find(item => item.client === inspectButton.dataset.client);
      renderAnalysis(policy);
      switchSection("analise");
    }

    const reportButton = event.target.closest(".report-action");
    if (reportButton) {
      const reportIndex = Number(reportButton.dataset.reportIndex || 0);
      renderGeneratedReport(reportIndex);
    }

    if (event.target.closest("#print-report")) {
      printGeneratedReport();
    }

    if (event.target.closest("#close-report-preview")) {
      closeGeneratedReport();
    }

    const crmTab = event.target.closest(".crm-tab");
    if (crmTab) {
      const tabName = crmTab.dataset.crmTab;
      document.querySelectorAll(".crm-tab").forEach(tab => tab.classList.toggle("active", tab === crmTab));
      document.querySelectorAll(".crm-tab-panel").forEach(panel => panel.classList.toggle("active", panel.dataset.crmPanel === tabName));
    }

    const proposalClientButton = event.target.closest(".proposal-client");
    if (proposalClientButton) {
      state.selectedClient = state.clients.find(client => client.id === proposalClientButton.dataset.clientId) || state.selectedClient;
      renderClientProposal();
      switchSection("clientes");
    }

    const editClientButton = event.target.closest(".edit-client");
    if (editClientButton) {
      const client = state.clients.find(item => item.id === editClientButton.dataset.clientId);
      if (client) {
        state.selectedClient = client;
        fillClientForm(client);
        renderClientProposal(client);
        switchSection("clientes");
        showToast("Cadastro carregado para edicao.");
      }
    }

    const deleteClientButton = event.target.closest(".delete-client");
    if (deleteClientButton) {
      deleteClient(deleteClientButton.dataset.clientId);
    }

    const analyzeClosedPolicyButton = event.target.closest(".analyze-closed-policy");
    if (analyzeClosedPolicyButton) {
      const policy = state.closedPolicies.find(item => item.id === analyzeClosedPolicyButton.dataset.policyId);
      if (policy) {
        state.selectedClosedPolicy = policy;
        renderClosedPolicyAnalysis(policy);
        showToast("Analise da apolice atualizada.");
      }
    }

    const editClosedPolicyButton = event.target.closest(".edit-closed-policy");
    if (editClosedPolicyButton) {
      const policy = state.closedPolicies.find(item => item.id === editClosedPolicyButton.dataset.policyId);
      if (policy) {
        state.selectedClosedPolicy = policy;
        fillClosedPolicyForm(policy);
        renderClosedPolicyAnalysis(policy);
        switchSection("apolices");
        showToast("Apolice carregada para edicao.");
      }
    }

    const deleteClosedPolicyButton = event.target.closest(".delete-closed-policy");
    if (deleteClosedPolicyButton) {
      const policyId = deleteClosedPolicyButton.dataset.policyId;
      deleteClosedPolicyFromBackend(policyId).then(() => {
        state.closedPolicies = state.closedPolicies.filter(policy => policy.id !== policyId);
        if (state.selectedClosedPolicy?.id === policyId) state.selectedClosedPolicy = state.closedPolicies[0] || null;
        renderOverview();
        renderPoliciesTable();
        renderClosedPolicyAnalysis();
        showToast("Apolice excluida.");
      }).catch(error => showToast(error.message));
    }

    const useClientButton = event.target.closest(".use-client");
    if (useClientButton) {
      const client = state.clients.find(item => item.id === useClientButton.dataset.clientId);
      if (client) {
        state.selectedClient = client;
        const policy = clientToPolicy(client);
        updateManualForm(policy);
        renderAnalysis(policy);
        renderClientProposal(client);
        const comparisonClient = document.querySelector("#comparison-client");
        if (comparisonClient) {
          comparisonClient.value = client.id;
          renderPolicyComparison();
        }
        resetClientForm();
        clearGlobalSearch();
        switchSection("analise");
        showToast("Cliente enviado para analise IA e formulario de proposta.");
      }
    }

    const agendaViewButton = event.target.closest(".agenda-view");
    if (agendaViewButton) {
      state.agendaView = agendaViewButton.dataset.agendaView || "day";
      renderAgenda();
    }

    const agendaDayButton = event.target.closest("[data-agenda-day]");
    if (agendaDayButton) {
      state.agendaFocusDate = agendaDayButton.dataset.agendaDay;
      document.querySelector("#agenda-form").elements.date.value = state.agendaFocusDate;
      renderAgenda();
    }

    const agendaSlotButton = event.target.closest(".agenda-slot");
    if (agendaSlotButton) {
      document.querySelector("#agenda-form").elements.time.value = agendaSlotButton.dataset.time;
      renderAgendaSuggestions();
    }

    const editAgendaButton = event.target.closest(".edit-agenda");
    if (editAgendaButton) {
      const agendaEvent = state.agendaEvents.find(item => item.id === editAgendaButton.dataset.agendaId);
      if (agendaEvent) fillAgendaForm(agendaEvent);
    }

    const resultAgendaButton = event.target.closest(".result-agenda");
    if (resultAgendaButton) {
      const agendaEvent = state.agendaEvents.find(item => item.id === resultAgendaButton.dataset.agendaId);
      if (agendaEvent) fillAgendaResultForm(agendaEvent);
    }

    const cancelAgendaButton = event.target.closest(".cancel-agenda");
    if (cancelAgendaButton) {
      const reason = window.prompt("Motivo do cancelamento:", "Reagendar contato");
      if (reason === null) return;
      apiRequest(`/api/agenda/${encodeURIComponent(cancelAgendaButton.dataset.agendaId)}/cancel`, {
        method: "POST",
        body: JSON.stringify({ reason })
      }).then(response => {
        if (response.event) {
          state.agendaEvents = mergeById(state.agendaEvents, [normalizeAgendaEvent(response.event)]);
          renderAgenda();
          showToast("Agendamento cancelado.");
        }
      }).catch(error => showToast(error.message));
    }

    const deleteAgendaButton = event.target.closest(".delete-agenda");
    if (deleteAgendaButton) {
      const id = deleteAgendaButton.dataset.agendaId;
      apiRequest(`/api/agenda/${encodeURIComponent(id)}`, { method: "DELETE" }).then(() => {
        state.agendaEvents = state.agendaEvents.filter(item => item.id !== id);
        renderAgenda();
        showToast("Agendamento excluido.");
      }).catch(error => showToast(error.message));
    }

    const editClaimButton = event.target.closest(".edit-claim");
    if (editClaimButton) {
      const claim = state.claims.find(item => item.id === editClaimButton.dataset.claimId);
      if (claim) {
        state.selectedClaim = claim;
        fillClaimForm(claim);
        switchSection("sinistros");
        showToast("Sinistro carregado para edicao.");
      }
    }

    const deleteClaimButton = event.target.closest(".delete-claim");
    if (deleteClaimButton) {
      const claimId = deleteClaimButton.dataset.claimId;
      deleteClaimFromBackend(claimId).then(() => {
        state.claims = state.claims.filter(claim => claim.id !== claimId);
        if (state.selectedClaim?.id === claimId) state.selectedClaim = null;
        renderClaims();
        showToast("Sinistro excluido.");
      }).catch(error => showToast(error.message));
    }

    const downloadClaimAttachmentButton = event.target.closest(".download-claim-attachment");
    if (downloadClaimAttachmentButton) {
      const attachment = state.claimAttachments.find(item => item.id === downloadClaimAttachmentButton.dataset.attachmentId);
      downloadClaimAttachment(attachment);
    }

    const deleteClaimAttachmentButton = event.target.closest(".delete-claim-attachment");
    if (deleteClaimAttachmentButton) {
      const attachmentId = deleteClaimAttachmentButton.dataset.attachmentId;
      deleteClaimAttachmentFromBackend(attachmentId).then(() => {
        state.claimAttachments = state.claimAttachments.filter(attachment => attachment.id !== attachmentId);
        renderClaimAttachmentList();
        renderClaims();
        showToast("Anexo excluido.");
      }).catch(error => showToast(error.message));
    }

    const editInsurerButton = event.target.closest(".edit-insurer");
    if (editInsurerButton) {
      const insurer = state.insurers.find(item => item.id === editInsurerButton.dataset.insurerId);
      if (insurer) {
        fillInsurerForm(insurer);
        showToast("Seguradora carregada para edição.");
      }
    }

    const deleteInsurerDocumentButton = event.target.closest(".delete-insurer-document");
    if (deleteInsurerDocumentButton) {
      const insurerId = deleteInsurerDocumentButton.dataset.insurerId;
      const documentId = deleteInsurerDocumentButton.dataset.documentId;
      const insurer = state.insurers.find(item => item.id === insurerId);
      const documentItem = insurer?.conditionDocuments?.find(item => item.id === documentId);
      const documentName = documentItem?.fileName || "documento";
      if (!window.confirm(`Excluir apenas este PDF da seguradora?\n\n${documentName}`)) return;
      deleteInsurerDocumentFromBackend(insurerId, documentId).then(updatedInsurer => {
        if (updatedInsurer) {
          const index = state.insurers.findIndex(item => item.id === updatedInsurer.id);
          if (index >= 0) state.insurers.splice(index, 1, updatedInsurer);
        }
        renderInsurers();
        renderInsurerOptions();
        renderInsurerEditStatus();
        showToast("Documento excluído da seguradora.");
      }).catch(error => showToast(error.message));
      return;
    }

    const deleteInsurerButton = event.target.closest(".delete-insurer");
    if (deleteInsurerButton) {
      const insurerId = deleteInsurerButton.dataset.insurerId;
      deleteInsurerFromBackend(insurerId).then(() => {
        state.insurers = state.insurers.filter(insurer => insurer.id !== insurerId);
        renderInsurers();
        renderInsurerOptions();
        showToast("Seguradora excluída da base técnica.");
      }).catch(error => showToast(error.message));
    }

    const adminRoleButton = event.target.closest(".admin-role-toggle");
    if (adminRoleButton) {
      const userId = adminRoleButton.dataset.userId;
      const role = adminRoleButton.dataset.role;
      const targetUser = state.adminUsers.find(item => item.id === userId);
      const label = role === "admin" ? "conceder privilégio de admin" : "remover privilégio de admin";
      if (!window.confirm(`Confirma ${label} para ${targetUser?.email || "este usuário"}?`)) return;
      adminRoleButton.disabled = true;
      setUserRoleInBackend(userId, role).then(() => {
        renderAdminPanel();
        syncAdminDataFromBackend();
        showToast("Privilégio atualizado.");
      }).catch(error => {
        adminRoleButton.disabled = false;
        showToast(error.message);
      });
    }

    const overviewBirthdayButton = event.target.closest(".overview-birthday-client");
    if (overviewBirthdayButton) {
      const client = state.clients.find(item => item.id === overviewBirthdayButton.dataset.clientId);
      if (!client) return;
      state.selectedClient = client;
      fillClientForm(client);
      switchSection("clientes");
      showToast(`Cadastro de ${client.name} aberto.`);
    }
  });

  document.querySelector("#insurer-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const existing = state.insurers.find(insurer => insurer.id === data.id) || {};
    const submitButton = form.querySelector("button[type='submit']");
    if (submitButton) submitButton.disabled = true;
    try {
      const newConditionDocuments = await readInsurerPdfFiles(form.elements.conditionFiles.files);
      const priceFile = await readInsurerPdfFile(form.elements.priceTableFile.files[0]);
      const conditionDocuments = newConditionDocuments;
      const normalizedNewName = normalizeInsurerNameForDuplicate(data.name);
      const duplicate = state.insurers.find(insurer =>
        insurer.id !== data.id &&
        normalizeInsurerNameForDuplicate(insurer.name) === normalizedNewName
      );
      if (duplicate) {
        showToast(`A seguradora "${duplicate.name}" já está cadastrada. Use Editar para acrescentar documentos.`);
        return;
      }
      const payload = normalizeInsurer({
        id: data.id || `SEG-${Date.now()}`,
        name: data.name,
        notes: data.notes,
        conditionDocuments,
        generalConditionsFileName: conditionDocuments[0]?.fileName || "",
        generalConditionsMimeType: conditionDocuments[0]?.mimeType || "",
        generalConditionsSize: conditionDocuments[0]?.size || 0,
        generalConditionsBase64: conditionDocuments[0]?.contentBase64 || "",
        priceTableFileName: priceFile?.fileName || existing.priceTableFileName || "",
        priceTableMimeType: priceFile?.mimeType || existing.priceTableMimeType || "",
        priceTableSize: priceFile?.size || existing.priceTableSize || 0,
        priceTableBase64: priceFile?.contentBase64 || existing.priceTableBase64 || ""
      });
      if (!payload.name) {
        showToast("Informe o nome da seguradora.");
        return;
      }
      const saved = await saveInsurerToBackend(payload);
      const existingIndex = state.insurers.findIndex(insurer => insurer.id === saved.id);
      if (existingIndex >= 0) state.insurers.splice(existingIndex, 1, saved);
      else state.insurers.push(saved);
      state.insurers.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
      renderInsurers();
      renderInsurerOptions();
      resetInsurerForm();
      showToast("Seguradora salva na base técnica.");
    } catch (error) {
      showToast(error.message);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });

  document.querySelector("#clear-insurer-form").addEventListener("click", resetInsurerForm);
  document.querySelector("#insurer-form").addEventListener("change", event => {
    if (event.target?.matches("input[type='file']")) renderSelectedInsurerFiles();
  });

  document.querySelector("#client-form").addEventListener("submit", async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const client = sanitizeClient({
      id: data.id || `CRM-${String(Date.now()).slice(-6)}`,
      name: data.name,
      document: data.document,
      age: data.age,
      birthDate: data.birthDate,
      gender: data.gender,
      phone: data.phone,
      email: data.email,
      spouseName: data.spouseName,
      spouseAge: data.spouseAge,
      spouseBirthDate: data.spouseBirthDate,
      children: [1, 2, 3, 4, 5].map(index => ({
        name: data[`child${index}Name`],
        birthDate: data[`child${index}BirthDate`]
      })),
      profile: data.profile,
      monthlyPremium: data.monthlyPremium,
      coverage: data.coverage,
      reserve: data.reserve,
      monthlyIncome: data.monthlyIncome,
      spouseMonthlyIncome: data.spouseMonthlyIncome,
      extraMonthlyIncome: data.extraMonthlyIncome,
      deathPensionIncome: data.deathPensionIncome,
      weightKg: data.weightKg,
      heightCm: data.heightCm,
      monthlyNeed: data.monthlyNeed,
      protectionYears: data.protectionYears,
      debts: data.debts,
      educationFund: data.educationFund,
      ...clientDeathCoverageFields.reduce((fields, [field]) => {
        fields[field] = data[field];
        return fields;
      }, {}),
      ...clientCoverageComponentFields.reduce((fields, [field]) => {
        fields[field] = data[field];
        return fields;
      }, {}),
      ...clientOptionalFields.reduce((fields, field) => {
        fields[field] = data[field];
        return fields;
      }, {}),
      status: "Cliente cadastrado",
      notes: data.notes
    });
    const duplicateClient = findDuplicateClient(client);
    if (duplicateClient) {
      showToast(duplicateClient.message);
      return;
    }
    const existingIndex = state.clients.findIndex(item => item.id === client.id || (item.document && item.document === client.document));
    if (existingIndex >= 0) state.clients.splice(existingIndex, 1, client);
    else state.clients.unshift(client);
    state.selectedClient = client;
    saveClients();
    await persistClientToBackend(client);
    resetClientForm();
    clearGlobalSearch({ render: false });
    renderSearchableViews();
    showToast(existingIndex >= 0 ? "Cadastro do cliente atualizado." : "Cliente salvo na carteira CRM.");
  });

  document.querySelector("#clear-client-form").addEventListener("click", () => {
    resetClientForm();
    clearGlobalSearch();
  });

  document.querySelector("#closed-policy-form").addEventListener("submit", async event => {
    event.preventDefault();
    const policy = readClosedPolicyForm();
    if (!policy.clientId) {
      showToast("Selecione o cliente da apolice.");
      return;
    }
    if (!policy.insurer) {
      showToast("Informe a seguradora da apolice.");
      return;
    }
    try {
      const savedPolicy = await saveClosedPolicyToBackend(policy);
      const existingIndex = state.closedPolicies.findIndex(item => item.id === savedPolicy.id);
      if (existingIndex >= 0) state.closedPolicies.splice(existingIndex, 1, savedPolicy);
      else state.closedPolicies.unshift(savedPolicy);
      state.closedPolicies = state.closedPolicies.map(normalizeClosedPolicy);
      state.selectedClosedPolicy = savedPolicy;
      resetClosedPolicyForm();
      renderOverview();
      renderPoliciesTable();
      renderClosedPolicyAnalysis(savedPolicy);
      showToast("Apolice fechada salva na carteira.");
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#clear-closed-policy-form").addEventListener("click", () => {
    resetClosedPolicyForm();
    state.selectedClosedPolicy = state.closedPolicies[0] || null;
    renderClosedPolicyAnalysis();
  });

  document.querySelector("#claim-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const client = state.clients.find(item => item.id === data.clientId);
    if (!client) {
      showToast("Selecione o cliente do sinistro.");
      return;
    }
    if (!data.occurrenceDate || !data.description) {
      showToast("Informe a data da ocorrencia e a descricao do sinistro.");
      return;
    }
    const selectedPolicy = state.closedPolicies.find(policy => policy.id === data.policyId);
    const claim = normalizeClaim({
      ...data,
      clientName: client.name,
      insurer: data.insurer || selectedPolicy?.insurer || ""
    });
    try {
      const savedClaim = await saveClaimToBackend(claim);
      const files = Array.from(document.querySelector("#claim-attachments")?.files || []);
      const savedAttachments = [];
      for (const file of files) {
        const attachment = await readClaimAttachmentFile(file);
        if (attachment) {
          savedAttachments.push(await saveClaimAttachmentToBackend({
            ...attachment,
            claimId: savedClaim.id,
            clientId: savedClaim.clientId
          }));
        }
      }
      const existingIndex = state.claims.findIndex(item => item.id === savedClaim.id);
      if (existingIndex >= 0) state.claims.splice(existingIndex, 1, savedClaim);
      else state.claims.unshift(savedClaim);
      state.claimAttachments = [
        ...state.claimAttachments.filter(attachment => attachment.claimId !== savedClaim.id),
        ...attachmentsForClaim(savedClaim.id),
        ...savedAttachments
      ];
      state.claims = state.claims.map(normalizeClaim);
      state.selectedClaim = savedClaim;
      resetClaimForm();
      renderClaims();
      showToast(files.length ? `Sinistro salvo com ${files.length} anexo(s).` : "Sinistro salvo.");
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#claim-client").addEventListener("change", renderClaimPolicyOptions);
  document.querySelector("#claim-policy").addEventListener("change", event => {
    const policy = state.closedPolicies.find(item => item.id === event.target.value);
    const form = document.querySelector("#claim-form");
    if (policy && form) {
      form.elements.clientId.value = policy.clientId;
      form.elements.insurer.value = policy.insurer || form.elements.insurer.value;
      renderClaimPolicyOptions();
      form.elements.policyId.value = policy.id;
    }
  });
  document.querySelector("#clear-claim-form").addEventListener("click", resetClaimForm);
  document.querySelector("#claim-attachments").addEventListener("change", () => renderClaimAttachmentList());

  document.querySelector("#agenda-form").addEventListener("submit", async event => {
    event.preventDefault();
    const baseEvent = readAgendaForm();
    try {
      const events = recurringAgendaEvents(baseEvent);
      await saveAgendaEventsToBackend(events);
      resetAgendaForm();
      showToast(events.length === 1 ? "Agendamento salvo." : `${events.length} agendamentos recorrentes salvos.`);
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#agenda-form").addEventListener("change", event => {
    if (event.target.name === "date") {
      state.agendaFocusDate = event.target.value || state.agendaFocusDate;
    }
    renderAgendaSuggestions();
  });

  document.querySelector("#clear-agenda-form").addEventListener("click", resetAgendaForm);

  document.querySelector("#agenda-result-form").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await apiRequest(`/api/agenda/${encodeURIComponent(data.id)}/result`, {
        method: "POST",
        body: JSON.stringify({
          status: data.status,
          result: data.result,
          actualDurationMinutes: data.actualDurationMinutes,
          proposalValue: data.proposalValue,
          estimatedCommission: data.estimatedCommission,
          followUpDate: data.followUpDate,
          resultNotes: data.resultNotes
        })
      });
      if (response.event) {
        state.agendaEvents = mergeById(state.agendaEvents, [normalizeAgendaEvent(response.event)]);
        resetAgendaResultForm();
        renderAgenda();
        showToast("Resultado registrado na agenda.");
      }
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#cancel-result-form").addEventListener("click", resetAgendaResultForm);

  document.querySelector("#agenda-status-filter").addEventListener("change", event => {
    state.agendaStatusFilter = event.target.value;
    renderAgenda();
  });

  document.querySelector("#agenda-prev").addEventListener("click", () => {
    const date = agendaDate();
    if (state.agendaView === "month") date.setMonth(date.getMonth() - 1);
    else if (state.agendaView === "week") date.setDate(date.getDate() - 7);
    else date.setDate(date.getDate() - 1);
    state.agendaFocusDate = inputDate(date);
    resetAgendaForm();
    renderAgenda();
  });

  document.querySelector("#agenda-today").addEventListener("click", () => {
    state.agendaFocusDate = inputDate(new Date());
    resetAgendaForm();
    renderAgenda();
  });

  document.querySelector("#agenda-next").addEventListener("click", () => {
    const date = agendaDate();
    if (state.agendaView === "month") date.setMonth(date.getMonth() + 1);
    else if (state.agendaView === "week") date.setDate(date.getDate() + 7);
    else date.setDate(date.getDate() + 1);
    state.agendaFocusDate = inputDate(date);
    resetAgendaForm();
    renderAgenda();
  });

  document.querySelector("#overview-agenda-open").addEventListener("click", () => {
    state.agendaView = "day";
    state.agendaFocusDate = inputDate(new Date());
    resetAgendaForm();
    renderAgenda();
    switchSection("agenda");
  });

  document.querySelector("#print-client-proposal").addEventListener("click", printClientProposal);
  document.querySelector("#proposal-reference-insurer").addEventListener("change", event => {
    state.proposalReferenceInsurerId = event.currentTarget.value;
    renderClientProposal();
  });
  document.querySelector("#export-clients").addEventListener("click", exportClientsCsv);

  document.querySelector("#manual-form").addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const premium = safeNumber(data.premium, 0, 0, 1000000000);
    const coverage = safeNumber(data.coverage, 1, 1, 10000000000);
    const deductible = safeNumber(data.deductible, 0, 0, coverage);
    const risk = normalizeRiskValue(data.risk);
    const riskPenalty = { alto: 18, medio: 9, baixo: 2 }[risk];
    const score = Math.max(42, Math.min(96, Math.round(100 - riskPenalty - (deductible / coverage) * 180)));
    const policy = {
      client: plainText(data.client, 120),
      product: plainText(data.product, 80),
      insurer: "AnÃ¡lise importada",
      validUntil: "A definir",
      premium,
      coverage,
      deductible,
      score,
      risk,
      status: "AnÃ¡lise simulada",
      issues: [
        `Franquia representa ${formatNumberBR(deductible / coverage * 100, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}% da importÃ¢ncia segurada.`,
        premium / coverage > 0.06 ? "Prêmio acima do padrão estimado para a cobertura." : "Prêmio compatível com a cobertura informada.",
        risk === "alto" ? "Perfil exige validação documental e mitigadores." : "Perfil sem bloqueios críticos."
      ],
      recommendations: [
        "Comparar condiÃ§Ãµes com seguradoras alternativas.",
        "Validar exclusÃµes e sublimites antes da emissÃ£o.",
        "Registrar trilha de aprovaÃ§Ã£o para auditoria."
      ]
    };
    commitPolicyAnalysis(policy);
    showToast("AnÃ¡lise concluÃ­da com diagnÃ³stico estruturado.");
  });

  document.querySelector("#comparison-form").addEventListener("submit", event => {
    event.preventDefault();
    renderPolicyComparison();
    showToast("Analise competitiva gerada para apoiar o fechamento.");
  });

  document.querySelector("#comparison-form").addEventListener("change", renderPolicyComparison);

  document.querySelector("#our-comparison-file").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      showToast(`Processando nossa proposta: ${file.name}`);
      await addComparisonDocument(file, "ours");
      showToast("Nossa proposta foi carregada para comparacao.");
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#competitor-comparison-file").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      showToast(`Processando documento concorrente: ${file.name}`);
      await addComparisonDocument(file, "competitor");
      showToast("Documento concorrente foi carregado para comparacao.");
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#swap-comparison").addEventListener("click", () => {
    const selectA = document.querySelector("#compare-policy-a");
    const selectB = document.querySelector("#compare-policy-b");
    const currentA = selectA.value;
    selectA.value = selectB.value;
    selectB.value = currentA;
    renderPolicyComparison();
  });

  document.querySelector("#print-comparison").addEventListener("click", printPolicyComparison);
  document.querySelector("#print-analysis").addEventListener("click", printPolicyAnalysis);

  document.querySelector("#policy-file").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (file) {
      showToast(`Processando "${file.name}" para nova anÃ¡lise.`);
      const content = await readUploadedPolicy(file);
      const policy = await enrichPolicyWithBackendAnalysis(file, content, buildPolicyFromUpload(file, content));
      updateManualForm(policy);
      commitPolicyAnalysis(policy);
      showToast(`AnÃ¡lise de "${file.name}" adicionada Ã  carteira.`);
    }
  });

  document.querySelector("#open-ai-settings").addEventListener("click", () => switchSection("configuracoes"));
  const aiSettingsForm = document.querySelector("#ai-settings-form");
  aiSettingsForm.addEventListener("input", event => {
    renderAiConfig(readAiConfigFromForm(event.currentTarget), { syncForm: false });
  });
  aiSettingsForm.addEventListener("change", event => {
    renderAiConfig(readAiConfigFromForm(event.currentTarget), { syncForm: false });
  });
  aiSettingsForm.addEventListener("submit", async event => {
    event.preventDefault();
    const data = readAiConfigFromForm(event.currentTarget);
    try {
      await saveAiConfig(data);
      showToast("ConfiguraÃ§Ã£o da IA salva no backend seguro.");
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#test-ai-config").addEventListener("click", async () => {
    const form = document.querySelector("#ai-settings-form");
    const data = readAiConfigFromForm(form);
    const missing = [];
    if (!data.endpoint) missing.push("endpoint");
    if (!data.model) missing.push("modelo");
    if (!data.apiKey && !state.aiConfig.configured) missing.push("chave");

    if (missing.length) {
      showToast(`Informe ${missing.join(", ")} para testar a configuraÃ§Ã£o.`);
      return;
    }

    try {
      if (data.apiKey) await saveAiConfig(data);
      const response = await apiRequest("/api/ai-test", { method: "POST", body: "{}" });
      showToast(response.message || "ConfiguraÃ§Ã£o backend vÃ¡lida.");
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector("#clear-ai-config").addEventListener("click", async () => {
    try {
      await clearAiConfig();
      showToast("Chave de IA removida do backend.");
    } catch (error) {
      showToast(error.message);
    }
  });

  const brokerProfileForm = document.querySelector("#broker-profile-form");
  brokerProfileForm.addEventListener("input", event => {
    renderBrokerProfile(readBrokerProfileFromForm(event.currentTarget), { syncForm: false });
  });
  document.querySelector("#broker-photo-file").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const dataUrl = await resizeBrokerPhoto(file);
      brokerProfileForm.logoUrl.value = dataUrl;
      renderBrokerProfile(readBrokerProfileFromForm(brokerProfileForm), { syncForm: false });
      showToast("Foto carregada. Clique em Salvar perfil para gravar.");
    } catch (error) {
      showToast(error.message);
    } finally {
      event.target.value = "";
    }
  });
  brokerProfileForm.addEventListener("submit", async event => {
    event.preventDefault();
    saveBrokerProfile(readBrokerProfileFromForm(event.currentTarget));
    try {
      await saveBrokerProfileToBackend(state.brokerProfile);
      showToast("Perfil do corretor salvo para este usuario.");
    } catch (error) {
      showToast("Perfil salvo localmente; sincronizacao pendente.");
    }
  });

  document.querySelector("#clear-broker-profile").addEventListener("click", async () => {
    const emptyProfile = {
      name: "",
      susep: "",
      phone: "",
      email: "",
      address: "",
      logoUrl: "",
      signature: "",
      referenceInsurerId: "",
      referenceInsurerName: ""
    };
    saveBrokerProfile(emptyProfile);
    try {
      await apiRequest("/api/broker-profile", { method: "DELETE" });
      showToast("Perfil do corretor limpo para este usuario.");
    } catch (error) {
      showToast("Perfil limpo localmente; sincronizacao pendente.");
    }
  });

  const pricingCalibrationForm = document.querySelector("#pricing-calibration-form");
  pricingCalibrationForm?.addEventListener("input", event => {
    const data = Object.fromEntries(new FormData(event.currentTarget));
    data.applyIncomeFloor = event.currentTarget.elements.applyIncomeFloor.checked;
    renderPricingCalibration(normalizePricingCalibration(data));
  });
  pricingCalibrationForm?.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    data.applyIncomeFloor = event.currentTarget.elements.applyIncomeFloor.checked;
    savePricingCalibration(data);
    showToast("Calibração de precificação atualizada.");
  });

  const changePasswordForm = document.querySelector("#change-password-form");
  changePasswordForm.addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const submitButton = form.querySelector("button[type='submit']");
    const data = Object.fromEntries(new FormData(form));
    if (data.newPassword !== data.confirmPassword) {
      showToast("A confirmacao da nova senha nao confere.");
      return;
    }
    if (String(data.newPassword || "").length < 8) {
      showToast("A nova senha deve ter pelo menos 8 caracteres.");
      return;
    }
    if (submitButton) submitButton.disabled = true;
    try {
      await changePassword(data.currentPassword, data.newPassword);
      form.reset();
      showToast("Senha alterada. Entre novamente.");
    } catch (error) {
      showToast(error.message);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });

  const adminCreateUserForm = document.querySelector("#admin-create-user-form");
  if (adminCreateUserForm) {
    adminCreateUserForm.addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitButton = form.querySelector("button[type='submit']");
      const data = Object.fromEntries(new FormData(form));
      if (!isAdminUser()) {
        showToast("Apenas administradores podem cadastrar usuários.");
        return;
      }
      if (String(data.password || "").length < 8) {
        showToast("A senha inicial deve ter pelo menos 8 caracteres.");
        return;
      }
      if (submitButton) submitButton.disabled = true;
      try {
        const createdUser = await createAdminUserInBackend(data);
        form.reset();
        renderAdminPanel();
        syncAdminDataFromBackend();
        showToast(`Usuário ${createdUser?.email || data.email} cadastrado.`);
      } catch (error) {
        showToast(error.message);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  const adminTransferForm = document.querySelector("#admin-transfer-client-form");
  if (adminTransferForm) {
    adminTransferForm.addEventListener("change", event => {
      if (event.target.matches("#admin-transfer-from, #admin-transfer-client, #admin-transfer-to")) {
        renderAdminTransferControls();
      }
    });
    adminTransferForm.addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitButton = form.querySelector("button[type='submit']");
      const data = Object.fromEntries(new FormData(form));
      const selectedClient = state.adminClients.find(client => client.id === data.clientId && client.ownerId === data.fromUserId);
      const sourceUser = state.adminUsers.find(user => user.id === data.fromUserId);
      const targetUser = state.adminUsers.find(user => user.id === data.toUserId);
      if (!isAdminUser()) {
        showToast("Apenas administradores podem transferir clientes.");
        return;
      }
      if (!selectedClient || !sourceUser || !targetUser) {
        showToast("Selecione origem, cliente e destino.");
        return;
      }
      if (sourceUser.id === targetUser.id) {
        showToast("Origem e destino devem ser diferentes.");
        return;
      }
      const confirmed = window.confirm(`Transferir ${selectedClient.name} de ${sourceUser.email} para ${targetUser.email}?`);
      if (!confirmed) return;
      if (submitButton) submitButton.disabled = true;
      try {
        await transferClientInBackend(data);
        if ([data.fromUserId, data.toUserId].includes(state.auth.user?.id)) {
          await syncClientsFromBackend();
        }
        form.reset();
        renderAdminPanel();
        syncAdminDataFromBackend();
        showToast("Cliente transferido para a nova carteira.");
      } catch (error) {
        showToast(error.message);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  const adminImportForm = document.querySelector("#admin-import-clients-form");
  if (adminImportForm) {
    adminImportForm.addEventListener("submit", async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitButton = form.querySelector("button[type='submit']");
      const resultBox = document.querySelector("#admin-import-result");
      const targetUserId = form.elements.targetUserId?.value || "";
      if (!isAdminUser()) {
        showToast("Apenas administradores podem importar clientes.");
        return;
      }
      if (!targetUserId) {
        showToast("Selecione o corretor destino.");
        return;
      }
      if (submitButton) submitButton.disabled = true;
      if (resultBox) resultBox.innerHTML = `<span class="muted">Processando arquivos...</span>`;
      try {
        const files = await readClientImportFiles(form.elements.clientFiles?.files);
        const result = await importClientsInBackend(targetUserId, files);
        const imported = Array.isArray(result.imported) ? result.imported : [];
        const errors = Array.isArray(result.errors) ? result.errors : [];
        if (resultBox) {
          resultBox.innerHTML = `
            <strong>${imported.length} cliente(s) importado(s)</strong>
            ${imported.length ? `<ul>${imported.map(item => `<li>${safeText(item.name, 140)}${item.birthDate ? ` - ${safeText(formatDateBR(item.birthDate), 20)}` : ""}</li>`).join("")}</ul>` : ""}
            ${errors.length ? `<strong class="danger-text">${errors.length} erro(s)</strong><ul>${errors.map(item => `<li>${safeText(item.fileName || "Arquivo", 160)}: ${safeText(item.error, 220)}</li>`).join("")}</ul>` : ""}
          `;
        }
        form.reset();
        if (targetUserId === state.auth.user?.id) {
          await syncClientsFromBackend();
        }
        renderAdminPanel();
        syncAdminDataFromBackend();
        showToast(`${imported.length} cliente(s) importado(s).`);
      } catch (error) {
        if (resultBox) resultBox.innerHTML = `<span class="danger-text">${safeText(error.message, 240)}</span>`;
        showToast(error.message);
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  document.querySelector("#export-local-backup").addEventListener("click", exportLocalDataBackup);
  document.querySelector("#import-local-backup").addEventListener("click", () => {
    document.querySelector("#backup-file-input").click();
  });
  document.querySelector("#backup-file-input").addEventListener("change", async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      await importLocalDataBackup(file);
      showToast("Backup importado com sucesso.");
    } catch (error) {
      showToast(error.message);
    } finally {
      event.target.value = "";
    }
  });

  document.querySelector("#new-analysis").addEventListener("click", () => switchSection(state.currentSection));
  document.querySelector("#refresh-audit-logs")?.addEventListener("click", syncAdminDataFromBackend);
  document.querySelector("#overview-birthday-open")?.addEventListener("click", () => switchSection("clientes"));
  document.querySelector("#export-policies").addEventListener("click", exportCsv);
  document.querySelector("#theme-toggle").addEventListener("click", () => document.body.classList.toggle("dark"));
  document.querySelector("#simulator-form").addEventListener("input", calculatePremium);
  document.querySelector("#simulator-client").addEventListener("change", event => applySimulatorClient(event.target.value));
}

async function renderAuthenticatedApp() {
  if (!state.auth.user) return;
  const renderToken = state.auth.renderToken;
  const renderUserId = state.auth.user.id;
  clearTransientUiState();
  policies.splice(0, policies.length, ...policies.map(sanitizePolicy));
  state.clients = [];
  state.selectedClient = state.clients[0] || null;
  state.closedPolicies = [];
  state.insurers = [];
  state.claims = [];
  state.selectedClosedPolicy = null;
  state.selectedClaim = null;
  state.brokerProfile = loadBrokerProfile();
  state.pricingCalibration = loadPricingCalibration();
  renderMetrics();
  renderQueue();
  renderPortfolio();
  renderPoliciesTable();
  renderClosedPolicyClientOptions();
  renderClosedPolicyAnalysis();
  renderSimulatorClientOptions();
  renderClients();
  renderBirthdayReport();
  renderAgenda();
  renderAnalysis();
  renderComparisonOptions();
  renderClaims();
  renderInsurers();
  renderInsurerOptions();
  renderAdminPanel();
  renderReports();
  calculatePremium();
  switchSection(state.currentSection);
  renderAiConfig();
  renderPricingCalibration();
  await Promise.allSettled([
    syncAiConfigFromBackend(),
    syncBrokerProfileFromBackend(),
    syncInsurersFromBackend(),
    syncAdminDataFromBackend()
  ]);
  if (!state.auth.user || state.auth.user.id !== renderUserId || state.auth.renderToken !== renderToken) return;
  renderBrokerProfile();
  renderMigrationSummary();
  syncClientsFromBackend();
  syncAgendaFromBackend();
  syncClosedPoliciesFromBackend();
  syncClaimsFromBackend();
  syncClaimAttachmentsFromBackend().catch(() => {});
  sanitizeRenderedContent(document.body);
}

async function init() {
  bindEvents();
  renderAuthState("Verificando sessao...");
  const authenticated = await syncAuthState();
  if (authenticated) renderAuthenticatedApp();
}

init();
