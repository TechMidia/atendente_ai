const STORAGE_KEY = "suitehub_app_state_v3";
const APP_MODE = String(window.__APP_MODE__ || "production").toLowerCase();
const IS_PRODUCTION = APP_MODE === "production";

const DEFAULT_LEAD_COLUMNS = [
  "Nome",
  "Empresa",
  "Cidade",
  "Estagio",
  "Data de entrada",
  "Origem",
  "Telefone",
];

const DEFAULT_FIELD_MAP = {
  name: "Nome",
  company: "Empresa",
  city: "Cidade",
  stage: "Estagio",
  date: "Data de entrada",
  source: "Origem",
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function defaultBilling(overrides = {}) {
  return {
    planName: "",
    paymentStatus: "pago", // pago | atrasado
    overdueDays: 0,
    nextDueDate: "10/03/2026",
    paymentMethod: "pix", // pix | cartao
    pixCode: "00020126580014BR.GOV.BCB.PIX0136123456789015204000053039865802BR5920SuiteHub Pagamentos6009Sao Paulo62070503***6304ABCD",
    pixQrStatus: "Aguardando API", // somente visual
    autoDebitCard: "Nao cadastrado",
    invoiceHistory: [
      { month: "Janeiro/2026", amount: "R$ 149,00", status: "pago", paidAt: "10/01/2026" },
      { month: "Fevereiro/2026", amount: "R$ 149,00", status: "pago", paidAt: "10/02/2026" },
    ],
    ...overrides,
  };
}

function defaultPlans() {
  return [
    {
      id: "plan_start",
      name: "Start",
      status: "active",
      isDefault: true,
      priceMonthly: "R$ 99,00",
      benefits: [
        "1 numero de WhatsApp",
        "Painel de leads com classificacao",
        "Dashboard basico de conversao",
      ],
      rules: "Plano inicial padrao para todos os novos clientes.",
    },
  ];
}

function seedData() {
  return {
    users: [
      {
        id: "u_admin",
        type: "admin",
        status: "active",
        name: "Administrador",
        username: "admin",
        password: "admin123",
        mustChangePassword: false,
        billing: defaultBilling({ planName: "Enterprise" }),
        config: {
          webhooks: {
            qrWebhook: "https://n8n.seudominio.com/webhook/wa-qrcode-admin",
            leadsWebhook: "https://n8n.seudominio.com/webhook/wa-leads-admin",
          },
          links: {
            sheetUrl: "https://docs.google.com/spreadsheets/d/admin-sheet",
          },
          leadsColumns: clone(DEFAULT_LEAD_COLUMNS),
          leadFieldMap: clone(DEFAULT_FIELD_MAP),
        },
      },
      {
        id: "u_cliente_1",
        type: "cliente",
        status: "active",
        name: "Cliente Demo",
        username: "cliente",
        password: "cliente123",
        mustChangePassword: true,
        billing: defaultBilling({
          planName: "Start",
          paymentStatus: "atrasado",
          overdueDays: 12,
          nextDueDate: "10/02/2026",
          paymentMethod: "pix",
          invoiceHistory: [
            { month: "Janeiro/2026", amount: "R$ 99,00", status: "pago", paidAt: "10/01/2026" },
            { month: "Fevereiro/2026", amount: "R$ 99,00", status: "atrasado", paidAt: "-" },
          ],
        }),
        config: {
          webhooks: {
            qrWebhook: "https://n8n.seudominio.com/webhook/wa-qrcode-cliente",
            leadsWebhook: "https://n8n.seudominio.com/webhook/wa-leads-cliente",
          },
          links: {
            sheetUrl: "https://docs.google.com/spreadsheets/d/cliente-sheet",
          },
          leadsColumns: clone(DEFAULT_LEAD_COLUMNS),
          leadFieldMap: clone(DEFAULT_FIELD_MAP),
        },
      },
    ],
    leadsData: {
      u_admin: [
        {
          Nome: "Larissa Nunes",
          Empresa: "Ponto Verde",
          Cidade: "Campinas",
          Estagio: "Novo",
          "Data de entrada": "20/02/2026",
          Origem: "WhatsApp",
          Telefone: "+55 19 99888-1010",
        },
        {
          Nome: "Rafael Costa",
          Empresa: "HubLog",
          Cidade: "Sao Paulo",
          Estagio: "Qualificacao",
          "Data de entrada": "19/02/2026",
          Origem: "Instagram",
          Telefone: "+55 11 98877-3333",
        },
        {
          Nome: "Julia Pires",
          Empresa: "Inova Fit",
          Cidade: "Curitiba",
          Estagio: "Proposta",
          "Data de entrada": "18/02/2026",
          Origem: "WhatsApp",
          Telefone: "+55 41 99770-1122",
        },
        {
          Nome: "Marcos Silva",
          Empresa: "Aster Labs",
          Cidade: "Recife",
          Estagio: "Fechado",
          "Data de entrada": "16/02/2026",
          Origem: "WhatsApp",
          Telefone: "+55 81 99123-4532",
        },
      ],
      u_cliente_1: [
        {
          Nome: "Amanda Rocha",
          Empresa: "Visao Centro",
          Cidade: "Goiania",
          Estagio: "Novo",
          "Data de entrada": "20/02/2026",
          Origem: "WhatsApp",
          Telefone: "+55 62 99880-0101",
        },
        {
          Nome: "Diego Melo",
          Empresa: "AutoMix",
          Cidade: "Belo Horizonte",
          Estagio: "Qualificacao",
          "Data de entrada": "19/02/2026",
          Origem: "WhatsApp",
          Telefone: "+55 31 99770-0100",
        },
        {
          Nome: "Patricia Lima",
          Empresa: "Clube Atlas",
          Cidade: "Sao Paulo",
          Estagio: "Proposta",
          "Data de entrada": "17/02/2026",
          Origem: "Google",
          Telefone: "+55 11 98444-7889",
        },
      ],
    },
    whatsappData: {
      u_admin: {
        status: "qr",
        loadingQR: false,
        profileName: "SuiteHub Admin",
        connectedNumber: "+55 11 97777-2222",
        connectionSince: "20/02/2026 18:58",
        lastSync: "20/02/2026 19:32",
        errorMessage: "Nao foi possivel atualizar o QR Code agora.",
        qrUpdatedAt: "20/02/2026 19:31:40",
        qrExpiresAt: "20/02/2026 19:32:40",
        reconnectTries: 2,
        evolution: {
          instanceName: "admin_bot",
          instanceId: "inst_admin_01",
          sessionId: "sess_admin_456",
          ownerJid: "5511977772222@s.whatsapp.net",
          server: "Evolution API v2.1.0",
          updatedAt: "20/02/2026 19:32:10",
        },
        n8n: {
          workflowName: "wa-instance-qrcode-admin",
          webhookUrl: "https://n8n.seudominio.com/webhook/wa-qrcode-admin",
          source: "Webhook POST",
          requestId: "req_admin_8821",
          lastResponseAt: "20/02/2026 19:31:41",
          latencyMs: 426,
        },
        diagnostics: [
          { label: "Webhook n8n", value: "Respondendo", tone: "ok" },
          { label: "Instancia Evolution", value: "Online", tone: "ok" },
          { label: "Sincronizacao QR", value: "Atualizada", tone: "ok" },
          { label: "Sessao", value: "Aguardando pareamento", tone: "warn" },
        ],
        events: [
          { at: "19:31:41", title: "QR recebido do n8n", detail: "request_id req_admin_8821" },
          { at: "19:30:58", title: "Instancia reiniciada", detail: "Reconexao automatica concluida" },
        ],
      },
      u_cliente_1: {
        status: "disconnected",
        loadingQR: false,
        profileName: "Cliente Demo",
        connectedNumber: "Nao conectado",
        connectionSince: "-",
        lastSync: "20/02/2026 19:20",
        errorMessage: "Nao foi possivel conectar agora. Tente novamente.",
        qrUpdatedAt: "-",
        qrExpiresAt: "-",
        reconnectTries: 0,
      },
    },
    systemIssues: [
      {
        id: "issue_001",
        level: "error",
        targetUserId: "u_cliente_1",
        title: "Falha no fluxo n8n",
        detail: "Webhook de leads retornou erro 502 na ultima execucao.",
        at: "20/02/2026 19:41",
      },
    ],
    plans: defaultPlans(),
    notificationCenter: {
      resolvedIds: [],
      history: [],
    },
  };
}

function normalizeLeadColumns(columnsRaw) {
  const list = columnsRaw
    .flatMap((part) => String(part).split(/[,\n]/g))
    .map((part) => part.trim())
    .filter(Boolean);
  const unique = [];
  const seen = new Set();
  list.forEach((item) => {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  });
  return unique.length ? unique : clone(DEFAULT_LEAD_COLUMNS);
}

function normalizeLeadRows(rows, columns) {
  return rows.map((row) => {
    const normalized = {};
    columns.forEach((col) => {
      normalized[col] = row[col] ?? "";
    });
    Object.keys(row || {})
      .filter((key) => key.startsWith("__"))
      .forEach((key) => {
        normalized[key] = row[key];
      });
    return normalized;
  });
}

function withDefaultBilling(user) {
  if (!user.billing) {
    user.billing = defaultBilling();
    return;
  }
  user.billing = {
    ...defaultBilling(),
    ...user.billing,
    invoiceHistory: Array.isArray(user.billing.invoiceHistory)
      ? user.billing.invoiceHistory
      : defaultBilling().invoiceHistory,
  };
}

function loadData() {
  const seeded = seedData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seeded;

    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.users) || !parsed.leadsData || !parsed.whatsappData) {
      return seeded;
    }

    if (!Array.isArray(parsed.systemIssues)) parsed.systemIssues = [];
    if (!Array.isArray(parsed.plans) || !parsed.plans.length) parsed.plans = clone(seeded.plans);
    if (!parsed.notificationCenter || typeof parsed.notificationCenter !== "object") {
      parsed.notificationCenter = clone(seeded.notificationCenter);
    }
    if (!Array.isArray(parsed.notificationCenter.resolvedIds)) parsed.notificationCenter.resolvedIds = [];
    if (!Array.isArray(parsed.notificationCenter.history)) parsed.notificationCenter.history = [];

    parsed.plans = parsed.plans.map((plan, index) => ({
      id: plan.id || toId("plan"),
      name: plan.name || `Plano ${index + 1}`,
      status: plan.status === "inactive" ? "inactive" : "active",
      isDefault: Boolean(plan.isDefault),
      priceMonthly: plan.priceMonthly || "-",
      benefits: Array.isArray(plan.benefits) ? plan.benefits.filter(Boolean) : [],
      rules: plan.rules || "",
    }));
    if (!parsed.plans.some((plan) => plan.isDefault)) {
      parsed.plans[0].isDefault = true;
    }

    parsed.users.forEach((user) => {
      if (!user.config) user.config = {};
      if (!Array.isArray(user.config.leadsColumns) || !user.config.leadsColumns.length) {
        user.config.leadsColumns = clone(DEFAULT_LEAD_COLUMNS);
      }
      if (!user.config.leadFieldMap) user.config.leadFieldMap = clone(DEFAULT_FIELD_MAP);
      if (!user.config.webhooks) user.config.webhooks = { qrWebhook: "", leadsWebhook: "" };
      if (!user.config.links) user.config.links = { sheetUrl: "" };
      if (!user.config.links.sheetUrl) user.config.links.sheetUrl = "";
      if (typeof user.mustChangePassword !== "boolean") user.mustChangePassword = false;
      if (!user.status) user.status = "active";
      withDefaultBilling(user);

      const rows = parsed.leadsData[user.id] || [];
      parsed.leadsData[user.id] = normalizeLeadRows(rows, user.config.leadsColumns);

      if (!parsed.whatsappData[user.id]) {
        parsed.whatsappData[user.id] = {
          status: "disconnected",
          loadingQR: false,
          profileName: user.name,
          connectedNumber: "Nao conectado",
          connectionSince: "-",
          lastSync: "-",
          errorMessage: "Nao foi possivel conectar agora.",
          qrUpdatedAt: "-",
          qrExpiresAt: "-",
          reconnectTries: 0,
        };
      }
    });

    return parsed;
  } catch (error) {
    return seeded;
  }
}

function emptyClientForm() {
  return {
    name: "",
    username: "",
    tempPassword: "",
    status: "active",
    qrWebhook: "",
    leadsWebhook: "",
    sheetUrl: "",
    columnsCsv: DEFAULT_LEAD_COLUMNS.join(", "),
    mapName: "Nome",
    mapCompany: "Empresa",
    mapCity: "Cidade",
    mapStage: "Estagio",
    mapDate: "Data de entrada",
    mapSource: "Origem",
    planName: "Start",
    paymentStatus: "pago",
    overdueDays: "0",
    paymentMethod: "pix",
  };
}

function emptyAdminPlanForm() {
  return {
    name: "",
    status: "active",
    priceMonthly: "",
    benefits: "",
    rules: "",
    isDefault: false,
  };
}

function emptyCardForm() {
  return {
    holderName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    taxId: "",
    consent: false,
    error: "",
  };
}

const appState = {
  data: loadData(),
  session: {
    userId: null,
  },
  ui: {
    activeTab: "home",
    login: {
      username: "",
      password: "",
      error: "",
    },
    firstAccess: {
      newPassword: "",
      confirmPassword: "",
      error: "",
    },
    leads: {
      query: "",
      page: 1,
      pageSize: 8,
      isLoading: false,
      modalOpen: false,
      modalLeadIndex: -1,
    },
    adminUsers: {
      mode: "create",
      editingUserId: "",
      form: emptyClientForm(),
      error: "",
      message: "",
    },
    profile: {
      name: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
      error: "",
      message: "",
    },
    plan: {
      message: "",
      changeModalOpen: false,
      paymentModalOpen: false,
      cardForm: emptyCardForm(),
    },
    notifications: {
      showHistory: false,
      message: "",
    },
    adminPlans: {
      mode: "create",
      editingPlanId: "",
      form: emptyAdminPlanForm(),
      error: "",
      message: "",
    },
    adminWaViewUserId: "",
  },
};

const app = document.querySelector("#app");

function persistData() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.data));
  } catch (error) {
    // sem acao
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function formatDateTime(date = new Date()) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} ${hour}:${minute}`;
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function getCurrentUser() {
  return appState.data.users.find((user) => user.id === appState.session.userId) || null;
}

function getUserById(userId) {
  return appState.data.users.find((user) => user.id === userId) || null;
}

function getLeadColumns(user) {
  return normalizeLeadColumns(user?.config?.leadsColumns || DEFAULT_LEAD_COLUMNS);
}

function getResolvedFieldMap(user, columns) {
  const configured = user?.config?.leadFieldMap || {};

  const ensure = (field, hints) => {
    const configuredValue = configured[field];
    if (configuredValue && columns.includes(configuredValue)) return configuredValue;
    return (
      columns.find((column) => hints.some((hint) => normalizeText(column).includes(hint))) || ""
    );
  };

  return {
    name: ensure("name", ["nome", "lead", "contato"]),
    company: ensure("company", ["empresa", "negocio", "organizacao"]),
    city: ensure("city", ["cidade", "municipio"]),
    stage: ensure("stage", ["estagio", "status", "fase", "etapa"]),
    date: ensure("date", ["data", "entrada", "cadastro"]),
    source: ensure("source", ["origem", "fonte", "canal"]),
  };
}

function parseDate(value) {
  if (!value) return null;
  const text = String(value).trim();
  const matchBr = text.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (matchBr) {
    const day = Number(matchBr[1]);
    const month = Number(matchBr[2]) - 1;
    const year = Number(matchBr[3]);
    const date = new Date(year, month, day);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function daysBetween(start, end) {
  const ms = Math.abs(end.getTime() - start.getTime());
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

function getPhoneColumn(columns) {
  return (
    columns.find((column) =>
      ["telefone", "whatsapp", "celular", "fone"].some((hint) =>
        normalizeText(column).includes(hint),
      ),
    ) || ""
  );
}

function sanitizePhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("55")) return digits;
  if (digits.length >= 10) return `55${digits}`;
  return digits;
}

function getWhatsAppLink(rawPhone) {
  const phone = sanitizePhone(rawPhone);
  return phone ? `https://wa.me/${phone}` : "";
}

function getLeadOutcome(row, columns, fieldMap) {
  const explicit = normalizeText(row.__outcome || "");
  if (explicit === "closed") return "closed";
  if (explicit === "not_closed") return "not_closed";
  return null;
}

function applyLeadOutcome(user, leadIndex, result) {
  const rows = appState.data.leadsData[user.id] || [];
  if (!rows[leadIndex]) return;

  const columns = getLeadColumns(user);
  const fieldMap = getResolvedFieldMap(user, columns);
  const closeColumn = columns.find((column) => normalizeText(column).includes("fech"));

  rows[leadIndex].__outcome = result;

  if (closeColumn) {
    rows[leadIndex][closeColumn] = result === "closed" ? "Cliente fechou" : "Cliente nao fechou";
  }

  if (fieldMap.stage) {
    rows[leadIndex][fieldMap.stage] = result === "closed" ? "Fechado" : "Nao fechou";
  }

  appState.data.leadsData[user.id] = normalizeLeadRows(rows, columns);
  persistData();
}

function computeDashboardMetrics(rows, columns, fieldMap) {
  const today = new Date();
  const stages = new Map();
  const cities = new Map();
  const sources = new Map();
  let closed = 0;
  let notClosed = 0;
  let newLast7d = 0;

  rows.forEach((row) => {
    const stage = row[fieldMap.stage] || "Nao informado";
    const city = row[fieldMap.city] || "Nao informado";
    const source = row[fieldMap.source] || "Nao informado";
    const leadDate = parseDate(row[fieldMap.date]);

    stages.set(stage, (stages.get(stage) || 0) + 1);
    cities.set(city, (cities.get(city) || 0) + 1);
    sources.set(source, (sources.get(source) || 0) + 1);

    const outcome = getLeadOutcome(row, columns, fieldMap);
    if (outcome === "closed") closed += 1;
    if (outcome === "not_closed") notClosed += 1;

    if (leadDate && daysBetween(leadDate, today) <= 6) {
      newLast7d += 1;
    }
  });

  const total = rows.length;
  const conversionRate = total ? ((closed / total) * 100).toFixed(1) : "0.0";

  const topStages = [...stages.entries()].sort((a, b) => b[1] - a[1]);
  const topCities = [...cities.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const topSources = [...sources.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  const recentRows = [...rows]
    .sort((a, b) => {
      const dateA = parseDate(a[fieldMap.date]);
      const dateB = parseDate(b[fieldMap.date]);
      if (!dateA && !dateB) return 0;
      if (!dateA) return 1;
      if (!dateB) return -1;
      return dateB.getTime() - dateA.getTime();
    })
    .slice(0, 8);

  return {
    total,
    newLast7d,
    closed,
    notClosed,
    conversionRate,
    topStages,
    topCities,
    topSources,
    recentRows,
  };
}

function enforcePaymentRules() {
  let changed = false;
  appState.data.users.forEach((user) => {
    withDefaultBilling(user);
    if (user.type !== "cliente") return;

    const billing = user.billing;
    if (billing.paymentStatus === "pago") {
      billing.overdueDays = 0;
    } else {
      const overdue = Number(billing.overdueDays) || 0;
      billing.overdueDays = overdue;
      if (overdue >= 30 && user.status !== "inactive") {
        user.status = "inactive";
        changed = true;
        appState.data.systemIssues.push({
          id: toId("issue"),
          level: "error",
          targetUserId: user.id,
          title: "Cliente desativado por inadimplencia",
          detail: `${user.name} atingiu ${overdue} dias de atraso e foi desativado automaticamente.`,
          at: "21/02/2026 09:20",
        });
      }
    }
  });
  if (changed) persistData();
}

function buildTabs(user) {
  if (!user) return [];
  if (user.type === "admin") {
    return [
      { id: "home", label: "Home" },
      { id: "leads", label: "Leads" },
      { id: "whatsapp", label: "Conexao WA" },
      { id: "clientes", label: "Clientes" },
      { id: "notificacoes", label: "Notificacoes" },
      { id: "plano", label: "Plano" },
      { id: "perfil", label: "Perfil" },
    ];
  }
  return [
    { id: "home", label: "Home" },
    { id: "leads", label: "Leads" },
    { id: "whatsapp", label: "Conexao WA" },
    { id: "notificacoes", label: "Notificacoes" },
    { id: "plano", label: "Plano" },
    { id: "perfil", label: "Perfil" },
  ];
}

function canAccessTab(user, tab) {
  return buildTabs(user).some((item) => item.id === tab);
}

function StatusBadge({ status }) {
  const map = {
    active: "Ativo",
    inactive: "Inativo",
    connected: "Conectado",
    disconnected: "Desconectado",
    qr: "Aguardando QR",
    warn: "Atencao",
    ok: "Saudavel",
    error: "Erro",
    admin: "Administrador",
    cliente: "Cliente",
    pago: "Pago",
    atrasado: "Em atraso",
  };
  return `
    <span class="status-badge ${escapeHtml(status)}">
      <span class="status-dot"></span>
      ${escapeHtml(map[status] || status)}
    </span>
  `;
}

function Logo() {
  return `
    <div class="logo">
      <div class="logo-mark">S</div>
      <div class="logo-text">SuiteHub</div>
    </div>
  `;
}

function LoginForm({ username, password, error }) {
  return `
    <section class="login-page">
      <article class="login-card">
        ${Logo()}
        <h1>Entrar na plataforma</h1>
        <p class="muted" style="margin-top:8px;">Gestao de leads, WhatsApp e pagamentos.</p>

        ${
          IS_PRODUCTION
            ? ""
            : `<div class="demo-creds">
                <p><span class="strong">Admin:</span> admin / admin123</p>
                <p><span class="strong">Cliente:</span> cliente / cliente123</p>
              </div>`
        }

        <div class="field" style="margin-top:18px;">
          <label class="label" for="login-username">Usuario</label>
          <input class="input" id="login-username" type="text" value="${escapeHtml(username)}" placeholder="seu_usuario" />
        </div>
        <div class="field">
          <label class="label" for="login-password">Senha</label>
          <input class="input" id="login-password" type="password" value="${escapeHtml(password)}" placeholder="********" />
        </div>

        <button class="primary-btn" id="login-submit">Entrar</button>
        ${error ? `<p class="error-box">${escapeHtml(error)}</p>` : ""}
      </article>
    </section>
  `;
}

function FirstAccessPasswordForm(user, firstAccess) {
  return `
    <section class="login-page">
      <article class="login-card">
        ${Logo()}
        <h1>Primeiro acesso</h1>
        <p class="muted" style="margin-top:8px;">${escapeHtml(user.name)}, atualize sua senha para continuar.</p>

        <div class="field" style="margin-top:20px;">
          <label class="label" for="first-access-new-password">Nova senha</label>
          <input class="input" id="first-access-new-password" type="password" value="${escapeHtml(firstAccess.newPassword)}" />
        </div>

        <div class="field">
          <label class="label" for="first-access-confirm-password">Confirmar nova senha</label>
          <input class="input" id="first-access-confirm-password" type="password" value="${escapeHtml(firstAccess.confirmPassword)}" />
        </div>

        <button class="primary-btn" id="first-access-save-password">Salvar nova senha</button>
        ${firstAccess.error ? `<p class="error-box">${escapeHtml(firstAccess.error)}</p>` : ""}
      </article>
    </section>
  `;
}

function Sidebar({ user, activeTab }) {
  const tabs = buildTabs(user);
  return `
    <aside class="sidebar">
      ${Logo()}
      <nav class="menu">
        ${tabs
          .map(
            (tab) => `
            <button class="menu-btn ${activeTab === tab.id ? "active" : ""}" data-tab="${escapeHtml(tab.id)}">
              <span>${escapeHtml(tab.label)}</span>
            </button>
          `,
          )
          .join("")}
        <button class="menu-btn exit" id="logout-btn"><span>Sair</span></button>
      </nav>
    </aside>
  `;
}

function Header({ user }) {
  return `
    <header class="header">
      <div>
        <p class="muted">Painel SaaS</p>
        <p class="header-name">${escapeHtml(user.name)}</p>
      </div>
      <div class="header-meta">
        ${StatusBadge({ status: user.type })}
        ${StatusBadge({ status: user.status })}
      </div>
    </header>
  `;
}

function HomeTab(user) {
  const columns = getLeadColumns(user);
  const rows = appState.data.leadsData[user.id] || [];
  const fieldMap = getResolvedFieldMap(user, columns);
  const metrics = computeDashboardMetrics(rows, columns, fieldMap);

  const stageTotal = Math.max(...metrics.topStages.map((entry) => entry[1]), 1);

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Home</h2>
          <p class="muted" style="margin-top:6px;">Resumo dos leads que entraram em contato via WhatsApp.</p>
        </div>
      </div>

      <section class="stat-grid">
        <article class="stat-card"><p class="muted">Total de leads</p><h3>${metrics.total}</h3></article>
        <article class="stat-card"><p class="muted">Novos (7 dias)</p><h3>${metrics.newLast7d}</h3></article>
        <article class="stat-card"><p class="muted">Cliente fechou</p><h3>${metrics.closed}</h3></article>
        <article class="stat-card"><p class="muted">Cliente nao fechou</p><h3>${metrics.notClosed}</h3></article>
        <article class="stat-card highlight"><p class="muted">Taxa de fechamento</p><h3>${metrics.conversionRate}%</h3></article>
      </section>

      <section class="home-analytics-grid">
        <article class="wa-panel">
          <h3 class="wa-panel-title">Funil por estagio</h3>
          <ul class="bar-list">
            ${
              metrics.topStages.length
                ? metrics.topStages
                    .map(
                      ([stage, count]) => `
                      <li class="bar-item">
                        <div class="bar-label-row"><span>${escapeHtml(stage)}</span><strong>${count}</strong></div>
                        <div class="bar-track"><span class="bar-fill" style="width:${Math.max((count / stageTotal) * 100, 6)}%"></span></div>
                      </li>
                    `,
                    )
                    .join("")
                : `<li class="muted">Sem dados de estagio ainda.</li>`
            }
          </ul>
        </article>

        <article class="wa-panel">
          <h3 class="wa-panel-title">Top cidades</h3>
          <ul class="simple-list">
            ${
              metrics.topCities.length
                ? metrics.topCities
                    .map(
                      ([city, count]) => `<li><span>${escapeHtml(city)}</span><strong>${count}</strong></li>`,
                    )
                    .join("")
                : `<li class="muted">Sem dados de cidade ainda.</li>`
            }
          </ul>

          <h3 class="wa-panel-title" style="margin-top:16px;">Origem dos leads</h3>
          <div class="pill-wrap">
            ${
              metrics.topSources.length
                ? metrics.topSources
                    .map(
                      ([source, count]) => `<span class="metric-pill">${escapeHtml(source)}: ${count}</span>`,
                    )
                    .join("")
                : `<span class="muted">Sem origem mapeada.</span>`
            }
          </div>
        </article>
      </section>

      <section class="wa-panel" style="margin-top:16px;">
        <div class="table-toolbar">
          <h3 class="wa-panel-title">Entradas recentes</h3>
              ${IS_PRODUCTION ? "" : `<button class="secondary-btn" id="simulate-lead">Simular novo lead</button>`}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${escapeHtml(fieldMap.name || "Nome")}</th>
                <th>${escapeHtml(fieldMap.company || "Empresa")}</th>
                <th>${escapeHtml(fieldMap.city || "Cidade")}</th>
                <th>${escapeHtml(fieldMap.stage || "Estagio")}</th>
                <th>${escapeHtml(fieldMap.date || "Data")}</th>
              </tr>
            </thead>
            <tbody>
              ${
                metrics.recentRows.length
                  ? metrics.recentRows
                      .map(
                        (row) => `
                        <tr>
                          <td>${escapeHtml(row[fieldMap.name] || "-")}</td>
                          <td>${escapeHtml(row[fieldMap.company] || "-")}</td>
                          <td>${escapeHtml(row[fieldMap.city] || "-")}</td>
                          <td>${escapeHtml(row[fieldMap.stage] || "-")}</td>
                          <td>${escapeHtml(row[fieldMap.date] || "-")}</td>
                        </tr>
                      `,
                      )
                      .join("")
                  : `<tr><td colspan="5" class="empty-state">Nenhum lead recebido ate o momento.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </section>
    </article>
  `;
}

function buildLeadModal(user, columns, rows) {
  if (!appState.ui.leads.modalOpen) return "";

  const leadIndex = appState.ui.leads.modalLeadIndex;
  const row = rows[leadIndex];
  if (!row) return "";

  const map = getResolvedFieldMap(user, columns);

  return `
    <div class="modal-overlay" id="lead-modal-close">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Classificar lead">
        <h3 class="wa-panel-title">Classificar lead</h3>
        <p class="muted">Selecione o resultado deste contato para atualizar o dashboard.</p>

        <div class="info-grid one-col" style="margin-top:10px;">
          <div class="info-item"><span class="info-label">Lead</span><span class="info-value">${escapeHtml(row[map.name] || "-")}</span></div>
          <div class="info-item"><span class="info-label">Empresa</span><span class="info-value">${escapeHtml(row[map.company] || "-")}</span></div>
          <div class="info-item"><span class="info-label">Telefone</span><span class="info-value">${escapeHtml(row[getPhoneColumn(columns)] || "-")}</span></div>
        </div>

        <div class="form-actions">
          <button class="primary-btn" data-lead-result="closed">Cliente fechou</button>
          <button class="secondary-btn" data-lead-result="not_closed">Cliente nao fechou</button>
          <button class="secondary-btn" id="lead-modal-cancel">Cancelar</button>
        </div>
      </div>
    </div>
  `;
}

function LeadsTab(user) {
  const columns = getLeadColumns(user);
  const rows = appState.data.leadsData[user.id] || [];
  const map = getResolvedFieldMap(user, columns);
  const phoneColumn = getPhoneColumn(columns);
  const { query, page, pageSize, isLoading } = appState.ui.leads;

  const normalizedQuery = normalizeText(query);
  const indexedRows = rows
    .map((row, index) => ({ row, index }))
    .filter(({ row }) =>
      columns.some((column) => normalizeText(row[column] || "").includes(normalizedQuery)),
    );

  const totalPages = Math.max(1, Math.ceil(indexedRows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const paged = indexedRows.slice(start, start + pageSize);

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Leads</h2>
          <p class="muted" style="margin-top:6px;">Clique em um lead para abrir o popup de resultado: cliente fechou ou nao fechou.</p>
        </div>
        <div class="table-actions">
          <input class="input search-input" id="leads-search" value="${escapeHtml(query)}" placeholder="Buscar em todas as colunas" />
          ${IS_PRODUCTION ? "" : `<button class="secondary-btn" id="toggle-leads-loading">${isLoading ? "Parar loading" : "Simular loading"}</button>`}
        </div>
      </div>

      <div class="metric-list" style="margin-bottom:14px;">
        <span class="metric-pill">Colunas: ${columns.length}</span>
        <span class="metric-pill">Registros: ${rows.length}</span>
        <span class="metric-pill">Pagina ${safePage}/${totalPages}</span>
      </div>

      <section class="table-wrap">
        <table>
          <thead>
            <tr>
              ${columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}
              <th>Acoes</th>
            </tr>
          </thead>
          <tbody>
            ${
              isLoading
                ? `<tr><td colspan="${columns.length + 1}" class="table-loading">Carregando leads...</td></tr>`
                : paged.length
                  ? paged
                      .map(({ row, index }) => {
                        const phone = phoneColumn ? row[phoneColumn] : "";
                        const waLink = getWhatsAppLink(phone);
                        const result = getLeadOutcome(row, columns, map);
                        const hasClassification = result === "closed" || result === "not_closed";
                        return `
                          <tr class="lead-row" data-lead-index="${index}">
                            ${columns.map((column) => `<td>${escapeHtml(row[column] || "-")}</td>`).join("")}
                            <td>
                              <div class="lead-actions-cell">
                                <div class="row-actions">
                                  <button class="secondary-btn small" data-open-lead-modal="${index}">Classificar</button>
                                  ${
                                    waLink
                                      ? `<a class="secondary-btn small wa-link" href="${escapeHtml(waLink)}" target="_blank" rel="noreferrer">Chamar no WhatsApp</a>`
                                      : `<button class="secondary-btn small" disabled>Sem numero</button>`
                                  }
                                  ${
                                    hasClassification
                                      ? `<span class="metric-pill result-${result}">${result === "closed" ? "Fechou" : "Nao fechou"}</span>`
                                      : ""
                                  }
                                </div>
                                ${
                                  hasClassification
                                    ? `<p class="lead-detail lead-detail-${result}">Detalhe: ${result === "closed" ? "Cliente fechou" : "Cliente nao fechou"}</p>`
                                    : ""
                                }
                              </div>
                            </td>
                          </tr>
                        `;
                      })
                      .join("")
                  : `<tr><td colspan="${columns.length + 1}" class="empty-state">Nenhum lead recebido ate o momento</td></tr>`
            }
          </tbody>
        </table>
      </section>

      <div class="pagination">
        <button class="secondary-btn" id="leads-prev-page" ${safePage <= 1 ? "disabled" : ""}>Anterior</button>
        <button class="secondary-btn" id="leads-next-page" ${safePage >= totalPages ? "disabled" : ""}>Proxima</button>
      </div>
      ${buildLeadModal(user, columns, rows)}
    </article>
  `;
}

function QRCodeContainer({ status, loadingQR }) {
  if (status !== "qr") return "";
  return `
    <section class="qrcode-container">
      ${
        loadingQR
          ? `<div class="qr-loading" aria-label="Carregando QR Code"></div>`
          : `<div class="qr-grid" aria-label="QRCode"></div>`
      }
    </section>
    <p class="muted" style="margin-top:10px;">O QR Code e atualizado automaticamente.</p>
  `;
}

function getWhatsAppTargetUser(adminUser) {
  const selectedId = appState.ui.adminWaViewUserId || adminUser.id;
  return getUserById(selectedId) || adminUser;
}

function WhatsAppTab(user) {
  if (user.type === "admin") return AdminWhatsAppTab(user);
  const data = appState.data.whatsappData[user.id] || {};
  return ClientWhatsAppTab(data);
}

function AdminWhatsAppTab(adminUser) {
  const clients = appState.data.users.filter((user) => user.type === "cliente");
  const viewedUser = getWhatsAppTargetUser(adminUser);
  const data = appState.data.whatsappData[viewedUser.id] || {};
  const status = data.status || "disconnected";
  const evolution = data.evolution || {};
  const n8n = data.n8n || {
    workflowName: "-",
    webhookUrl: viewedUser.config?.webhooks?.qrWebhook || "-",
    source: "Webhook POST",
    requestId: "-",
    lastResponseAt: "-",
    latencyMs: "-",
  };
  const diagnostics = data.diagnostics || [];
  const events = data.events || [];

  let qrArea = "";
  if (status === "disconnected") {
    qrArea = `
      <div class="whatsapp-state">
        <p class="strong">Nenhum dispositivo conectado na instancia.</p>
        <button class="primary-btn" style="max-width:240px;" id="wa-generate-qr">Solicitar QR Code</button>
      </div>
    `;
  } else if (status === "qr") {
    qrArea = `
      <div class="whatsapp-state">
        <h3>Conectar dispositivo</h3>
        <p class="muted" style="margin-top:8px;">Abra o WhatsApp no celular -> Aparelhos conectados -> Conectar dispositivo.</p>
        ${QRCodeContainer({ status, loadingQR: data.loadingQR })}
        <div class="metric-list">
          <span class="metric-pill">QR atualizado: ${escapeHtml(data.qrUpdatedAt || "-")}</span>
          <span class="metric-pill">Expira em: ${escapeHtml(data.qrExpiresAt || "-")}</span>
        </div>
      </div>
    `;
  } else if (status === "connected") {
    qrArea = `
      <div class="whatsapp-state">
        <div class="whatsapp-row">
          ${StatusBadge({ status: "connected" })}
          <p class="strong">WhatsApp conectado com sucesso</p>
        </div>
        <div class="metric-list">
          <span class="metric-pill">Conectado desde: ${escapeHtml(data.connectionSince || "-")}</span>
          <span class="metric-pill">Numero: ${escapeHtml(data.connectedNumber || "-")}</span>
        </div>
        <button class="secondary-btn" style="margin-top:16px;" id="wa-disconnect">Desconectar sessao</button>
      </div>
    `;
  } else {
    qrArea = `
      <div class="whatsapp-state">
        ${StatusBadge({ status: "error" })}
        <p class="muted" style="margin-top:8px;">${escapeHtml(data.errorMessage || "Erro na conexao")}</p>
        <button class="secondary-btn" style="margin-top:16px;" id="wa-retry">Tentar novamente</button>
      </div>
    `;
  }

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Conexao WhatsApp (Admin)</h2>
          <p class="muted" style="margin-top:6px;">Selecione um cliente para acompanhar o status da conexao dele.</p>
        </div>
        <div class="whatsapp-row">
          <select class="input wa-user-selector" id="wa-admin-user-selector">
            <option value="${escapeHtml(adminUser.id)}" ${viewedUser.id === adminUser.id ? "selected" : ""}>Meu bot (Admin)</option>
            ${clients
              .map(
                (client) => `<option value="${escapeHtml(client.id)}" ${viewedUser.id === client.id ? "selected" : ""}>${escapeHtml(client.name)}</option>`,
              )
              .join("")}
          </select>
          ${StatusBadge({ status })}
          <button class="secondary-btn" id="wa-refresh-qr">Atualizar QR</button>
          ${IS_PRODUCTION ? "" : `<button class="secondary-btn" id="wa-mark-connected">Marcar conectado</button>`}
          ${IS_PRODUCTION ? "" : `<button class="secondary-btn" id="wa-simulate-error">Simular erro</button>`}
        </div>
      </div>

      <section class="wa-analysis-grid">
        <article class="wa-panel">
          <h3 class="wa-panel-title">QR Code de Pareamento</h3>
          <p class="muted">Visualizando: <span class="strong">${escapeHtml(viewedUser.name)}</span></p>
          ${qrArea}
        </article>

        <article class="wa-panel">
          <h3 class="wa-panel-title">Dados da Instancia</h3>
          <div class="info-grid">
            <div class="info-item"><span class="info-label">Perfil</span><span class="info-value">${escapeHtml(data.profileName || viewedUser.name)}</span></div>
            <div class="info-item"><span class="info-label">Numero conectado</span><span class="info-value">${escapeHtml(data.connectedNumber || "-")}</span></div>
            <div class="info-item"><span class="info-label">Nome da instancia</span><span class="info-value">${escapeHtml(evolution.instanceName || "-")}</span></div>
            <div class="info-item"><span class="info-label">Session ID</span><span class="info-value">${escapeHtml(evolution.sessionId || "-")}</span></div>
            <div class="info-item"><span class="info-label">Server</span><span class="info-value">${escapeHtml(evolution.server || "-")}</span></div>
            <div class="info-item"><span class="info-label">Atualizado em</span><span class="info-value">${escapeHtml(evolution.updatedAt || data.lastSync || "-")}</span></div>
          </div>
        </article>
      </section>

      <section class="wa-bottom-grid">
        <article class="wa-panel">
          <h3 class="wa-panel-title">Integracao n8n</h3>
          <div class="info-grid one-col">
            <div class="info-item"><span class="info-label">Workflow</span><span class="info-value">${escapeHtml(n8n.workflowName || "-")}</span></div>
            <div class="info-item"><span class="info-label">Webhook QR</span><span class="info-value">${escapeHtml(viewedUser.config?.webhooks?.qrWebhook || n8n.webhookUrl || "-")}</span></div>
            <div class="info-item"><span class="info-label">Request ID</span><span class="info-value">${escapeHtml(n8n.requestId || "-")}</span></div>
            <div class="info-item"><span class="info-label">Latencia</span><span class="info-value">${escapeHtml(n8n.latencyMs || "-")}ms</span></div>
          </div>
        </article>

        <article class="wa-panel">
          <h3 class="wa-panel-title">Diagnostico</h3>
          <ul class="diagnostic-list">
            ${
              diagnostics.length
                ? diagnostics
                    .map(
                      (item) => `<li class="diagnostic-item ${escapeHtml(item.tone || "warn")}"><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.value)}</strong></li>`,
                    )
                    .join("")
                : `<li class="muted">Sem dados de diagnostico.</li>`
            }
          </ul>
        </article>

        <article class="wa-panel">
          <h3 class="wa-panel-title">Eventos recentes</h3>
          <ul class="events-list">
            ${
              events.length
                ? events
                    .map(
                      (event) => `<li class="event-item"><div class="event-time">${escapeHtml(event.at)}</div><div><p class="strong">${escapeHtml(event.title)}</p><p class="muted">${escapeHtml(event.detail)}</p></div></li>`,
                    )
                    .join("")
                : `<li class="muted">Sem eventos.</li>`
            }
          </ul>
        </article>
      </section>
    </article>
  `;
}

function ClientWhatsAppTab(data) {
  const status = data.status || "disconnected";

  let body = "";
  if (status === "disconnected") {
    body = `
      <div class="whatsapp-state">
        <p class="strong">Seu WhatsApp ainda nao esta conectado.</p>
        <button class="primary-btn" style="max-width:240px;" id="wa-generate-qr">Conectar WhatsApp</button>
      </div>
    `;
  } else if (status === "qr") {
    body = `
      <div class="whatsapp-state">
        <h3>Conecte seu WhatsApp</h3>
        <p class="muted" style="margin-top:8px;">Abra o WhatsApp no celular -> Aparelhos conectados -> Conectar dispositivo.</p>
        ${QRCodeContainer({ status, loadingQR: data.loadingQR })}
      </div>
    `;
  } else if (status === "connected") {
    body = `
      <div class="whatsapp-state">
        <div class="whatsapp-row">
          ${StatusBadge({ status: "connected" })}
          <p class="strong">WhatsApp conectado com sucesso</p>
        </div>
        <div class="info-grid one-col" style="margin-top:12px;">
          <div class="info-item"><span class="info-label">Numero conectado</span><span class="info-value">${escapeHtml(data.connectedNumber || "-")}</span></div>
          <div class="info-item"><span class="info-label">Conectado desde</span><span class="info-value">${escapeHtml(data.connectionSince || "-")}</span></div>
          <div class="info-item"><span class="info-label">Ultima sincronizacao</span><span class="info-value">${escapeHtml(data.lastSync || "-")}</span></div>
        </div>
        <button class="secondary-btn" style="margin-top:16px;" id="wa-disconnect">Desconectar</button>
      </div>
    `;
  } else {
    body = `
      <div class="whatsapp-state">
        ${StatusBadge({ status: "error" })}
        <p class="muted" style="margin-top:8px;">${escapeHtml(data.errorMessage || "Houve um problema na conexao.")}</p>
        <button class="secondary-btn" style="margin-top:16px;" id="wa-retry">Tentar novamente</button>
      </div>
    `;
  }

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Conexao com WhatsApp</h2>
          <p class="muted" style="margin-top:6px;">Tela simplificada para acompanhamento da conexao.</p>
        </div>
        <div class="whatsapp-row">
          ${StatusBadge({ status })}
          <button class="secondary-btn" id="wa-refresh-qr">Atualizar</button>
        </div>
      </div>

      <section class="wa-analysis-grid client-only-grid">
        <article class="wa-panel">${body}</article>
        <article class="wa-panel">
          <h3 class="wa-panel-title">Resumo da conexao</h3>
          <div class="info-grid one-col">
            <div class="info-item"><span class="info-label">Perfil</span><span class="info-value">${escapeHtml(data.profileName || "-")}</span></div>
            <div class="info-item"><span class="info-label">Status atual</span><span class="info-value">${escapeHtml(status)}</span></div>
            <div class="info-item"><span class="info-label">Ultima atualizacao</span><span class="info-value">${escapeHtml(data.lastSync || "-")}</span></div>
          </div>
        </article>
      </section>
    </article>
  `;
}

function AdminClientsTab() {
  const state = appState.ui.adminUsers;
  const form = state.form;
  const clients = appState.data.users.filter((user) => user.type === "cliente");

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Usuarios Clientes</h2>
          <p class="muted" style="margin-top:6px;">Configure acessos, webhooks, links, plano e pagamento de cada cliente.</p>
        </div>
      </div>

      <section class="admin-grid">
        <article class="wa-panel">
          <h3 class="wa-panel-title">${state.mode === "edit" ? "Editar cliente" : "Novo cliente"}</h3>
          <div class="form-grid">
            <div><label class="label" for="client-name">Nome</label><input class="input" id="client-name" value="${escapeHtml(form.name)}" /></div>
            <div><label class="label" for="client-username">Usuario</label><input class="input" id="client-username" value="${escapeHtml(form.username)}" /></div>
            <div><label class="label" for="client-temp-password">${state.mode === "edit" ? "Nova senha provisoria" : "Senha provisoria"}</label><input class="input" id="client-temp-password" value="${escapeHtml(form.tempPassword)}" /></div>
            <div><label class="label" for="client-status">Status</label><select class="input" id="client-status"><option value="active" ${form.status === "active" ? "selected" : ""}>Ativo</option><option value="inactive" ${form.status === "inactive" ? "selected" : ""}>Inativo</option></select></div>
            <div><label class="label" for="client-qr-webhook">Webhook QR</label><input class="input" id="client-qr-webhook" value="${escapeHtml(form.qrWebhook)}" /></div>
            <div><label class="label" for="client-leads-webhook">Webhook Leads</label><input class="input" id="client-leads-webhook" value="${escapeHtml(form.leadsWebhook)}" /></div>
            <div><label class="label" for="client-sheet-url">Planilha</label><input class="input" id="client-sheet-url" value="${escapeHtml(form.sheetUrl)}" /></div>
          </div>

          <div class="form-grid" style="margin-top:12px;">
            <div><label class="label" for="client-plan-name">Plano</label><input class="input" id="client-plan-name" value="${escapeHtml(form.planName)}" placeholder="Vazio = plano default" /></div>
            <div><label class="label" for="client-payment-status">Pagamento</label><select class="input" id="client-payment-status"><option value="pago" ${form.paymentStatus === "pago" ? "selected" : ""}>Pago</option><option value="atrasado" ${form.paymentStatus === "atrasado" ? "selected" : ""}>Em atraso</option></select></div>
            <div><label class="label" for="client-overdue-days">Dias em atraso</label><input class="input" id="client-overdue-days" value="${escapeHtml(form.overdueDays)}" /></div>
            <div><label class="label" for="client-payment-method">Forma pagamento</label><select class="input" id="client-payment-method"><option value="pix" ${form.paymentMethod === "pix" ? "selected" : ""}>PIX</option><option value="cartao" ${form.paymentMethod === "cartao" ? "selected" : ""}>Cartao</option></select></div>
          </div>

          <div class="field" style="margin-top:12px;"><label class="label" for="client-columns-csv">Colunas da planilha (virgula)</label><textarea class="input textarea" id="client-columns-csv">${escapeHtml(form.columnsCsv)}</textarea></div>

          <div class="form-grid" style="margin-top:10px;">
            <div><label class="label" for="client-map-name">Mapa Nome</label><input class="input" id="client-map-name" value="${escapeHtml(form.mapName)}" /></div>
            <div><label class="label" for="client-map-company">Mapa Empresa</label><input class="input" id="client-map-company" value="${escapeHtml(form.mapCompany)}" /></div>
            <div><label class="label" for="client-map-city">Mapa Cidade</label><input class="input" id="client-map-city" value="${escapeHtml(form.mapCity)}" /></div>
            <div><label class="label" for="client-map-stage">Mapa Estagio</label><input class="input" id="client-map-stage" value="${escapeHtml(form.mapStage)}" /></div>
            <div><label class="label" for="client-map-date">Mapa Data</label><input class="input" id="client-map-date" value="${escapeHtml(form.mapDate)}" /></div>
            <div><label class="label" for="client-map-source">Mapa Origem</label><input class="input" id="client-map-source" value="${escapeHtml(form.mapSource)}" /></div>
          </div>

          <div class="form-actions">
            <button class="primary-btn" id="save-client-user">${state.mode === "edit" ? "Salvar" : "Criar cliente"}</button>
            <button class="secondary-btn" id="clear-client-form">Limpar</button>
          </div>

          ${state.error ? `<p class="error-box">${escapeHtml(state.error)}</p>` : ""}
          ${state.message ? `<p class="success-box">${escapeHtml(state.message)}</p>` : ""}
        </article>

        <article class="wa-panel">
          <h3 class="wa-panel-title">Clientes cadastrados</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Nome</th><th>Usuario</th><th>Status</th><th>Plano</th><th>Pagamento</th><th>Acoes</th></tr>
              </thead>
              <tbody>
                ${
                  clients.length
                    ? clients
                        .map(
                          (client) => `
                          <tr>
                            <td>${escapeHtml(client.name)}</td>
                            <td>${escapeHtml(client.username)}</td>
                            <td>${escapeHtml(client.status)}</td>
                            <td>${escapeHtml(client.billing?.planName || "-")}</td>
                            <td>${escapeHtml(client.billing?.paymentStatus || "-")} (${Number(client.billing?.overdueDays || 0)}d)</td>
                            <td>
                              <div class="row-actions">
                                <button class="secondary-btn small" data-client-action="edit" data-client-id="${escapeHtml(client.id)}">Editar</button>
                                <button class="secondary-btn small" data-client-action="reset-password" data-client-id="${escapeHtml(client.id)}">Resetar senha</button>
                                <button class="secondary-btn small" data-client-action="toggle-status" data-client-id="${escapeHtml(client.id)}">${client.status === "active" ? "Desativar" : "Ativar"}</button>
                              </div>
                            </td>
                          </tr>
                        `,
                        )
                        .join("")
                    : `<tr><td colspan="6" class="empty-state">Nenhum cliente cadastrado.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </article>
  `;
}

function buildNotificationId(parts) {
  return parts.map((part) => normalizeText(part || "-")).join("|");
}

function collectNotifications(user) {
  const notifications = [];
  const resolved = new Set(appState.data.notificationCenter?.resolvedIds || []);

  const pushNotification = (item) => {
    if (!item.id || resolved.has(item.id)) return;
    notifications.push(item);
  };

  if (user.type === "admin") {
    appState.data.users
      .filter((entry) => entry.type === "cliente")
      .forEach((client) => {
        const wa = appState.data.whatsappData[client.id] || {};
        if (wa.status === "disconnected" || wa.status === "error") {
          pushNotification({
            id: buildNotificationId(["wa", client.id, wa.status, wa.lastSync, wa.connectedNumber]),
            level: "warn",
            title: `Cliente desconectado: ${client.name}`,
            detail: `Status atual da conexao WA: ${wa.status || "desconhecido"}.`,
            at: wa.lastSync || "-",
            clientName: client.name,
            targetUserId: client.id,
          });
        }

        const overdue = Number(client.billing?.overdueDays || 0);
        if (client.billing?.paymentStatus === "atrasado") {
          pushNotification({
            id: buildNotificationId([
              "billing",
              client.id,
              client.billing?.paymentStatus,
              overdue,
              client.billing?.nextDueDate,
              client.billing?.planName,
            ]),
            level: overdue >= 30 ? "error" : "warn",
            title: `Pagamento em atraso: ${client.name}`,
            detail: `${overdue} dia(s) de atraso no plano ${client.billing?.planName || "-"}.`,
            at: client.billing?.nextDueDate || "-",
            clientName: client.name,
            targetUserId: client.id,
          });
        }
      });
  } else {
    const wa = appState.data.whatsappData[user.id] || {};
    if (wa.status === "disconnected" || wa.status === "error") {
      pushNotification({
        id: buildNotificationId(["wa", user.id, wa.status, wa.lastSync, wa.connectedNumber]),
        level: "warn",
        title: "Conexao WhatsApp requer atencao",
        detail: "Sua conexao nao esta ativa. Gere um novo QR Code para reconectar.",
        at: wa.lastSync || "-",
        clientName: user.name,
        targetUserId: user.id,
      });
    }

    const overdue = Number(user.billing?.overdueDays || 0);
    if (user.billing?.paymentStatus === "atrasado") {
      pushNotification({
        id: buildNotificationId([
          "billing",
          user.id,
          user.billing?.paymentStatus,
          overdue,
          user.billing?.nextDueDate,
          user.billing?.planName,
        ]),
        level: overdue >= 30 ? "error" : "warn",
        title: "Pagamento em atraso",
        detail: `Seu plano esta com ${overdue} dia(s) de atraso.`,
        at: user.billing?.nextDueDate || "-",
        clientName: user.name,
        targetUserId: user.id,
      });
    }
  }

  appState.data.systemIssues.forEach((issue, index) => {
    if (!issue.targetUserId || issue.targetUserId === user.id || user.type === "admin") {
      const issueClient = issue.targetUserId ? getUserById(issue.targetUserId) : null;
      pushNotification({
        id: issue.id ? `issue|${issue.id}` : `issue|index_${index}`,
        level: issue.level || "warn",
        title: issue.title,
        detail: issue.detail,
        at: issue.at || "-",
        clientName: issueClient?.name || (user.type === "admin" ? "Sistema" : user.name),
        targetUserId: issue.targetUserId || "",
      });
    }
  });

  return notifications;
}

function getNotificationHistory(user) {
  const history = appState.data.notificationCenter?.history || [];
  if (user.type === "admin") return history;
  return history.filter((entry) => !entry.targetUserId || entry.targetUserId === user.id);
}

function resolveNotification(notificationId, user) {
  if (!notificationId || !user) return;
  const current = collectNotifications(user).find((item) => item.id === notificationId);
  if (!current) return;

  if (!appState.data.notificationCenter.resolvedIds.includes(notificationId)) {
    appState.data.notificationCenter.resolvedIds.push(notificationId);
  }
  appState.data.notificationCenter.history.unshift({
    ...current,
    resolvedAt: formatDateTime(),
    resolvedBy: user.name,
  });
  appState.ui.notifications.message = "Notificacao movida para o historico.";
  persistData();
}

function NotificationsTab(user) {
  const notifications = collectNotifications(user);
  const history = getNotificationHistory(user);
  const showingHistory = user.type === "admin" && appState.ui.notifications.showHistory;
  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Notificacoes e avisos</h2>
          <p class="muted" style="margin-top:6px;">Alertas de conexao, fluxo n8n e status de pagamento.</p>
        </div>
        ${
          user.type === "admin"
            ? `<button class="secondary-btn" id="notification-toggle-history">${showingHistory ? "Voltar para alertas" : "Ver historico de erros"}</button>`
            : ""
        }
      </div>

      ${
        appState.ui.notifications.message ? `<p class="success-box">${escapeHtml(appState.ui.notifications.message)}</p>` : ""
      }

      ${
        showingHistory
          ? `
          <div class="notification-list">
            ${
              history.length
                ? history
                    .map(
                      (item) => `
                      <article class="notification-card ${escapeHtml(item.level)}">
                        <div class="notification-head">
                          <p class="strong">${escapeHtml(item.title)}</p>
                          <span class="metric-pill">${escapeHtml(item.at)}</span>
                        </div>
                        <p class="notification-client">Cliente: ${escapeHtml(item.clientName || "-")}</p>
                        <p class="muted">${escapeHtml(item.detail)}</p>
                        <div class="notification-footer">
                          <span class="history-meta">Resolvido em ${escapeHtml(item.resolvedAt || "-")} por ${escapeHtml(item.resolvedBy || "-")}</span>
                        </div>
                      </article>
                    `,
                    )
                    .join("")
                : `<div class="wa-panel"><p class="muted">Historico vazio no momento.</p></div>`
            }
          </div>
        `
          : `
          <div class="notification-list">
            ${
              notifications.length
                ? notifications
                    .map(
                      (item) => `
                      <article class="notification-card ${escapeHtml(item.level)}">
                        <div class="notification-head">
                          <p class="strong">${escapeHtml(item.title)}</p>
                          <span class="metric-pill">${escapeHtml(item.at)}</span>
                        </div>
                        <p class="notification-client">Cliente: ${escapeHtml(item.clientName || "-")}</p>
                        <p class="muted">${escapeHtml(item.detail)}</p>
                        <div class="notification-footer">
                          <button class="secondary-btn small" data-notification-resolve="${escapeHtml(item.id)}">Resolvido</button>
                        </div>
                      </article>
                    `,
                    )
                    .join("")
                : `<div class="wa-panel"><p class="muted">Nenhum alerta no momento.</p></div>`
            }
          </div>
        `
      }
    </article>
  `;
}

function getClientPlans() {
  const plans = (appState.data.plans || []).filter((plan) => plan.status !== "inactive");
  return plans.length ? plans : defaultPlans();
}

function getDefaultPlanRecord() {
  const plans = appState.data.plans || [];
  return plans.find((plan) => plan.isDefault) || plans[0] || null;
}

function buildClientPlanChangeModal(user, plans) {
  if (!appState.ui.plan.changeModalOpen) return "";
  const topPlans = plans.slice(0, 3);
  while (topPlans.length < 3) {
    topPlans.push({
      id: `placeholder_${topPlans.length}`,
      name: "Plano em configuracao",
      status: "inactive",
      isDefault: false,
      priceMonthly: "-",
      benefits: ["Beneficios em definicao"],
      rules: "Aguardando publicacao pelo administrador.",
      isPlaceholder: true,
    });
  }
  return `
    <div class="modal-overlay" id="plan-change-modal-close">
      <div class="modal-card plan-modal-card" role="dialog" aria-modal="true" aria-label="Alterar plano">
        <h3 class="wa-panel-title">Comparar planos disponiveis</h3>
        <p class="muted">Confira beneficios e diferencas antes de alterar seu plano atual.</p>

        <div class="plan-offer-grid">
          ${topPlans
            .map(
              (plan) => `
              <article class="plan-offer-card ${plan.name === user.billing?.planName ? "current" : ""}">
                <p class="muted">${escapeHtml(plan.isDefault ? "Plano padrao" : "Plano opcional")}</p>
                <h4>${escapeHtml(plan.name)}</h4>
                <p class="plan-price">${escapeHtml(plan.priceMonthly || "-")}/mes</p>
                <ul class="benefits">
                  ${
                    (plan.benefits || []).length
                      ? plan.benefits.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
                      : `<li>Sem beneficios cadastrados.</li>`
                  }
                </ul>
                <p class="muted">${escapeHtml(plan.rules || "Sem regras adicionais.")}</p>
                <button class="secondary-btn small" data-plan-select="${escapeHtml(plan.id)}" ${
                  plan.name === user.billing?.planName || plan.isPlaceholder ? "disabled" : ""
                }>
                  ${plan.isPlaceholder ? "Indisponivel" : plan.name === user.billing?.planName ? "Plano atual" : "Selecionar"}
                </button>
              </article>
            `,
            )
            .join("")}
        </div>

        <div class="form-actions">
          <button class="secondary-btn" id="plan-change-modal-cancel">Fechar</button>
        </div>
      </div>
    </div>
  `;
}

function buildPaymentMethodModal() {
  if (!appState.ui.plan.paymentModalOpen) return "";
  const card = appState.ui.plan.cardForm;
  return `
    <div class="modal-overlay" id="plan-payment-modal-close">
      <div class="modal-card plan-modal-card" role="dialog" aria-modal="true" aria-label="Alterar forma de pagamento">
        <h3 class="wa-panel-title">Cadastrar cartao de credito</h3>
        <p class="muted">Dados protegidos para cobranca recorrente. Coleta visual para integracao futura via API.</p>

        <div class="form-grid" style="margin-top:12px;">
          <div><label class="label" for="plan-card-holder">Nome impresso</label><input class="input" id="plan-card-holder" value="${escapeHtml(card.holderName)}" /></div>
          <div><label class="label" for="plan-card-taxid">CPF/CNPJ do titular</label><input class="input" id="plan-card-taxid" value="${escapeHtml(card.taxId)}" /></div>
          <div><label class="label" for="plan-card-number">Numero do cartao</label><input class="input" id="plan-card-number" value="${escapeHtml(card.cardNumber)}" placeholder="0000 0000 0000 0000" /></div>
          <div><label class="label" for="plan-card-expiry">Validade</label><input class="input" id="plan-card-expiry" value="${escapeHtml(card.expiry)}" placeholder="MM/AA" /></div>
          <div><label class="label" for="plan-card-cvv">CVV</label><input class="input" id="plan-card-cvv" value="${escapeHtml(card.cvv)}" placeholder="123" /></div>
        </div>

        <label class="checkbox-row" for="plan-card-consent">
          <input id="plan-card-consent" type="checkbox" ${card.consent ? "checked" : ""} />
          <span>Autorizo o tratamento dos dados de pagamento conforme LGPD para cobranca da assinatura.</span>
        </label>

        ${card.error ? `<p class="error-box">${escapeHtml(card.error)}</p>` : ""}

        <div class="form-actions">
          <button class="primary-btn" id="plan-save-payment-method">Salvar cartao</button>
          <button class="secondary-btn" id="plan-payment-modal-cancel">Cancelar</button>
        </div>
      </div>
    </div>
  `;
}

function AdminPlanTab() {
  const state = appState.ui.adminPlans;
  const form = state.form;
  const plans = appState.data.plans || [];

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Planos oferecidos</h2>
          <p class="muted" style="margin-top:6px;">Gerencie regras, beneficios e disponibilidade dos planos para clientes.</p>
        </div>
      </div>

      <section class="admin-grid">
        <article class="wa-panel">
          <h3 class="wa-panel-title">${state.mode === "edit" ? "Editar plano" : "Novo plano"}</h3>
          <div class="form-grid">
            <div><label class="label" for="admin-plan-name">Nome do plano</label><input class="input" id="admin-plan-name" value="${escapeHtml(form.name)}" /></div>
            <div><label class="label" for="admin-plan-price">Valor mensal</label><input class="input" id="admin-plan-price" value="${escapeHtml(form.priceMonthly)}" placeholder="R$ 99,00" /></div>
            <div><label class="label" for="admin-plan-status">Status</label><select class="input" id="admin-plan-status"><option value="active" ${form.status === "active" ? "selected" : ""}>Ativo</option><option value="inactive" ${form.status === "inactive" ? "selected" : ""}>Inativo</option></select></div>
            <div>
              <label class="label" for="admin-plan-default">Plano padrao</label>
              <label class="checkbox-row compact" for="admin-plan-default">
                <input id="admin-plan-default" type="checkbox" ${form.isDefault ? "checked" : ""} />
                <span>Definir como plano default</span>
              </label>
            </div>
          </div>

          <div class="field" style="margin-top:10px;">
            <label class="label" for="admin-plan-benefits">Beneficios (1 por linha)</label>
            <textarea class="input textarea" id="admin-plan-benefits">${escapeHtml(form.benefits)}</textarea>
          </div>
          <div class="field">
            <label class="label" for="admin-plan-rules">Regras do plano</label>
            <textarea class="input textarea" id="admin-plan-rules">${escapeHtml(form.rules)}</textarea>
          </div>

          <div class="form-actions">
            <button class="primary-btn" id="admin-plan-save">${state.mode === "edit" ? "Salvar plano" : "Criar plano"}</button>
            <button class="secondary-btn" id="admin-plan-clear">Limpar</button>
          </div>

          ${state.error ? `<p class="error-box">${escapeHtml(state.error)}</p>` : ""}
          ${state.message ? `<p class="success-box">${escapeHtml(state.message)}</p>` : ""}
        </article>

        <article class="wa-panel">
          <h3 class="wa-panel-title">Catalogo atual</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Plano</th><th>Valor</th><th>Status</th><th>Default</th><th>Acoes</th></tr></thead>
              <tbody>
                ${plans
                  .map(
                    (plan) => `
                    <tr>
                      <td>${escapeHtml(plan.name)}</td>
                      <td>${escapeHtml(plan.priceMonthly || "-")}</td>
                      <td>${escapeHtml(plan.status)}</td>
                      <td>${plan.isDefault ? "Sim" : "Nao"}</td>
                      <td>
                        <div class="row-actions">
                          <button class="secondary-btn small" data-admin-plan-action="edit" data-plan-id="${escapeHtml(plan.id)}">Editar</button>
                          <button class="secondary-btn small" data-admin-plan-action="set-default" data-plan-id="${escapeHtml(plan.id)}" ${plan.isDefault ? "disabled" : ""}>Default</button>
                          <button class="secondary-btn small" data-admin-plan-action="delete" data-plan-id="${escapeHtml(plan.id)}" ${plans.length <= 1 ? "disabled" : ""}>Excluir</button>
                        </div>
                      </td>
                    </tr>
                  `,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <p class="muted" style="margin-top:10px;">Iniciamos com 1 plano default. Novos planos podem ser criados e publicados aqui.</p>
        </article>
      </section>
    </article>
  `;
}

function ClientPlanTab(user) {
  const billing = user.billing || defaultBilling();
  const plans = getClientPlans();
  const canChangePlan = plans.length > 1;
  const isOverdue = billing.paymentStatus === "atrasado";

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Plano e pagamento</h2>
          <p class="muted" style="margin-top:6px;">Gerencie plano, pagamento e historico de faturas.</p>
        </div>
      </div>

      <section class="plan-grid">
        <article class="plan-card">
          <p class="muted">Plano atual</p>
          <h3 style="margin-top:6px;">${escapeHtml(billing.planName)}</h3>
          <div class="plan-row"><span class="muted">Status do pagamento</span>${StatusBadge({ status: billing.paymentStatus })}</div>
          <div class="plan-row"><span class="muted">Proximo vencimento</span><span class="strong">${escapeHtml(billing.nextDueDate)}</span></div>
          <div class="plan-row"><span class="muted">Forma de pagamento</span><span class="strong">${escapeHtml(billing.paymentMethod.toUpperCase())}</span></div>
          <div class="plan-row"><span class="muted">Cartao cadastrado</span><span class="strong">${escapeHtml(billing.autoDebitCard || "Nao cadastrado")}</span></div>
          ${
            isOverdue
              ? `<p class="error-box">Mensalidade em atraso ha ${Number(billing.overdueDays || 0)} dia(s).</p>`
              : `<p class="success-box">Mensalidade em dia. Nenhuma acao necessaria no momento.</p>`
          }
        </article>

        <article class="plan-card">
          <p class="muted">Acoes do plano</p>
          <div class="form-actions" style="margin-top:10px;">
            ${canChangePlan ? `<button class="secondary-btn" id="plan-change">Alterar plano atual</button>` : ""}
            <button class="secondary-btn" id="plan-history">Ver historico de fatura</button>
            <button class="secondary-btn" id="plan-change-method">Alterar forma de pagamento</button>
          </div>

          ${
            isOverdue
              ? `
              <div class="wa-panel" style="margin-top:12px;">
                <p class="muted">PIX copia e cola</p>
                <p class="info-value" style="margin-top:6px;">${escapeHtml(billing.pixCode)}</p>
                <div class="form-actions">
                  <button class="secondary-btn" id="plan-copy-pix">Copiar codigo PIX</button>
                </div>
                <div class="pix-qr-preview" aria-hidden="true"></div>
                <p class="muted" style="margin-top:8px;">QR Code do PIX via API: <span class="strong">${escapeHtml(billing.pixQrStatus)}</span>.</p>
              </div>
            `
              : `
              <div class="wa-panel" style="margin-top:12px;">
                <p class="muted">Pagamento atual dentro do prazo. O PIX sera exibido somente apos vencimento.</p>
              </div>
            `
          }
        </article>
      </section>

      <section class="wa-panel" style="margin-top:16px;">
        <h3 class="wa-panel-title">Historico de faturas</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Mes</th><th>Valor</th><th>Status</th><th>Pagamento</th></tr></thead>
            <tbody>
              ${(billing.invoiceHistory || [])
                .map(
                  (invoice) => `<tr><td>${escapeHtml(invoice.month)}</td><td>${escapeHtml(invoice.amount)}</td><td>${escapeHtml(invoice.status)}</td><td>${escapeHtml(invoice.paidAt)}</td></tr>`,
                )
                .join("")}
            </tbody>
          </table>
        </div>
        ${appState.ui.plan.message ? `<p class="success-box">${escapeHtml(appState.ui.plan.message)}</p>` : ""}
      </section>
      ${buildClientPlanChangeModal(user, plans)}
      ${buildPaymentMethodModal()}
    </article>
  `;
}

function PlanTab(user) {
  if (user.type === "admin") return AdminPlanTab();
  return ClientPlanTab(user);
}

function ProfileTab(user) {
  const profile = appState.ui.profile;
  const billing = user.billing || defaultBilling();
  const clients = appState.data.users.filter((entry) => entry.type === "cliente");

  return `
    <article class="content-card">
      <div class="content-head">
        <div>
          <h2 class="content-title">Perfil do usuario</h2>
          <p class="muted" style="margin-top:6px;">Atualize seus dados de acesso e acompanhe status de pagamento.</p>
        </div>
      </div>

      <section class="admin-grid profile-grid">
        <article class="wa-panel">
          <h3 class="wa-panel-title">Conta e pagamento</h3>
          <div class="info-grid one-col">
            <div class="info-item"><span class="info-label">Tipo</span><span class="info-value">${escapeHtml(user.type)}</span></div>
            <div class="info-item"><span class="info-label">Usuario</span><span class="info-value">${escapeHtml(user.username)}</span></div>
            <div class="info-item"><span class="info-label">Status conta</span><span class="info-value">${escapeHtml(user.status)}</span></div>
            <div class="info-item"><span class="info-label">Plano</span><span class="info-value">${escapeHtml(billing.planName)}</span></div>
            <div class="info-item"><span class="info-label">Pagamento</span><span class="info-value">${escapeHtml(billing.paymentStatus)} (${Number(billing.overdueDays || 0)}d atraso)</span></div>
          </div>
        </article>

        <article class="wa-panel">
          <h3 class="wa-panel-title">Atualizar perfil</h3>
          <div class="field"><label class="label" for="profile-name">Nome</label><input class="input" id="profile-name" value="${escapeHtml(profile.name)}" /></div>
          <div class="field"><label class="label" for="profile-current-password">Senha atual</label><input class="input" id="profile-current-password" type="password" value="${escapeHtml(profile.currentPassword)}" /></div>
          <div class="field"><label class="label" for="profile-new-password">Nova senha</label><input class="input" id="profile-new-password" type="password" value="${escapeHtml(profile.newPassword)}" /></div>
          <div class="field"><label class="label" for="profile-confirm-password">Confirmar senha</label><input class="input" id="profile-confirm-password" type="password" value="${escapeHtml(profile.confirmPassword)}" /></div>
          <button class="primary-btn" id="save-profile">Salvar perfil</button>
          ${profile.error ? `<p class="error-box">${escapeHtml(profile.error)}</p>` : ""}
          ${profile.message ? `<p class="success-box">${escapeHtml(profile.message)}</p>` : ""}
        </article>
      </section>

      ${
        user.type === "admin"
          ? `
          <section class="wa-panel" style="margin-top:16px;">
            <h3 class="wa-panel-title">Gestao rapida de clientes</h3>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Cliente</th><th>Status</th><th>Plano</th><th>Pagamento</th><th>Acoes</th></tr></thead>
                <tbody>
                  ${clients
                    .map(
                      (client) => `
                      <tr>
                        <td>${escapeHtml(client.name)}</td>
                        <td>${escapeHtml(client.status)}</td>
                        <td>${escapeHtml(client.billing?.planName || "-")}</td>
                        <td>${escapeHtml(client.billing?.paymentStatus || "-")} (${Number(client.billing?.overdueDays || 0)}d)</td>
                        <td>
                          <div class="row-actions">
                            <button class="secondary-btn small" data-profile-client-action="edit" data-client-id="${escapeHtml(client.id)}">Alterar</button>
                            <button class="secondary-btn small" data-profile-client-action="toggle-status" data-client-id="${escapeHtml(client.id)}">${
                              client.status === "active" ? "Desativar" : "Ativar"
                            }</button>
                          </div>
                        </td>
                      </tr>
                    `,
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>
        `
          : ""
      }
    </article>
  `;
}

function renderCurrentTab(user) {
  if (appState.ui.activeTab === "home") return HomeTab(user);
  if (appState.ui.activeTab === "leads") return LeadsTab(user);
  if (appState.ui.activeTab === "whatsapp") return WhatsAppTab(user);
  if (appState.ui.activeTab === "clientes" && user.type === "admin") return AdminClientsTab();
  if (appState.ui.activeTab === "notificacoes") return NotificationsTab(user);
  if (appState.ui.activeTab === "plano") return PlanTab(user);
  return ProfileTab(user);
}

function DashboardView(user) {
  return `
    <section class="dashboard">
      ${Sidebar({ user, activeTab: appState.ui.activeTab })}
      <main class="dashboard-main">
        ${Header({ user })}
        ${renderCurrentTab(user)}
      </main>
    </section>
  `;
}

function App() {
  const currentUser = getCurrentUser();
  if (!currentUser) return `<div class="app-shell">${LoginForm(appState.ui.login)}</div>`;

  if (currentUser.type === "cliente" && currentUser.mustChangePassword) {
    return `<div class="app-shell">${FirstAccessPasswordForm(currentUser, appState.ui.firstAccess)}</div>`;
  }

  if (!canAccessTab(currentUser, appState.ui.activeTab)) appState.ui.activeTab = "home";

  return `<div class="app-shell">${DashboardView(currentUser)}</div>`;
}

function beginUserSession(user) {
  appState.session.userId = user.id;
  appState.ui.activeTab = "home";
  appState.ui.login.error = "";
  appState.ui.login.password = "";
  appState.ui.leads = {
    query: "",
    page: 1,
    pageSize: 8,
    isLoading: false,
    modalOpen: false,
    modalLeadIndex: -1,
  };
  appState.ui.firstAccess = { newPassword: "", confirmPassword: "", error: "" };
  appState.ui.adminUsers = {
    mode: "create",
    editingUserId: "",
    form: emptyClientForm(),
    error: "",
    message: "",
  };
  appState.ui.plan = {
    message: "",
    changeModalOpen: false,
    paymentModalOpen: false,
    cardForm: emptyCardForm(),
  };
  appState.ui.notifications = {
    showHistory: false,
    message: "",
  };
  appState.ui.adminPlans = {
    mode: "create",
    editingPlanId: "",
    form: emptyAdminPlanForm(),
    error: "",
    message: "",
  };
  appState.ui.adminWaViewUserId = user.id;
  loadProfileForm(user);
}

function endSession() {
  appState.session.userId = null;
  appState.ui.activeTab = "home";
  appState.ui.login.password = "";
  appState.ui.profile = {
    name: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    error: "",
    message: "",
  };
  appState.ui.notifications = {
    showHistory: false,
    message: "",
  };
}

function loadProfileForm(user) {
  appState.ui.profile = {
    name: user.name,
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    error: "",
    message: "",
  };
}

function updateUser(userId, updater) {
  const index = appState.data.users.findIndex((entry) => entry.id === userId);
  if (index === -1) return;
  appState.data.users[index] = updater(appState.data.users[index]);
  withDefaultBilling(appState.data.users[index]);
  persistData();
}

function generateLeadFromMapping(user) {
  const columns = getLeadColumns(user);
  const map = getResolvedFieldMap(user, columns);
  const row = {};
  columns.forEach((column) => {
    row[column] = "";
  });

  const now = new Date();
  const dateValue = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;

  if (map.name) row[map.name] = "Lead Simulado";
  if (map.company) row[map.company] = "Empresa Simulada";
  if (map.city) row[map.city] = "Sao Paulo";
  if (map.stage) row[map.stage] = "Novo";
  if (map.date) row[map.date] = dateValue;
  if (map.source && row[map.source] !== undefined) row[map.source] = "WhatsApp";
  const phoneColumn = getPhoneColumn(columns);
  if (phoneColumn) row[phoneColumn] = "+55 11 99999-0000";

  return row;
}

function fillClientFormFromUser(user) {
  const columns = getLeadColumns(user);
  const map = getResolvedFieldMap(user, columns);
  appState.ui.adminUsers.mode = "edit";
  appState.ui.adminUsers.editingUserId = user.id;
  appState.ui.adminUsers.error = "";
  appState.ui.adminUsers.message = "Editando cliente selecionado.";
  appState.ui.adminUsers.form = {
    name: user.name,
    username: user.username,
    tempPassword: "",
    status: user.status,
    qrWebhook: user.config.webhooks.qrWebhook || "",
    leadsWebhook: user.config.webhooks.leadsWebhook || "",
    sheetUrl: user.config.links.sheetUrl || "",
    columnsCsv: columns.join(", "),
    mapName: map.name || "",
    mapCompany: map.company || "",
    mapCity: map.city || "",
    mapStage: map.stage || "",
    mapDate: map.date || "",
    mapSource: map.source || "",
    planName: user.billing?.planName || getDefaultPlanRecord()?.name || "Start",
    paymentStatus: user.billing?.paymentStatus || "pago",
    overdueDays: String(user.billing?.overdueDays || 0),
    paymentMethod: user.billing?.paymentMethod || "pix",
  };
}

function saveClientFromForm() {
  const state = appState.ui.adminUsers;
  const form = state.form;
  const isEdit = state.mode === "edit";
  const columns = normalizeLeadColumns([form.columnsCsv]);
  const defaultPlanName = getDefaultPlanRecord()?.name || "Start";

  state.error = "";
  state.message = "";

  if (!form.name.trim()) {
    state.error = "Informe o nome do cliente.";
    return;
  }
  if (!form.username.trim()) {
    state.error = "Informe o usuario do cliente.";
    return;
  }
  if (!isEdit && !form.tempPassword.trim()) {
    state.error = "Informe a senha provisoria.";
    return;
  }

  const usernameExists = appState.data.users.some((user) => {
    if (isEdit && user.id === state.editingUserId) return false;
    return normalizeText(user.username) === normalizeText(form.username.trim());
  });
  if (usernameExists) {
    state.error = "Ja existe um usuario com esse login.";
    return;
  }

  const leadFieldMap = {
    name: form.mapName.trim(),
    company: form.mapCompany.trim(),
    city: form.mapCity.trim(),
    stage: form.mapStage.trim(),
    date: form.mapDate.trim(),
    source: form.mapSource.trim(),
  };

  const billing = defaultBilling({
    planName: form.planName.trim() || defaultPlanName,
    paymentStatus: form.paymentStatus,
    overdueDays: Math.max(Number(form.overdueDays) || 0, 0),
    paymentMethod: form.paymentMethod,
  });

  if (isEdit) {
    updateUser(state.editingUserId, (current) => {
      const updated = {
        ...current,
        name: form.name.trim(),
        username: form.username.trim(),
        status: form.status,
        billing: {
          ...current.billing,
          ...billing,
          invoiceHistory: current.billing?.invoiceHistory || billing.invoiceHistory,
        },
        config: {
          ...current.config,
          webhooks: {
            qrWebhook: form.qrWebhook.trim(),
            leadsWebhook: form.leadsWebhook.trim(),
          },
          links: {
            sheetUrl: form.sheetUrl.trim(),
          },
          leadsColumns: columns,
          leadFieldMap,
        },
      };

      if (form.tempPassword.trim()) {
        updated.password = form.tempPassword.trim();
        updated.mustChangePassword = true;
      }

      return updated;
    });

    const rows = appState.data.leadsData[state.editingUserId] || [];
    appState.data.leadsData[state.editingUserId] = normalizeLeadRows(rows, columns);
    persistData();
    state.message = "Cliente atualizado com sucesso.";
    enforcePaymentRules();
    return;
  }

  const newId = toId("u_cliente");
  const newUser = {
    id: newId,
    type: "cliente",
    status: form.status,
    name: form.name.trim(),
    username: form.username.trim(),
    password: form.tempPassword.trim(),
    mustChangePassword: true,
    billing,
    config: {
      webhooks: {
        qrWebhook: form.qrWebhook.trim(),
        leadsWebhook: form.leadsWebhook.trim(),
      },
      links: {
        sheetUrl: form.sheetUrl.trim(),
      },
      leadsColumns: columns,
      leadFieldMap,
    },
  };

  appState.data.users.push(newUser);
  appState.data.leadsData[newId] = normalizeLeadRows([], columns);
  appState.data.whatsappData[newId] = {
    status: "disconnected",
    loadingQR: false,
    profileName: newUser.name,
    connectedNumber: "Nao conectado",
    connectionSince: "-",
    lastSync: "-",
    errorMessage: "Nao foi possivel conectar agora. Tente novamente.",
    qrUpdatedAt: "-",
    qrExpiresAt: "-",
    reconnectTries: 0,
  };
  persistData();

  state.mode = "create";
  state.editingUserId = "";
  state.form = emptyClientForm();
  state.message = "Cliente criado. No primeiro acesso ele devera atualizar a senha.";
  enforcePaymentRules();
}

function handleLogin() {
  const { username, password } = appState.ui.login;
  const user = appState.data.users.find(
    (entry) => normalizeText(entry.username) === normalizeText(username) && entry.password === password,
  );

  if (!user) {
    appState.ui.login.error = "Usuario ou senha invalidos.";
    return;
  }

  if (user.status !== "active") {
    appState.ui.login.error = "Usuario inativo. Fale com o administrador.";
    return;
  }

  beginUserSession(user);
}

function handleFirstAccessSave() {
  const user = getCurrentUser();
  if (!user) return;

  const firstAccess = appState.ui.firstAccess;
  firstAccess.error = "";

  if (firstAccess.newPassword.length < 6) {
    firstAccess.error = "A nova senha deve ter no minimo 6 caracteres.";
    return;
  }
  if (firstAccess.newPassword !== firstAccess.confirmPassword) {
    firstAccess.error = "As senhas nao conferem.";
    return;
  }

  updateUser(user.id, (current) => ({
    ...current,
    password: firstAccess.newPassword,
    mustChangePassword: false,
  }));

  appState.ui.firstAccess = { newPassword: "", confirmPassword: "", error: "" };
  loadProfileForm(getCurrentUser());
}

function handleProfileSave() {
  const user = getCurrentUser();
  if (!user) return;

  const profile = appState.ui.profile;
  profile.error = "";
  profile.message = "";

  if (!profile.name.trim()) {
    profile.error = "Nome nao pode ficar vazio.";
    return;
  }

  let nextPassword = user.password;
  if (profile.currentPassword || profile.newPassword || profile.confirmPassword) {
    if (profile.currentPassword !== user.password) {
      profile.error = "Senha atual invalida.";
      return;
    }
    if (profile.newPassword.length < 6) {
      profile.error = "Nova senha deve ter no minimo 6 caracteres.";
      return;
    }
    if (profile.newPassword !== profile.confirmPassword) {
      profile.error = "Confirmacao de senha nao confere.";
      return;
    }
    nextPassword = profile.newPassword;
  }

  updateUser(user.id, (current) => ({
    ...current,
    name: profile.name.trim(),
    password: nextPassword,
  }));

  const updated = getCurrentUser();
  if (updated) {
    loadProfileForm(updated);
    appState.ui.profile.message = "Perfil atualizado com sucesso.";
  }
}

function getCurrentWaTargetUserId() {
  const currentUser = getCurrentUser();
  if (!currentUser) return "";
  if (currentUser.type === "admin") {
    return appState.ui.adminWaViewUserId || currentUser.id;
  }
  return currentUser.id;
}

function updateWhatsAppByUserId(userId, updater) {
  const current = appState.data.whatsappData[userId] || {};
  appState.data.whatsappData[userId] = updater(current);
  persistData();
}

function handleWhatsAppAction(actionId) {
  const userId = getCurrentWaTargetUserId();
  if (!userId) return;

  if (["wa-generate-qr", "wa-refresh-qr", "wa-retry"].includes(actionId)) {
    updateWhatsAppByUserId(userId, (state) => ({
      ...state,
      status: "qr",
      loadingQR: true,
      reconnectTries: (state.reconnectTries || 0) + 1,
    }));

    window.setTimeout(() => {
      updateWhatsAppByUserId(userId, (state) => ({
        ...state,
        loadingQR: false,
        status: "qr",
        qrUpdatedAt: "21/02/2026 09:15:10",
        qrExpiresAt: "21/02/2026 09:16:10",
        lastSync: "21/02/2026 09:15",
        n8n: state.n8n
          ? {
              ...state.n8n,
              requestId: toId("req"),
              lastResponseAt: "21/02/2026 09:15:11",
            }
          : state.n8n,
        diagnostics: Array.isArray(state.diagnostics)
          ? state.diagnostics.map((item, index) =>
              index === 0 ? { ...item, value: "Respondendo", tone: "ok" } : item,
            )
          : state.diagnostics,
      }));
      render();
    }, 900);
    return;
  }

  if (actionId === "wa-mark-connected") {
    updateWhatsAppByUserId(userId, (state) => ({
      ...state,
      status: "connected",
      loadingQR: false,
      connectedNumber: state.connectedNumber === "Nao conectado" ? "+55 11 97777-0000" : state.connectedNumber,
      connectionSince: "21/02/2026 09:16",
      lastSync: "21/02/2026 09:16",
      diagnostics: Array.isArray(state.diagnostics)
        ? state.diagnostics.map((item, index) =>
            index === 3 ? { ...item, value: "Ativa", tone: "ok" } : item,
          )
        : state.diagnostics,
    }));
    return;
  }

  if (actionId === "wa-disconnect") {
    updateWhatsAppByUserId(userId, (state) => ({
      ...state,
      status: "disconnected",
      loadingQR: false,
      connectedNumber: "Nao conectado",
      diagnostics: Array.isArray(state.diagnostics)
        ? state.diagnostics.map((item, index) =>
            index === 3 ? { ...item, value: "Aguardando pareamento", tone: "warn" } : item,
          )
        : state.diagnostics,
    }));
    return;
  }

  if (actionId === "wa-simulate-error") {
    updateWhatsAppByUserId(userId, (state) => ({
      ...state,
      status: "error",
      loadingQR: false,
      diagnostics: Array.isArray(state.diagnostics)
        ? state.diagnostics.map((item, index) =>
            index === 0 ? { ...item, value: "Falha ao buscar QR", tone: "error" } : item,
          )
        : state.diagnostics,
    }));
  }
}

function fillAdminPlanForm(plan) {
  appState.ui.adminPlans.mode = "edit";
  appState.ui.adminPlans.editingPlanId = plan.id;
  appState.ui.adminPlans.error = "";
  appState.ui.adminPlans.message = "Editando plano selecionado.";
  appState.ui.adminPlans.form = {
    name: plan.name || "",
    status: plan.status || "active",
    priceMonthly: plan.priceMonthly || "",
    benefits: Array.isArray(plan.benefits) ? plan.benefits.join("\n") : "",
    rules: plan.rules || "",
    isDefault: Boolean(plan.isDefault),
  };
}

function resetAdminPlanForm(message = "") {
  appState.ui.adminPlans.mode = "create";
  appState.ui.adminPlans.editingPlanId = "";
  appState.ui.adminPlans.form = emptyAdminPlanForm();
  appState.ui.adminPlans.error = "";
  appState.ui.adminPlans.message = message;
}

function saveAdminPlanFromForm() {
  const state = appState.ui.adminPlans;
  const form = state.form;
  const isEdit = state.mode === "edit";
  state.error = "";
  state.message = "";

  if (!form.name.trim()) {
    state.error = "Informe o nome do plano.";
    return;
  }

  const duplicate = appState.data.plans.some((plan) => {
    if (isEdit && plan.id === state.editingPlanId) return false;
    return normalizeText(plan.name) === normalizeText(form.name.trim());
  });
  if (duplicate) {
    state.error = "Ja existe um plano com esse nome.";
    return;
  }

  const benefits = String(form.benefits || "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (isEdit) {
    const index = appState.data.plans.findIndex((plan) => plan.id === state.editingPlanId);
    if (index === -1) {
      state.error = "Plano nao encontrado.";
      return;
    }

    const previous = appState.data.plans[index];
    appState.data.plans[index] = {
      ...previous,
      name: form.name.trim(),
      status: form.status,
      priceMonthly: form.priceMonthly.trim(),
      benefits,
      rules: form.rules.trim(),
      isDefault: Boolean(form.isDefault),
    };

    if (form.isDefault) {
      appState.data.plans = appState.data.plans.map((plan) => ({
        ...plan,
        isDefault: plan.id === state.editingPlanId,
      }));
    }

    if (previous.name !== form.name.trim()) {
      appState.data.users.forEach((user) => {
        withDefaultBilling(user);
        if (user.billing.planName === previous.name) user.billing.planName = form.name.trim();
      });
    }

    if (!appState.data.plans.some((plan) => plan.isDefault)) {
      appState.data.plans[0].isDefault = true;
    }
    persistData();
    state.message = "Plano atualizado com sucesso.";
    return;
  }

  const newPlan = {
    id: toId("plan"),
    name: form.name.trim(),
    status: form.status,
    priceMonthly: form.priceMonthly.trim(),
    benefits,
    rules: form.rules.trim(),
    isDefault: Boolean(form.isDefault),
  };
  appState.data.plans.push(newPlan);
  if (form.isDefault) {
    appState.data.plans = appState.data.plans.map((plan) => ({
      ...plan,
      isDefault: plan.id === newPlan.id,
    }));
  }
  if (!appState.data.plans.some((plan) => plan.isDefault)) {
    appState.data.plans[0].isDefault = true;
  }
  persistData();
  resetAdminPlanForm("Plano criado com sucesso.");
}

function setDefaultPlan(planId) {
  const exists = appState.data.plans.some((plan) => plan.id === planId);
  if (!exists) return;
  appState.data.plans = appState.data.plans.map((plan) => ({
    ...plan,
    isDefault: plan.id === planId,
  }));
  persistData();
  appState.ui.adminPlans.message = "Plano default atualizado.";
  appState.ui.adminPlans.error = "";
}

function deletePlan(planId) {
  if ((appState.data.plans || []).length <= 1) {
    appState.ui.adminPlans.error = "Nao e possivel excluir o unico plano cadastrado.";
    return;
  }
  const removed = appState.data.plans.find((plan) => plan.id === planId);
  if (!removed) return;

  appState.data.plans = appState.data.plans.filter((plan) => plan.id !== planId);
  if (!appState.data.plans.some((plan) => plan.isDefault)) {
    appState.data.plans[0].isDefault = true;
  }
  const defaultPlan = getDefaultPlanRecord();
  if (defaultPlan) {
    appState.data.users.forEach((user) => {
      withDefaultBilling(user);
      if (user.billing.planName === removed.name) user.billing.planName = defaultPlan.name;
    });
  }
  persistData();
  resetAdminPlanForm("Plano excluido com sucesso.");
}

function handleAdminPlanRowAction(target) {
  const action = target.getAttribute("data-admin-plan-action");
  const planId = target.getAttribute("data-plan-id");
  if (!action || !planId) return;
  const plan = appState.data.plans.find((entry) => entry.id === planId);
  if (!plan) return;

  if (action === "edit") {
    fillAdminPlanForm(plan);
    return;
  }
  if (action === "set-default") {
    setDefaultPlan(planId);
    return;
  }
  if (action === "delete") {
    deletePlan(planId);
  }
}

function handlePlanSelect(planId) {
  const user = getCurrentUser();
  if (!user || user.type !== "cliente") return;
  const plan = getClientPlans().find((entry) => entry.id === planId);
  if (!plan) return;

  updateUser(user.id, (current) => ({
    ...current,
    billing: {
      ...current.billing,
      planName: plan.name,
    },
  }));
  appState.ui.plan.changeModalOpen = false;
  appState.ui.plan.message = `Plano alterado para ${plan.name}.`;
}

function saveCardPaymentMethod() {
  const user = getCurrentUser();
  if (!user || user.type !== "cliente") return;
  const card = appState.ui.plan.cardForm;
  card.error = "";

  if (!card.holderName.trim() || !card.taxId.trim() || !card.cardNumber.trim() || !card.expiry.trim() || !card.cvv.trim()) {
    card.error = "Preencha todos os campos do cartao.";
    return;
  }
  if (!card.consent) {
    card.error = "Aceite o termo LGPD para continuar.";
    return;
  }

  const digits = card.cardNumber.replace(/\D/g, "");
  const last4 = digits.slice(-4) || "0000";
  updateUser(user.id, (current) => ({
    ...current,
    billing: {
      ...current.billing,
      paymentMethod: "cartao",
      autoDebitCard: `Cartao final ${last4}`,
    },
  }));
  appState.ui.plan.paymentModalOpen = false;
  appState.ui.plan.cardForm = emptyCardForm();
  appState.ui.plan.message = "Forma de pagamento atualizada. Cartao definido como padrao.";
}

function handlePlanAction(actionId) {
  const user = getCurrentUser();
  if (!user || user.type !== "cliente") return;

  if (actionId === "plan-history") {
    appState.ui.plan.message = "Historico de faturas atualizado.";
    return;
  }

  if (actionId === "plan-copy-pix") {
    if (user.billing?.paymentStatus !== "atrasado") {
      appState.ui.plan.message = "PIX disponivel apenas apos vencimento.";
      return;
    }
    const pix = user.billing?.pixCode || "";
    if (pix && navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(pix).then(
        () => {
          appState.ui.plan.message = "Codigo PIX copiado.";
          render();
        },
        () => {
          appState.ui.plan.message = "Nao foi possivel copiar automaticamente. Copie manualmente.";
          render();
        },
      );
    } else {
      appState.ui.plan.message = "Nao foi possivel copiar automaticamente. Copie manualmente.";
    }
    return;
  }

  if (actionId === "plan-change") {
    if (getClientPlans().length <= 1) {
      appState.ui.plan.message = "Somente um plano disponivel no momento.";
      return;
    }
    appState.ui.plan.changeModalOpen = true;
    return;
  }

  if (actionId === "plan-change-method") {
    appState.ui.plan.paymentModalOpen = true;
    appState.ui.plan.cardForm = emptyCardForm();
    return;
  }
}

function handleClientRowAction(target) {
  const action = target.getAttribute("data-client-action");
  const userId = target.getAttribute("data-client-id");
  if (!action || !userId) return;

  const client = getUserById(userId);
  if (!client || client.type !== "cliente") return;

  if (action === "edit") {
    fillClientFormFromUser(client);
    appState.ui.activeTab = "clientes";
    return;
  }

  if (action === "reset-password") {
    const tempPassword = "Temp@1234";
    updateUser(client.id, (current) => ({
      ...current,
      password: tempPassword,
      mustChangePassword: true,
    }));
    appState.ui.adminUsers.message = `Senha resetada para ${client.username}: ${tempPassword}`;
    appState.ui.adminUsers.error = "";
    return;
  }

  if (action === "toggle-status") {
    updateUser(client.id, (current) => ({
      ...current,
      status: current.status === "active" ? "inactive" : "active",
    }));
    appState.ui.adminUsers.message = "Status do cliente atualizado.";
    appState.ui.adminUsers.error = "";
    enforcePaymentRules();
  }
}

function handleProfileClientAction(target) {
  const action = target.getAttribute("data-profile-client-action");
  const clientId = target.getAttribute("data-client-id");
  if (!action || !clientId) return;
  const client = getUserById(clientId);
  if (!client || client.type !== "cliente") return;

  if (action === "edit") {
    fillClientFormFromUser(client);
    appState.ui.activeTab = "clientes";
    return;
  }

  if (action === "toggle-status") {
    updateUser(client.id, (current) => ({
      ...current,
      status: current.status === "active" ? "inactive" : "active",
    }));
    enforcePaymentRules();
    appState.ui.profile.message = "Status do cliente alterado via perfil.";
  }
}

function closeLeadModal() {
  appState.ui.leads.modalOpen = false;
  appState.ui.leads.modalLeadIndex = -1;
}

function openLeadModal(leadIndex) {
  appState.ui.leads.modalOpen = true;
  appState.ui.leads.modalLeadIndex = Number(leadIndex);
}

function handleClick(event) {
  const target = event.target;

  if (target.id === "login-submit") {
    handleLogin();
    render();
    return;
  }

  if (target.id === "logout-btn") {
    endSession();
    render();
    return;
  }

  if (target.id === "first-access-save-password") {
    handleFirstAccessSave();
    render();
    return;
  }

  const menuBtn = target.closest("[data-tab]");
  if (menuBtn) {
    const user = getCurrentUser();
    const tab = menuBtn.getAttribute("data-tab");
    if (user && canAccessTab(user, tab)) {
      appState.ui.activeTab = tab;
      appState.ui.leads.query = "";
      appState.ui.leads.page = 1;
      closeLeadModal();
      appState.ui.adminUsers.error = "";
      appState.ui.adminUsers.message = "";
      appState.ui.plan.message = "";
      appState.ui.plan.changeModalOpen = false;
      appState.ui.plan.paymentModalOpen = false;
      appState.ui.plan.cardForm = emptyCardForm();
      appState.ui.notifications.showHistory = false;
      appState.ui.notifications.message = "";
      appState.ui.adminPlans.error = "";
      appState.ui.adminPlans.message = "";
      if (tab === "perfil") loadProfileForm(user);
    }
    render();
    return;
  }

  if (target.id === "notification-toggle-history") {
    appState.ui.notifications.showHistory = !appState.ui.notifications.showHistory;
    appState.ui.notifications.message = "";
    render();
    return;
  }

  const resolveNotificationBtn = target.closest("[data-notification-resolve]");
  if (resolveNotificationBtn) {
    const user = getCurrentUser();
    if (user) resolveNotification(resolveNotificationBtn.getAttribute("data-notification-resolve"), user);
    render();
    return;
  }

  if (target.id === "toggle-leads-loading") {
    appState.ui.leads.isLoading = !appState.ui.leads.isLoading;
    render();
    return;
  }

  if (target.id === "leads-prev-page" && appState.ui.leads.page > 1) {
    appState.ui.leads.page -= 1;
    render();
    return;
  }

  if (target.id === "leads-next-page") {
    appState.ui.leads.page += 1;
    render();
    return;
  }

  const rowClick = target.closest("[data-lead-index]");
  if (
    rowClick &&
    appState.ui.activeTab === "leads" &&
    !target.closest(".wa-link") &&
    !target.closest("[data-open-lead-modal]")
  ) {
    openLeadModal(rowClick.getAttribute("data-lead-index"));
    render();
    return;
  }

  const openModalBtn = target.closest("[data-open-lead-modal]");
  if (openModalBtn) {
    openLeadModal(openModalBtn.getAttribute("data-open-lead-modal"));
    render();
    return;
  }

  if (target.id === "lead-modal-cancel" || target.id === "lead-modal-close") {
    closeLeadModal();
    render();
    return;
  }

  const resultBtn = target.closest("[data-lead-result]");
  if (resultBtn) {
    const user = getCurrentUser();
    if (user) {
      applyLeadOutcome(user, appState.ui.leads.modalLeadIndex, resultBtn.getAttribute("data-lead-result"));
      closeLeadModal();
    }
    render();
    return;
  }

  if (target.id === "simulate-lead") {
    const user = getCurrentUser();
    if (user) {
      const row = generateLeadFromMapping(user);
      const rows = appState.data.leadsData[user.id] || [];
      rows.unshift(row);
      appState.data.leadsData[user.id] = normalizeLeadRows(rows, getLeadColumns(user));
      persistData();
    }
    render();
    return;
  }

  if (["wa-generate-qr", "wa-refresh-qr", "wa-mark-connected", "wa-disconnect", "wa-simulate-error", "wa-retry"].includes(target.id)) {
    handleWhatsAppAction(target.id);
    render();
    return;
  }

  if (target.id === "save-client-user") {
    saveClientFromForm();
    render();
    return;
  }

  if (target.id === "clear-client-form") {
    appState.ui.adminUsers.mode = "create";
    appState.ui.adminUsers.editingUserId = "";
    appState.ui.adminUsers.form = emptyClientForm();
    appState.ui.adminUsers.error = "";
    appState.ui.adminUsers.message = "Formulario limpo.";
    render();
    return;
  }

  const clientActionBtn = target.closest("[data-client-action]");
  if (clientActionBtn) {
    handleClientRowAction(clientActionBtn);
    render();
    return;
  }

  const profileClientActionBtn = target.closest("[data-profile-client-action]");
  if (profileClientActionBtn) {
    handleProfileClientAction(profileClientActionBtn);
    render();
    return;
  }

  if (target.id === "admin-plan-save") {
    saveAdminPlanFromForm();
    render();
    return;
  }

  if (target.id === "admin-plan-clear") {
    resetAdminPlanForm("Formulario limpo.");
    render();
    return;
  }

  const adminPlanActionBtn = target.closest("[data-admin-plan-action]");
  if (adminPlanActionBtn) {
    handleAdminPlanRowAction(adminPlanActionBtn);
    render();
    return;
  }

  if (["plan-change", "plan-history", "plan-change-method", "plan-copy-pix"].includes(target.id)) {
    handlePlanAction(target.id);
    render();
    return;
  }

  if (target.id === "plan-change-modal-cancel" || target.id === "plan-change-modal-close") {
    appState.ui.plan.changeModalOpen = false;
    render();
    return;
  }

  if (target.id === "plan-payment-modal-cancel" || target.id === "plan-payment-modal-close") {
    appState.ui.plan.paymentModalOpen = false;
    appState.ui.plan.cardForm = emptyCardForm();
    render();
    return;
  }

  const planSelectBtn = target.closest("[data-plan-select]");
  if (planSelectBtn) {
    handlePlanSelect(planSelectBtn.getAttribute("data-plan-select"));
    render();
    return;
  }

  if (target.id === "plan-save-payment-method") {
    saveCardPaymentMethod();
    render();
    return;
  }

  if (target.id === "save-profile") {
    handleProfileSave();
    render();
  }
}

function handleInput(event) {
  const target = event.target;

  if (target.id === "login-username") {
    appState.ui.login.username = target.value;
    return;
  }
  if (target.id === "login-password") {
    appState.ui.login.password = target.value;
    return;
  }

  if (target.id === "first-access-new-password") {
    appState.ui.firstAccess.newPassword = target.value;
    return;
  }
  if (target.id === "first-access-confirm-password") {
    appState.ui.firstAccess.confirmPassword = target.value;
    return;
  }

  if (target.id === "leads-search") {
    appState.ui.leads.query = target.value;
    appState.ui.leads.page = 1;
    render();
    return;
  }

  if (target.id === "wa-admin-user-selector") {
    appState.ui.adminWaViewUserId = target.value;
    render();
    return;
  }

  const clientFormMap = {
    "client-name": "name",
    "client-username": "username",
    "client-temp-password": "tempPassword",
    "client-status": "status",
    "client-qr-webhook": "qrWebhook",
    "client-leads-webhook": "leadsWebhook",
    "client-sheet-url": "sheetUrl",
    "client-columns-csv": "columnsCsv",
    "client-map-name": "mapName",
    "client-map-company": "mapCompany",
    "client-map-city": "mapCity",
    "client-map-stage": "mapStage",
    "client-map-date": "mapDate",
    "client-map-source": "mapSource",
    "client-plan-name": "planName",
    "client-payment-status": "paymentStatus",
    "client-overdue-days": "overdueDays",
    "client-payment-method": "paymentMethod",
  };
  if (clientFormMap[target.id]) {
    appState.ui.adminUsers.form[clientFormMap[target.id]] = target.value;
    return;
  }

  const adminPlanFormMap = {
    "admin-plan-name": "name",
    "admin-plan-status": "status",
    "admin-plan-price": "priceMonthly",
    "admin-plan-benefits": "benefits",
    "admin-plan-rules": "rules",
  };
  if (adminPlanFormMap[target.id]) {
    appState.ui.adminPlans.form[adminPlanFormMap[target.id]] = target.value;
    return;
  }
  if (target.id === "admin-plan-default") {
    appState.ui.adminPlans.form.isDefault = Boolean(target.checked);
    return;
  }

  const cardFormMap = {
    "plan-card-holder": "holderName",
    "plan-card-taxid": "taxId",
    "plan-card-number": "cardNumber",
    "plan-card-expiry": "expiry",
    "plan-card-cvv": "cvv",
  };
  if (cardFormMap[target.id]) {
    appState.ui.plan.cardForm[cardFormMap[target.id]] = target.value;
    return;
  }
  if (target.id === "plan-card-consent") {
    appState.ui.plan.cardForm.consent = Boolean(target.checked);
    return;
  }

  const profileMap = {
    "profile-name": "name",
    "profile-current-password": "currentPassword",
    "profile-new-password": "newPassword",
    "profile-confirm-password": "confirmPassword",
  };
  if (profileMap[target.id]) {
    appState.ui.profile[profileMap[target.id]] = target.value;
  }
}

function render() {
  enforcePaymentRules();
  app.innerHTML = App();
}

app.addEventListener("click", handleClick);
app.addEventListener("input", handleInput);
app.addEventListener("change", handleInput);

render();
