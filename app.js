/**
 * Dashboard TI - Landing Page Executiva Editável com Indicadores Consolidados
 */

const STORAGE_KEY_LEGACY_DATA = "dashboard_ti_full_data_v2";
const STORAGE_KEY_PUBLISHED_PERIODS = "dashboard_ti_published_periods";
const STORAGE_KEY_LOCAL_PERIODS = "dashboard_ti_local_periods";
const STORAGE_KEY_PASSWORD = "dashboard_ti_pwd";
const STORAGE_KEY_AUTH = "dashboard_ti_auth_session";
const STORAGE_KEY_GH_TOKEN = "dashboard_ti_gh_token";
const STORAGE_KEY_GH_REPO = "dashboard_ti_gh_repo";
const STORAGE_KEY_GH_BRANCH = "dashboard_ti_gh_branch";
const PREVIEW_PERIODS_API = "api/preview-periods";

// Dados Oficiais Consolidados (Baseados nos dados oficiais de Outubro com histórico e estrutura genérica reutilizável)
const DEFAULT_DATA = {
  general: {
    badge: "Painel Executivo Geral",
    title: "Indicadores Departamento TI",
    subtitle:
      "Acompanhamento consolidado de entregas, engajamento de marketing, resolução de tickets, evolução de comunidades, projetos de sistemas/IA e roadmap estratégico.",
  },

  // 1. SEÇÃO CERTIFICADOS
  certificates: {
    tag: "Portal de Operações",
    title: "Certificados",
    period: "01/10/2026 a 30/10/2026",
    desc: "Métricas operacionais de emissão de certificados, clientes atendidos e controle de pendências.",
    delivered: 158, // Clientes atendidos
    issued: 749, // Certificados emitidos
    waiting: 3, // Pedidos em aguardo
    improved: [
      "Pedidos em aguardo reduziram de 7 para 3 (-57,1%), com menos pendências de informações ou validação do cliente.",
      "Capacidade contínua de atendimento em lotes mesmo com variações sazonais de volume.",
    ],
    attention: [
      "Queda no volume total: emissão caiu de 1.267 para 749 (-40,9%) e clientes atendidos de 185 para 158 (-14,6%).",
      "A média de certificados por cliente caiu de 6,8 para 4,7, indicando menor volume de formandos por contrato.",
    ],
  },

  // 2. SEÇÃO MARKETING
  marketing: {
    tag: "Aquisição & Tráfego",
    title: "Marketing",
    period: "Campanhas Mensais",
    desc: "Desempenho de campanhas de e-mail marketing, WhatsApp, canais orgânicos e tráfego pago.",
    leadsEmail: 97,
    leadsWpp: 14,
    leadsPaid: 143,
    campaigns: [
      { name: "NEWSLETTER - 4msgs", emailLeads: "30 leads", wppLeads: "-", costObs: "Orgânico" },
      { name: "PODZORA - 5msgs", emailLeads: "30 leads", wppLeads: "-", costObs: "Orgânico (+11,1%)" },
      { name: "REVIEW 1° ENCONTRO LÍDERES - 8msgs", emailLeads: "37 leads", wppLeads: "14 leads", costObs: "Orgânico" },
      { name: "CAMPANHAS REDES SOCIAIS (Infoprodutores)", emailLeads: "-", wppLeads: "-", costObs: "143 leads (Tráfego Pago)" },
    ],
    improved: [
      "Tráfego pago (Agência terceirizada): melhorou de 119 para 143 leads (+20,2%), com 24 leads adicionais.",
      "O Podzora manteve tração estável e positiva, subindo de 27 para 30 leads (+11,1%).",
      "Review do 1º Encontro de Líderes gerou 14 levantadas de mão diretas no WhatsApp.",
    ],
    attention: [
      "Ações internas e e-mail (Orgânico): queda expressiva de 615 para 97 leads (-84,2%) devido à ausência de megaevento presencial no período.",
      "Newsletter caiu de 51 para 30 leads (-41,2%), acompanhando a redução do volume de disparos de 8 para 4 mensagens.",
    ],
  },

  // 3. SEÇÃO TICKETS (Dashboard oficial preservado)
  tickets: {
    tag: "Suporte & Chamados",
    title: "Tickets",
    period: "Acompanhamento Mensal",
    desc: "Acompanhamento executivo de chamados abertos, resolvidos e produtividade individual da equipe de TI.",
    badge: "Indicadores Mensais do TI",
    heroTitle: "Visão mensal do desempenho do departamento de TI.",
    heroDescription:
      "Dashboard executivo com leitura rápida de abertos, resolvidos, percentual individual e desempenho total do setor em relação à meta mensal acima de 80%.",
    goal: 80,
    team: [
      { role: "CTO", name: "Pedro", opened: 14, resolved: 5 },
      { role: "Supervisor", name: "Frank", opened: 2, resolved: 1 },
      { role: "Analista", name: "Clever", opened: 7, resolved: 51 },
      { role: "Analista", name: "Kauan", opened: 1, resolved: 7 },
    ],
    cycles: [
      { name: "Clever", c1: "16", c2: "16", c3: "7", c4: "12" },
      { name: "Kauan", c1: "1", c2: "1", c3: "-", c4: "1" },
      { name: "Frank", c1: "-", c2: "-", c3: "-", c4: "-" },
      { name: "Pedro", c1: "-", c2: "1", c3: "-", c4: "-" },
    ],
    improved: [
      "A taxa de conclusão subiu de 64,37% para 72,73% (+8,36 pontos percentuais).",
      "Os tickets resolvidos aumentaram de 56 para 64 (+14,3%), enquanto os abertos caíram de 31 para 24 (-22,6%).",
      "Alta produtividade operacional dos analistas Clever (87,93%) e Kauan (87,50%), superando a meta individual de 80%.",
    ],
    attention: [
      "A meta global acima de 80% ainda não foi atingida (ficou em 72,73%). Faltaram 7 conclusões para bater a meta de 80,68%.",
      "Pedro concentra 14 dos 24 tickets em aberto; demanda alinhamento de prioridades de gestão técnica e mitigação de gargalos.",
    ],
  },

  // 4. SEÇÃO COMUNIDADES
  communities: {
    tag: "Engajamento & Canais",
    title: "Comunidades",
    period: "Crescimento Acumulado",
    desc: "Monitoramento de captação de leads em páginas de conversão e membros ativos nos grupos de WhatsApp.",
    rdLeads: 112,
    wppLeads: 110,
    improved: [
      "Crescimento constante: inscritos na página passaram de 105 para 112 (+6,7%; +7 leads).",
      "Grupo do WhatsApp avançou para 110 membros ativos (+2,8%; +3 membros).",
      "Retenção sólida e engajamento qualificado da Comunidade Líderes FEX.",
    ],
    attention: [
      "Desaceleração no ritmo de novas entradas quando comparado aos meses de pico (julho/agosto).",
      "Gap entre novos leads na página e entrada no grupo do WhatsApp: necessário otimizar página de agradecimento e link direto para o grupo.",
    ],
  },

  // 5. SEÇÃO SISTEMAS E IA
  systems: {
    tag: "Engenharia & Soluções",
    title: "Sistemas e IA",
    period: "Entregas & Projetos",
    desc: "Status de implantação, migrações, integrações e novos produtos em desenvolvimento.",
    projects: [
      {
        name: "FEX Corp",
        status: "done",
        statusText: "Alinhado / Em Finalização",
        planned:
          "Definição de escopo para gestão de clientes, contratos e entregáveis, além de integração com Notion.",
        done: "Alinhamento realizado com foco em gestão de clientes, contratos e dashboards. Melhorias apontadas pelo time + revisão em finalização. Versão 1.0 do encoder de Plano de Ensino estruturado pronta.",
      },
      {
        name: "JACAD (Novo Sistema Acadêmico)",
        status: "progress",
        statusText: "Em Validação / Treinamento",
        planned: "Montar plano de virada de chave de sistemas (TGC e pós-graduações).",
        done: "Pacote de horas extras de treinamento concluído em 08 e 09/10. Simulação de migração de dados do Unimestre avançou bem. Análise de orçamento para fluxo sem financeiro em andamento.",
      },
      {
        name: "UNICO SKILL & FEX Hub Matrículas",
        status: "done",
        statusText: "Validado / Aguardando Cursos",
        planned: "Construir integração direta com JACAD.",
        done: "Sistema FEX Hub Matrículas (web app) criado e validado para gerenciar pedidos recebidos e aprovação. Pendência atual: lista final de cursos para parametrização.",
      },
      {
        name: "Sólides (Ambiente LXP)",
        status: "progress",
        statusText: "Ambiente Criado",
        planned: "Construir ambiente LXP dedicado para a Sólides.",
        done: "Ambiente criado com sucesso. Pendências: definição sobre integração via JACAD/Unimestre e envio de pacote de assets visuais do cliente para tematização.",
      },
      {
        name: "App FEX Comercial + Gerador de Propostas",
        status: "pause",
        statusText: "Pausado Temporariamente",
        planned: "Retomar planejamento e prototipação com apoio da IA Zora.",
        done: "Projeto pausado estrategicamente para focar nos prazos de migração do JACAD e Hub de Matrículas.",
      },
    ],
  },

  // 6. SEÇÃO PLANEJAMENTO
  planning: {
    tag: "Roadmap Estratégico",
    title: "Planejamento",
    period: "Metas Próximo Ciclo",
    desc: "Próximos passos prioritários, campanhas estratégicas e entregas do próximo ciclo.",
    categories: [
      {
        title: "Campanhas & Aquisição",
        items: [
          "B2C Extensão Universitária - Proposta Plano Bronze (Esquenta Black Friday).",
          "B2C Pós-Graduação - Proposta Plano Prata.",
          "B2B - Convite para palestras corporativas e Workshops de T&D.",
          "Novo convite para participação da nova temporada do Podzora.",
          "Funis de Tráfego Pago: Formações FEX, Extensão Universitária A/B e Gênio Oculto.",
        ],
      },
      {
        title: "Sistemas & Infraestrutura",
        items: [
          "Finalização da migração JACAD + Plataforma LXP + Biblioteca Virtual.",
          "Definição oficial da data de virada de chave de sistemas (TGC e Pós).",
          "Disponibilização da versão de produção do FEX Corp para os gestores.",
          "Parametrização do catálogo de cursos na esteira do FEX Hub Matrículas.",
        ],
      },
      {
        title: "Operações & Atendimento",
        items: [
          "Redução das pendências de validação e emissão ágil no Portal de Certificados.",
          "Atingimento da meta de 80% nos tickets através da redistribuição de chamados.",
          "Implementação de teste A/B no fluxo de entrada da Comunidade Líderes FEX.",
        ],
      },
    ],
  },
};

const DEFAULT_PASSWORD = "admin123";
const FIRST_PERIOD = "2026-10";
const MONTH_LABELS = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

// Estado da Aplicação
let publishedPeriods = readStoredPeriods(STORAGE_KEY_PUBLISHED_PERIODS)
  || readStoredPeriods(STORAGE_KEY_LEGACY_DATA)
  || { [FIRST_PERIOD]: DEFAULT_DATA };
let localPeriods = readStoredPeriods(STORAGE_KEY_LOCAL_PERIODS) || {};
let previewPeriods = null;
let selectedPeriod;
let appData;
let isAuthenticated = sessionStorage.getItem(STORAGE_KEY_AUTH) === "true";

// Utilitários de cálculo e formatação
function formatPercent(value) {
  return `${value.toFixed(2).replace(".", ",")}%`;
}

function calculateRate(opened, resolved) {
  const total = opened + resolved;
  if (!total) return 0;
  return (resolved / total) * 100;
}

function escapeHtml(text) {
  if (typeof text !== "string") return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderTextLines(items) {
  if (!items || !items.length) return "";
  return items
    .map((item) => {
      const trimmed = item.trim();
      if (!trimmed) {
        return '<li class="empty-line">&nbsp;</li>';
      }
      return `<li>${escapeHtml(item)}</li>`;
    })
    .join("");
}

function isPeriodKey(key) {
  return /^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(key);
}

function formatPeriod(key) {
  const [year, month] = key.split("-");
  return `${MONTH_LABELS[Number(month) - 1]} de ${year}`;
}

function isDashboardData(data) {
  if (!data?.general || !data?.planning || !data?.systems) return false;
  const { certificates, marketing, tickets, communities } = data;
  return [certificates, marketing, tickets, communities].every((section) =>
    Array.isArray(section?.improved) && Array.isArray(section?.attention)
  ) && [marketing?.campaigns, tickets?.team, data.systems.projects, data.planning.categories]
    .every(Array.isArray) && (tickets.cycles == null || Array.isArray(tickets.cycles));
}

function normalizePeriods(data) {
  if (data?.periods && typeof data.periods === "object") {
    const entries = Object.entries(data.periods);
    if (entries.every(([key, snapshot]) => isPeriodKey(key) && isDashboardData(snapshot))) {
      return Object.fromEntries(entries);
    }
    return null;
  }

  if (!isDashboardData(data)) return null;
  const datedPeriod = String(data.certificates.period).match(/\b\d{2}\/(\d{2})\/(\d{4})\b/);
  const key = datedPeriod ? `${datedPeriod[2]}-${datedPeriod[1]}` : FIRST_PERIOD;
  return { [isPeriodKey(key) ? key : FIRST_PERIOD]: data };
}

function readStoredPeriods(key) {
  try {
    return normalizePeriods(JSON.parse(localStorage.getItem(key)));
  } catch (error) {
    console.warn("Não foi possível ler os períodos salvos:", error);
    return null;
  }
}

function getHistory() {
  return { ...publishedPeriods, ...previewPeriods, ...localPeriods };
}

async function initAppData() {
  try {
    const response = await fetch("data.json", { cache: "no-store" });
    if (response.ok) {
      const periods = normalizePeriods(await response.json());
      if (periods && Object.keys(periods).length) {
        publishedPeriods = periods;
        localStorage.setItem(STORAGE_KEY_PUBLISHED_PERIODS, JSON.stringify({ periods }));
        const pending = readStoredPeriods(STORAGE_KEY_LOCAL_PERIODS) || {};
        localPeriods = Object.fromEntries(Object.entries(pending).filter(([key, snapshot]) =>
          JSON.stringify(snapshot) !== JSON.stringify(periods[key])
        ));
        localStorage.setItem(STORAGE_KEY_LOCAL_PERIODS, JSON.stringify({ periods: localPeriods }));
      }
    }
  } catch (error) {
    console.warn("Não foi possível carregar o histórico publicado, usando os dados locais:", error);
  }

  await initPreviewPeriods();
  selectPeriod(Object.keys(getHistory()).sort().at(-1));
  document.getElementById("btn-edit-toggle").disabled = false;
  document.getElementById("btn-export-html").disabled = false;
}

async function initPreviewPeriods() {
  if (!["127.0.0.1", "localhost"].includes(location.hostname)) return;

  try {
    const response = await fetch(PREVIEW_PERIODS_API, { cache: "no-store" });
    if (!response.ok) return;
    previewPeriods = normalizePeriods(await response.json());
    if (!previewPeriods) return;

    // Recover drafts saved before the preview had shared storage.
    const drafts = Object.fromEntries(Object.entries(localPeriods).filter(([period]) =>
      !Object.hasOwn(previewPeriods, period)
    ));
    if (Object.keys(drafts).length) await writePreviewPeriods(drafts, previewPeriods);
    discardSyncedDrafts();
  } catch (error) {
    console.warn("Não foi possível sincronizar os dados da prévia:", error);
  }
}

function discardSyncedDrafts() {
  const pending = readStoredPeriods(STORAGE_KEY_LOCAL_PERIODS) || {};
  const periods = Object.fromEntries(Object.entries(pending).filter(([period, snapshot]) =>
    JSON.stringify(snapshot) !== JSON.stringify(previewPeriods[period])
  ));
  localStorage.setItem(STORAGE_KEY_LOCAL_PERIODS, JSON.stringify({ periods }));
  localPeriods = periods;
}

async function writePreviewPeriods(periods, baseline) {
  const previous = Object.fromEntries(Object.keys(periods).map((period) => [period, baseline?.[period] ?? null]));
  const response = await fetch(PREVIEW_PERIODS_API, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ periods, previous }),
  });
  const result = await response.json();
  const updated = normalizePeriods(result);
  if (updated) previewPeriods = updated;
  if (!response.ok || !updated) throw new Error(result.error || "Falha ao salvar no servidor local.");
}

async function savePeriods(updates, period, baseline = previewPeriods) {
  saveLocalPeriods(updates, period);
  if (previewPeriods === null) return true;

  try {
    await writePreviewPeriods(updates, baseline);
    discardSyncedDrafts();
    selectPeriod(selectedPeriod);
    return true;
  } catch (error) {
    alert(`${error.message} A edição ficou salva neste navegador.`);
    return false;
  }
}

function saveLocalPeriods(updates, period) {
  const periods = { ...readStoredPeriods(STORAGE_KEY_LOCAL_PERIODS), ...updates };
  localStorage.setItem(STORAGE_KEY_LOCAL_PERIODS, JSON.stringify({ periods }));
  localPeriods = periods;
  selectPeriod(period);
}

function selectPeriod(key) {
  const history = getHistory();
  if (!Object.hasOwn(history, key)) return;
  selectedPeriod = key;
  appData = history[key];
  renderHistory(Object.keys(history).sort().reverse());
  renderAllSections();
}

const historyYear = document.getElementById("history-year");
const historyMonth = document.getElementById("history-month");

function renderHistory(keys) {
  const [year] = selectedPeriod.split("-");
  const years = [...new Set(keys.map((key) => key.slice(0, 4)))];
  const months = keys.filter((key) => key.startsWith(`${year}-`));
  historyYear.replaceChildren(...years.map((value) => new Option(value, value)));
  historyMonth.replaceChildren(...months.map((key) => new Option(MONTH_LABELS[Number(key.slice(5)) - 1], key)));
  historyYear.value = year;
  historyMonth.value = selectedPeriod;
  historyYear.disabled = false;
  historyMonth.disabled = false;
  document.getElementById("history-period").textContent = `Exibindo ${formatPeriod(selectedPeriod)}`;
}

historyYear.addEventListener("change", () => {
  const key = Object.keys(getHistory()).filter((period) => period.startsWith(`${historyYear.value}-`)).sort().at(-1);
  selectPeriod(key);
});
historyMonth.addEventListener("change", () => selectPeriod(historyMonth.value));

function getStoredPassword() {
  return localStorage.getItem(STORAGE_KEY_PASSWORD) || DEFAULT_PASSWORD;
}

function setStoredPassword(newPassword) {
  if (newPassword && newPassword.trim()) {
    localStorage.setItem(STORAGE_KEY_PASSWORD, newPassword.trim());
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

// ==========================================
// RENDERIZAÇÃO DAS 6 SEÇÕES NA LANDING PAGE
// ==========================================
function renderAllSections() {
  // Cabeçalho da Landing Page
  document.getElementById("main-badge").textContent = appData.general.badge;
  document.getElementById("main-title").textContent = appData.general.title;
  document.getElementById("main-subtitle").textContent = appData.general.subtitle;

  // 1. Renderizar Certificados
  renderCertificates();

  // 2. Renderizar Marketing
  renderMarketing();

  // 3. Renderizar Tickets (Mantendo fidelidade total ao visual original)
  renderTickets();

  // 4. Renderizar Comunidades
  renderCommunities();

  // 5. Renderizar Sistemas e IA
  renderSystems();

  // 6. Renderizar Planejamento
  renderPlanning();

  updateModeUI();
}

// 1. Seção Certificados
function renderCertificates() {
  const cert = appData.certificates;
  document.getElementById("cert-tag").textContent = cert.tag;
  document.getElementById("cert-title").textContent = cert.title;
  document.getElementById("cert-period").textContent = cert.period;
  document.getElementById("cert-desc").textContent = cert.desc;

  const avgPerClient = cert.delivered > 0 ? (cert.issued / cert.delivered).toFixed(1) : "0";

  document.getElementById("cert-kpi-grid").innerHTML = `
    <article class="kpi-card">
      <span>Pedidos Entregues (Clientes)</span>
      <strong>${cert.delivered}</strong>
      <small>Clientes atendidos com sucesso</small>
    </article>
    <article class="kpi-card">
      <span>Certificados Emitidos</span>
      <strong>${cert.issued}</strong>
      <small>Média de ${avgPerClient} certificados / cliente</small>
    </article>
    <article class="kpi-card">
      <span>Pedidos em Aguardo</span>
      <strong style="color: ${cert.waiting <= 5 ? "#86efac" : "#fca5a5"};">${cert.waiting}</strong>
      <small>Aguardando validação do cliente</small>
    </article>
  `;

  document.getElementById("cert-perf-box").innerHTML = `
    <h4>📊 Resumo da Performance - Certificados</h4>
    <div class="performance-grid">
      <div class="perf-column positive">
        <h5>✅ O que Melhorou / Destaques</h5>
        <ul>
          ${renderTextLines(cert.improved)}
        </ul>
      </div>
      <div class="perf-column warning">
        <h5>⚠️ Pontos de Atenção</h5>
        <ul>
          ${renderTextLines(cert.attention)}
        </ul>
      </div>
    </div>
  `;
}

// 2. Seção Marketing
function renderMarketing() {
  const mkt = appData.marketing;
  document.getElementById("mkt-tag").textContent = mkt.tag;
  document.getElementById("mkt-title").textContent = mkt.title;
  document.getElementById("mkt-period").textContent = mkt.period;
  document.getElementById("mkt-desc").textContent = mkt.desc;

  const totalLeads = (Number(mkt.leadsEmail) || 0) + (Number(mkt.leadsWpp) || 0) + (Number(mkt.leadsPaid) || 0);

  document.getElementById("mkt-kpi-grid").innerHTML = `
    <article class="kpi-card">
      <span>Leads E-mails (Orgânico)</span>
      <strong>${mkt.leadsEmail}</strong>
      <small>Levantadas de mão por e-mail</small>
    </article>
    <article class="kpi-card">
      <span>Leads WhatsApp</span>
      <strong>${mkt.leadsWpp}</strong>
      <small>Levantadas de mão WhatsApp</small>
    </article>
    <article class="kpi-card">
      <span>Tráfego Pago (Redes)</span>
      <strong>${mkt.leadsPaid}</strong>
      <small>Infoprodutores & Ads</small>
    </article>
    <article class="kpi-card">
      <span>Total de Leads do Mês</span>
      <strong style="color: #38bdf8;">${totalLeads}</strong>
      <small>Soma dos canais integrados</small>
    </article>
  `;

  document.getElementById("mkt-table-body").innerHTML = mkt.campaigns
    .map(
      (camp) => `
      <tr>
        <td><strong>${escapeHtml(camp.name)}</strong></td>
        <td>${escapeHtml(camp.emailLeads)}</td>
        <td>${escapeHtml(camp.wppLeads)}</td>
        <td><span class="badge" style="background:rgba(56,189,248,0.1);color:#bae6fd;border-color:rgba(56,189,248,0.3);">${escapeHtml(
          camp.costObs
        )}</span></td>
      </tr>
    `
    )
    .join("");

  document.getElementById("mkt-perf-box").innerHTML = `
    <h4>📈 Resumo da Performance - Marketing</h4>
    <div class="performance-grid">
      <div class="perf-column positive">
        <h5>✅ Destaques Positivos</h5>
        <ul>
          ${renderTextLines(mkt.improved)}
        </ul>
      </div>
      <div class="perf-column warning">
        <h5>⚠️ Pontos de Atenção</h5>
        <ul>
          ${renderTextLines(mkt.attention)}
        </ul>
      </div>
    </div>
  `;
}

// 3. Seção Tickets
function renderTickets() {
  const t = appData.tickets;
  document.getElementById("tickets-tag").textContent = t.tag;
  document.getElementById("tickets-title").textContent = t.title;
  document.getElementById("tickets-period").textContent = t.period;
  document.getElementById("tickets-desc").textContent = t.desc;

  document.getElementById("hero-badge").textContent = t.badge;
  document.getElementById("hero-title").textContent = t.heroTitle;
  document.getElementById("hero-description").textContent = t.heroDescription;

  const totals = t.team.reduce(
    (acc, person) => {
      acc.opened += Number(person.opened) || 0;
      acc.resolved += Number(person.resolved) || 0;
      return acc;
    },
    { opened: 0, resolved: 0 }
  );

  const departmentRate = calculateRate(totals.opened, totals.resolved);
  const goalReached = departmentRate > t.goal;

  // Lista compacta do Hero lateral
  document.getElementById("people-list").innerHTML = t.team
    .map(
      (person) => `
      <article class="person-row">
        <div>
          <span>${escapeHtml(person.role)}</span>
          <strong>${escapeHtml(person.name)}</strong>
        </div>
        <strong class="person-rate">${formatPercent(
          calculateRate(Number(person.opened) || 0, Number(person.resolved) || 0)
        )}</strong>
      </article>
    `
    )
    .join("");

  // Sumário Executivo com barra de progresso
  document.getElementById("summary").innerHTML = `
    <section class="summary-card">
      <div class="summary-top">
        <div>
          <span class="summary-label">Resultado do departamento</span>
          <strong class="summary-rate">${formatPercent(departmentRate)}</strong>
          <p class="summary-meta">Meta do departamento: acima de ${t.goal}%</p>
          <p class="summary-status ${goalReached ? "status-ok" : "status-alert"}">
            ${goalReached ? "Meta atingida" : "Meta não atingida"}
          </p>
        </div>
        <div class="summary-pill">Total limitado visualmente a 100%</div>
      </div>
      <div class="progress-block">
        <div class="progress-label">
          <span>Progresso total</span>
          <strong>${formatPercent(Math.min(departmentRate, 100))}</strong>
        </div>
        <div class="progress-track">
          <div class="progress-bar" style="width: ${Math.min(departmentRate, 100)}%;"></div>
        </div>
      </div>
      <div class="summary-stats">
        <article class="summary-stat">
          <span>Total abertos</span>
          <strong>${totals.opened}</strong>
        </article>
        <article class="summary-stat">
          <span>Total resolvidos</span>
          <strong>${totals.resolved}</strong>
        </article>
        <article class="summary-stat">
          <span>Resultado atual</span>
          <strong>${formatPercent(departmentRate)}</strong>
        </article>
      </div>
    </section>
  `;

  // Grid dos Colaboradores
  document.getElementById("team-grid").innerHTML = t.team
    .map((person) => {
      const opened = Number(person.opened) || 0;
      const resolved = Number(person.resolved) || 0;
      const rate = calculateRate(opened, resolved);
      const safeRate = Math.max(0, Math.min(rate, 100));

      return `
        <article class="member-card">
          <div class="member-head">
            <span class="role">${escapeHtml(person.role)}</span>
            <h2>${escapeHtml(person.name)}</h2>
          </div>
          <div class="member-rate">
            <div>
              <span>Percentual individual</span>
              <strong>${formatPercent(rate)}</strong>
            </div>
            <span>${resolved} resolvidos</span>
          </div>
          <div class="metric-list">
            <div class="metric">
              <span>Abertos</span>
              <strong>${opened}</strong>
            </div>
            <div class="metric">
              <span>Resolvidos</span>
              <strong>${resolved}</strong>
            </div>
            <div class="metric">
              <span>Total tratado</span>
              <strong>${opened + resolved}</strong>
            </div>
          </div>
          <div class="progress-block">
            <div class="progress-label">
              <span>Resolvidos / total</span>
              <strong>${formatPercent(rate)}</strong>
            </div>
            <div class="progress-track">
              <div class="progress-bar" style="width: ${safeRate}%;"></div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Tabela de Ciclos de Tickets
  document.getElementById("cycles-table-body").innerHTML = t.cycles?.length
    ? t.cycles
      .map(
        (c) => `
        <tr>
          <td><strong>${escapeHtml(c.name)}</strong></td>
          <td>${escapeHtml(String(c.c1 ?? "-") || "-")}</td>
          <td>${escapeHtml(String(c.c2 ?? "-") || "-")}</td>
          <td>${escapeHtml(String(c.c3 ?? "-") || "-")}</td>
          <td>${escapeHtml(String(c.c4 ?? "-") || "-")}</td>
        </tr>
      `
      )
      .join("")
    : '<tr><td colspan="5">Nenhum ciclo registrado neste período.</td></tr>';

  // Resumo de Performance dos Tickets
  document.getElementById("tickets-perf-box").innerHTML = `
    <h4>🎯 Resumo da Performance - Tickets</h4>
    <div class="performance-grid">
      <div class="perf-column positive">
        <h5>✅ Evolução Positiva</h5>
        <ul>
          ${renderTextLines(t.improved)}
        </ul>
      </div>
      <div class="perf-column warning">
        <h5>⚠️ Pontos de Atenção</h5>
        <ul>
          ${renderTextLines(t.attention)}
        </ul>
      </div>
    </div>
  `;
}

// 4. Seção Comunidades
function renderCommunities() {
  const com = appData.communities;
  document.getElementById("com-tag").textContent = com.tag;
  document.getElementById("com-title").textContent = com.title;
  document.getElementById("com-period").textContent = com.period;
  document.getElementById("com-desc").textContent = com.desc;

  const totalMembers = (Number(com.rdLeads) || 0) + (Number(com.wppLeads) || 0);

  document.getElementById("com-kpi-grid").innerHTML = `
    <article class="kpi-card">
      <span>Inscritos Página (RD Station)</span>
      <strong>${com.rdLeads}</strong>
      <small>Leads captados na landing page</small>
    </article>
    <article class="kpi-card">
      <span>Grupo WhatsApp Ativo</span>
      <strong>${com.wppLeads}</strong>
      <small>Membros participantes ativos</small>
    </article>
    <article class="kpi-card">
      <span>Total Acumulado de Leads</span>
      <strong style="color: #c084fc;">${totalMembers}</strong>
      <small>Alcance consolidado das comunidades</small>
    </article>
  `;

  document.getElementById("com-perf-box").innerHTML = `
    <h4>👥 Resumo da Performance - Comunidades</h4>
    <div class="performance-grid">
      <div class="perf-column positive">
        <h5>✅ Destaques do Mês</h5>
        <ul>
          ${renderTextLines(com.improved)}
        </ul>
      </div>
      <div class="perf-column warning">
        <h5>⚠️ Pontos de Atenção</h5>
        <ul>
          ${renderTextLines(com.attention)}
        </ul>
      </div>
    </div>
  `;
}

// 5. Seção Sistemas e IA
function renderSystems() {
  const sys = appData.systems;
  document.getElementById("sys-tag").textContent = sys.tag;
  document.getElementById("sys-title").textContent = sys.title;
  document.getElementById("sys-period").textContent = sys.period;
  document.getElementById("sys-desc").textContent = sys.desc;

  document.getElementById("sys-projects-grid").innerHTML = sys.projects
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-card-header">
          <h4>${escapeHtml(p.name)}</h4>
          <span class="project-status-badge ${p.status}">${escapeHtml(p.statusText)}</span>
        </div>
        <div class="project-info-block">
          <strong>Planejado</strong>
          <p>${escapeHtml(p.planned)}</p>
        </div>
        <div class="project-info-block">
          <strong>Realizado / Status Atual</strong>
          <p>${escapeHtml(p.done)}</p>
        </div>
      </article>
    `
    )
    .join("");
}

// 6. Seção Planejamento
function renderPlanning() {
  const plan = appData.planning;
  document.getElementById("plan-tag").textContent = plan.tag;
  document.getElementById("plan-title").textContent = plan.title;
  document.getElementById("plan-period").textContent = plan.period;
  document.getElementById("plan-desc").textContent = plan.desc;

  document.getElementById("plan-roadmap-grid").innerHTML = plan.categories
    .map(
      (cat) => `
      <article class="plan-card">
        <div class="plan-card-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <h4>${escapeHtml(cat.title)}</h4>
        <ul>
          ${renderTextLines(cat.items)}
        </ul>
      </article>
    `
    )
    .join("");
}

function updateModeUI() {
  const badge = document.getElementById("mode-badge");
  const editBtnText = document.getElementById("btn-edit-text");
  if (isAuthenticated) {
    badge.textContent = "Modo Administrador";
    badge.classList.add("badge-active");
    editBtnText.textContent = "Editar Painel";
  } else {
    badge.textContent = "Visualização";
    badge.classList.remove("badge-active");
    editBtnText.textContent = "Acesso Editor";
  }
}

// ==========================================
// CENTRAL DE EDIÇÃO COMPLETA (MODAL + ABAS)
// ==========================================
const modal = document.getElementById("edit-modal");
const btnEditToggle = document.getElementById("btn-edit-toggle");
const btnModalClose = document.getElementById("btn-modal-close");
const btnCancelEdit = document.getElementById("btn-cancel-edit");
const authSection = document.getElementById("auth-section");
const editorSection = document.getElementById("editor-section");
const authForm = document.getElementById("auth-form");
const authError = document.getElementById("auth-error");
const adminPasswordInput = document.getElementById("admin-password");
const masterEditorForm = document.getElementById("master-editor-form");
const btnResetDefault = document.getElementById("btn-reset-default");
const newPeriodButton = document.getElementById("btn-new-period");
const newPeriodFields = document.getElementById("new-period-fields");
const periodYearInput = document.getElementById("input-period-year");
const periodMonthInput = document.getElementById("input-period-month");
const periodFeedback = document.getElementById("new-period-feedback");
const certificatePeriodInput = document.getElementById("input-cert-period");
const tokenInput = document.getElementById("input-gh-token");
let editorPeriod;
let editorData;
let editorPreviewPeriods;
let isNewPeriod = false;
let savingPeriod = false;
let suggestedCertificatePeriod;

periodMonthInput.replaceChildren(...MONTH_LABELS.map((label, index) =>
  new Option(label, String(index + 1).padStart(2, "0"))
));

// Gerenciamento de Abas
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    const tabId = btn.dataset.tab;
    const targetContent = document.getElementById(tabId);
    if (targetContent) targetContent.classList.add("active");
  });
});

function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  if (isAuthenticated) {
    showEditorView();
  } else {
    showAuthView();
  }
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  authError.style.display = "none";
  adminPasswordInput.value = "";
}

function showAuthView() {
  authSection.style.display = "block";
  editorSection.style.display = "none";
  setTimeout(() => adminPasswordInput.focus(), 100);
}

function showEditorView() {
  authSection.style.display = "none";
  editorSection.style.display = "block";
  editorPeriod = selectedPeriod;
  editorPreviewPeriods = previewPeriods;
  setEditorPeriodMode(false);

  document.getElementById("input-new-password").value = "";
  tokenInput.value = localStorage.getItem(STORAGE_KEY_GH_TOKEN) || "";
  document.getElementById("input-gh-repo").value = localStorage.getItem(STORAGE_KEY_GH_REPO) || "DEVFEX00/indicadores-ti";
  document.getElementById("input-gh-branch").value = localStorage.getItem(STORAGE_KEY_GH_BRANCH) || "main";
  updateSavePeriodLabel();
}

function newPeriodTemplate(source) {
  const template = structuredClone(source);
  Object.assign(template.certificates, { period: "", delivered: 0, issued: 0, waiting: 0, improved: [], attention: [] });
  Object.assign(template.marketing, { leadsEmail: 0, leadsWpp: 0, leadsPaid: 0, campaigns: [], improved: [], attention: [] });
  Object.assign(template.tickets, { cycles: [], improved: [], attention: [] });
  template.tickets.team = template.tickets.team.map((person) => ({ ...person, opened: 0, resolved: 0 }));
  Object.assign(template.communities, { rdLeads: 0, wppLeads: 0, improved: [], attention: [] });
  template.systems.projects = [];
  template.planning.categories = [];
  return template;
}

function setEditorPeriodMode(newPeriod) {
  isNewPeriod = newPeriod;
  const source = getHistory()[editorPeriod];
  editorData = newPeriod ? newPeriodTemplate(source) : source;
  newPeriodFields.hidden = !newPeriod;
  periodYearInput.disabled = !newPeriod;
  periodMonthInput.disabled = !newPeriod;
  btnResetDefault.hidden = newPeriod || editorPeriod !== FIRST_PERIOD;
  newPeriodButton.textContent = newPeriod ? "Cancelar novo período" : "Novo período";
  document.getElementById("editor-period-title").textContent = newPeriod
    ? "Cadastrar período" : `Editando ${formatPeriod(editorPeriod)}`;
  populateEditorMaster(editorData);

  if (newPeriod) {
    const [year, month] = Object.keys(getHistory()).sort().at(-1).split("-").map(Number);
    periodYearInput.value = Math.min(year + (month === 12 ? 1 : 0), 9999);
    periodMonthInput.value = String(month % 12 + 1).padStart(2, "0");
    suggestedCertificatePeriod = "";
    periodYearInput.focus();
  }
  updateNewPeriodFeedback();
}

function updateNewPeriodFeedback() {
  const key = `${periodYearInput.value}-${periodMonthInput.value}`;
  const valid = isPeriodKey(key);
  const exists = valid && Object.hasOwn(getHistory(), key);
  const invalidNewPeriod = isNewPeriod && (!valid || exists);
  document.getElementById("btn-save-master").disabled = savingPeriod || invalidNewPeriod;
  periodFeedback.toggleAttribute("data-error", invalidNewPeriod);
  periodFeedback.textContent = !valid ? "Informe um ano com quatro dígitos e selecione o mês."
    : exists ? "Já existe um registro para este mês. Abra esse período no histórico para editá-lo."
    : "Preencha as abas com os indicadores deste mês e salve o período.";

  if (isNewPeriod && valid && certificatePeriodInput.value === suggestedCertificatePeriod) {
    const [year, month] = key.split("-");
    const lastDay = new Date(Date.UTC(Number(year), Number(month), 0)).getUTCDate();
    suggestedCertificatePeriod = `01/${month}/${year} a ${lastDay}/${month}/${year}`;
    certificatePeriodInput.value = suggestedCertificatePeriod;
  }
}

function updateSavePeriodLabel() {
  const label = document.getElementById("save-period-text");
  label.textContent = tokenInput.value.trim() ? "Salvar e publicar"
    : previewPeriods ? "Salvar na prévia" : "Salvar período";
}

newPeriodButton.addEventListener("click", () => setEditorPeriodMode(!isNewPeriod));
periodYearInput.addEventListener("input", updateNewPeriodFeedback);
periodMonthInput.addEventListener("change", updateNewPeriodFeedback);
tokenInput.addEventListener("input", updateSavePeriodLabel);

// Preencher formulário completo com dados do período em edição
function populateEditorMaster(data) {
  // Aba Geral
  document.getElementById("input-main-badge").value = data.general.badge;
  document.getElementById("input-main-title").value = data.general.title;
  document.getElementById("input-main-subtitle").value = data.general.subtitle;

  // Aba Certificados
  document.getElementById("input-cert-title").value = data.certificates.title;
  document.getElementById("input-cert-period").value = data.certificates.period;
  document.getElementById("input-cert-desc").value = data.certificates.desc;
  document.getElementById("input-cert-delivered").value = data.certificates.delivered;
  document.getElementById("input-cert-issued").value = data.certificates.issued;
  document.getElementById("input-cert-waiting").value = data.certificates.waiting;
  document.getElementById("input-cert-improved").value = data.certificates.improved.join("\n");
  document.getElementById("input-cert-attention").value = data.certificates.attention.join("\n");

  // Aba Marketing
  document.getElementById("input-mkt-title").value = data.marketing.title;
  document.getElementById("input-mkt-period").value = data.marketing.period;
  document.getElementById("input-mkt-desc").value = data.marketing.desc;
  document.getElementById("input-mkt-leads-email").value = data.marketing.leadsEmail;
  document.getElementById("input-mkt-leads-wpp").value = data.marketing.leadsWpp;
  document.getElementById("input-mkt-leads-paid").value = data.marketing.leadsPaid;
  document.getElementById("input-mkt-improved").value = data.marketing.improved.join("\n");
  document.getElementById("input-mkt-attention").value = data.marketing.attention.join("\n");
  renderMarketingCampaignsEditor(data.marketing.campaigns);

  // Aba Tickets
  document.getElementById("input-tickets-title").value = data.tickets.title;
  document.getElementById("input-tickets-goal").value = data.tickets.goal;
  document.getElementById("input-tickets-desc").value = data.tickets.heroDescription;
  document.getElementById("input-tickets-improved").value = data.tickets.improved.join("\n");
  document.getElementById("input-tickets-attention").value = data.tickets.attention.join("\n");
  renderTicketsMembersEditor(data.tickets.team);
  document.getElementById("tickets-cycles-editor-list").replaceChildren();
  (data.tickets.cycles || []).forEach(addTicketCycleEditor);

  // Aba Comunidades
  document.getElementById("input-com-title").value = data.communities.title;
  document.getElementById("input-com-period").value = data.communities.period;
  document.getElementById("input-com-desc").value = data.communities.desc;
  document.getElementById("input-com-rd").value = data.communities.rdLeads;
  document.getElementById("input-com-wpp").value = data.communities.wppLeads;
  document.getElementById("input-com-improved").value = data.communities.improved.join("\n");
  document.getElementById("input-com-attention").value = data.communities.attention.join("\n");

  // Aba Sistemas
  document.getElementById("input-sys-title").value = data.systems.title;
  document.getElementById("input-sys-period").value = data.systems.period;
  document.getElementById("input-sys-desc").value = data.systems.desc;
  renderSystemsProjectsEditor(data.systems.projects);

  // Aba Planejamento
  document.getElementById("input-plan-title").value = data.planning.title;
  document.getElementById("input-plan-period").value = data.planning.period;
  document.getElementById("input-plan-desc").value = data.planning.desc;
  renderPlanningCategoriesEditor(data.planning.categories);
}

// 1. Editor Dinâmico de Campanhas de Marketing
function renderMarketingCampaignsEditor(campaigns) {
  const container = document.getElementById("mkt-campaigns-editor-list");
  container.innerHTML = "";
  campaigns.forEach((camp) => {
    const card = document.createElement("div");
    card.className = "dynamic-item-card mkt-camp-card";
    card.innerHTML = `
      <div class="dynamic-item-header">
        <strong>Campanha</strong>
        <button type="button" class="btn-remove-item">Remover</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>Nome / Origem da Campanha</label>
          <input type="text" class="form-input camp-name" value="${escapeHtml(camp.name)}" required />
        </div>
        <div class="form-group">
          <label>E-mails Leads</label>
          <input type="text" class="form-input camp-email" value="${escapeHtml(camp.emailLeads)}" required />
        </div>
        <div class="form-group">
          <label>WhatsApp Leads</label>
          <input type="text" class="form-input camp-wpp" value="${escapeHtml(camp.wppLeads)}" required />
        </div>
        <div class="form-group">
          <label>Custo / Observação</label>
          <input type="text" class="form-input camp-obs" value="${escapeHtml(camp.costObs)}" required />
        </div>
      </div>
    `;
    card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
    container.appendChild(card);
  });
}

document.getElementById("btn-add-mkt-camp").addEventListener("click", () => {
  const container = document.getElementById("mkt-campaigns-editor-list");
  const card = document.createElement("div");
  card.className = "dynamic-item-card mkt-camp-card";
  card.innerHTML = `
    <div class="dynamic-item-header">
      <strong>Nova Campanha</strong>
      <button type="button" class="btn-remove-item">Remover</button>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label>Nome / Origem da Campanha</label>
        <input type="text" class="form-input camp-name" value="NOVA CAMPANHA" required />
      </div>
      <div class="form-group">
        <label>E-mails Leads</label>
        <input type="text" class="form-input camp-email" value="0 leads" required />
      </div>
      <div class="form-group">
        <label>WhatsApp Leads</label>
        <input type="text" class="form-input camp-wpp" value="0 leads" required />
      </div>
      <div class="form-group">
        <label>Custo / Observação</label>
        <input type="text" class="form-input camp-obs" value="Orgânico" required />
      </div>
    </div>
  `;
  card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
  container.appendChild(card);
});

// 2. Editor Dinâmico de Membros de TI (Tickets)
function renderTicketsMembersEditor(team) {
  const container = document.getElementById("tickets-members-editor-list");
  container.innerHTML = "";
  team.forEach((person) => {
    const card = document.createElement("div");
    card.className = "dynamic-item-card ticket-member-card";
    card.innerHTML = `
      <div class="dynamic-item-header">
        <strong>${escapeHtml(person.name)} (${escapeHtml(person.role)})</strong>
        <button type="button" class="btn-remove-item">Remover</button>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label>Cargo</label>
          <input type="text" class="form-input member-role" value="${escapeHtml(person.role)}" required />
        </div>
        <div class="form-group">
          <label>Nome</label>
          <input type="text" class="form-input member-name" value="${escapeHtml(person.name)}" required />
        </div>
        <div class="form-group">
          <label>Chamados Abertos</label>
          <input type="number" min="0" class="form-input member-opened" value="${person.opened}" required />
        </div>
        <div class="form-group">
          <label>Chamados Resolvidos</label>
          <input type="number" min="0" class="form-input member-resolved" value="${person.resolved}" required />
        </div>
      </div>
    `;
    card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
    container.appendChild(card);
  });
}

document.getElementById("btn-add-ticket-member").addEventListener("click", () => {
  const container = document.getElementById("tickets-members-editor-list");
  const card = document.createElement("div");
  card.className = "dynamic-item-card ticket-member-card";
  card.innerHTML = `
    <div class="dynamic-item-header">
      <strong>Novo Membro</strong>
      <button type="button" class="btn-remove-item">Remover</button>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label>Cargo</label>
        <input type="text" class="form-input member-role" value="Analista" required />
      </div>
      <div class="form-group">
        <label>Nome</label>
        <input type="text" class="form-input member-name" value="Novo Nome" required />
      </div>
      <div class="form-group">
        <label>Chamados Abertos</label>
        <input type="number" min="0" class="form-input member-opened" value="0" required />
      </div>
      <div class="form-group">
        <label>Chamados Resolvidos</label>
        <input type="number" min="0" class="form-input member-resolved" value="0" required />
      </div>
    </div>
  `;
  card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
  container.appendChild(card);
});

function addTicketCycleEditor(cycle) {
  const card = document.createElement("div");
  card.className = "dynamic-item-card ticket-cycle-card";
  card.innerHTML = `
    <div class="dynamic-item-header">
      <strong>Registro por colaborador</strong>
      <button type="button" class="btn-remove-item">Remover</button>
    </div>
    <div class="form-group">
      <label>Colaborador
        <input type="text" class="form-input cycle-name" value="${escapeHtml(cycle.name)}" required />
      </label>
    </div>
    <div class="form-grid-2">
      ${[1, 2, 3, 4].map((number) => `
        <div class="form-group">
          <label>Ciclo ${number}
            <input type="text" inputmode="numeric" class="form-input cycle-value" value="${escapeHtml(String(cycle[`c${number}`] ?? ""))}" />
          </label>
        </div>
      `).join("")}
    </div>
  `;
  card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
  document.getElementById("tickets-cycles-editor-list").appendChild(card);
}

document.getElementById("btn-add-ticket-cycle").addEventListener("click", () => addTicketCycleEditor({}));

// 3. Editor Dinâmico de Sistemas e IA
function renderSystemsProjectsEditor(projects) {
  const container = document.getElementById("sys-projects-editor-list");
  container.innerHTML = "";
  projects.forEach((proj) => {
    const card = document.createElement("div");
    card.className = "dynamic-item-card sys-project-card";
    card.innerHTML = `
      <div class="dynamic-item-header">
        <strong>${escapeHtml(proj.name)}</strong>
        <button type="button" class="btn-remove-item">Remover</button>
      </div>
      <div class="form-grid-3">
        <div class="form-group">
          <label>Nome do Projeto / Módulo</label>
          <input type="text" class="form-input proj-name" value="${escapeHtml(proj.name)}" required />
        </div>
        <div class="form-group">
          <label>Status (done / progress / pause)</label>
          <select class="form-input proj-status">
            <option value="done" ${proj.status === "done" ? "selected" : ""}>Concluído / Alinhado (Verde)</option>
            <option value="progress" ${proj.status === "progress" ? "selected" : ""}>Em Andamento (Amarelo)</option>
            <option value="pause" ${proj.status === "pause" ? "selected" : ""}>Pausado (Vermelho)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Texto da Tag de Status</label>
          <input type="text" class="form-input proj-statustext" value="${escapeHtml(proj.statusText)}" required />
        </div>
      </div>
      <div class="form-group">
        <label>Planejado</label>
        <textarea class="form-textarea proj-planned" rows="2" required>${escapeHtml(proj.planned)}</textarea>
      </div>
      <div class="form-group">
        <label>Realizado / Status Atual</label>
        <textarea class="form-textarea proj-done" rows="2" required>${escapeHtml(proj.done)}</textarea>
      </div>
    `;
    card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
    container.appendChild(card);
  });
}

document.getElementById("btn-add-sys-project").addEventListener("click", () => {
  const container = document.getElementById("sys-projects-editor-list");
  const card = document.createElement("div");
  card.className = "dynamic-item-card sys-project-card";
  card.innerHTML = `
    <div class="dynamic-item-header">
      <strong>Novo Projeto</strong>
      <button type="button" class="btn-remove-item">Remover</button>
    </div>
    <div class="form-grid-3">
      <div class="form-group">
        <label>Nome do Projeto / Módulo</label>
        <input type="text" class="form-input proj-name" value="Novo Projeto" required />
      </div>
      <div class="form-group">
        <label>Status</label>
        <select class="form-input proj-status">
          <option value="done">Concluído / Alinhado (Verde)</option>
          <option value="progress" selected>Em Andamento (Amarelo)</option>
          <option value="pause">Pausado (Vermelho)</option>
        </select>
      </div>
      <div class="form-group">
        <label>Texto da Tag de Status</label>
        <input type="text" class="form-input proj-statustext" value="Em Andamento" required />
      </div>
    </div>
    <div class="form-group">
      <label>Planejado</label>
      <textarea class="form-textarea proj-planned" rows="2" required>Objetivos planejados...</textarea>
    </div>
    <div class="form-group">
      <label>Realizado / Status Atual</label>
      <textarea class="form-textarea proj-done" rows="2" required>Ações realizadas e status...</textarea>
    </div>
  `;
  card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
  container.appendChild(card);
});

// 4. Editor Dinâmico de Planejamento / Roadmap
function renderPlanningCategoriesEditor(categories) {
  const container = document.getElementById("plan-categories-editor-list");
  container.innerHTML = "";
  categories.forEach((cat) => {
    const card = document.createElement("div");
    card.className = "dynamic-item-card plan-cat-card";
    card.innerHTML = `
      <div class="dynamic-item-header">
        <strong>${escapeHtml(cat.title)}</strong>
        <button type="button" class="btn-remove-item">Remover</button>
      </div>
      <div class="form-group">
        <label>Título da Categoria</label>
        <input type="text" class="form-input plan-cat-title" value="${escapeHtml(cat.title)}" required />
      </div>
      <div class="form-group">
        <label>Itens e Ações (1 por linha)</label>
        <textarea class="form-textarea plan-cat-items" rows="4" required>${escapeHtml(cat.items.join("\n"))}</textarea>
      </div>
    `;
    card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
    container.appendChild(card);
  });
}

document.getElementById("btn-add-plan-category").addEventListener("click", () => {
  const container = document.getElementById("plan-categories-editor-list");
  const card = document.createElement("div");
  card.className = "dynamic-item-card plan-cat-card";
  card.innerHTML = `
    <div class="dynamic-item-header">
      <strong>Nova Categoria</strong>
      <button type="button" class="btn-remove-item">Remover</button>
    </div>
    <div class="form-group">
      <label>Título da Categoria</label>
      <input type="text" class="form-input plan-cat-title" value="Nova Categoria de Metas" required />
    </div>
    <div class="form-group">
      <label>Itens e Ações (1 por linha)</label>
      <textarea class="form-textarea plan-cat-items" rows="3" required>Meta 1&#10;Meta 2</textarea>
    </div>
  `;
  card.querySelector(".btn-remove-item").addEventListener("click", () => card.remove());
  container.appendChild(card);
});

// ==========================================
// SUBMISSÃO & AUTENTICAÇÃO
// ==========================================
authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = adminPasswordInput.value;
  const currentPassword = getStoredPassword();

  if (entered === currentPassword) {
    isAuthenticated = true;
    sessionStorage.setItem(STORAGE_KEY_AUTH, "true");
    authError.style.display = "none";
    showEditorView();
    updateModeUI();
    showToast("Acesso administrativo liberado!");
  } else {
    authError.textContent = "Senha incorreta. Tente novamente.";
    authError.style.display = "block";
    adminPasswordInput.select();
  }
});

// Salvar todas as seções
masterEditorForm.addEventListener("invalid", (event) => {
  if (masterEditorForm.querySelector(":invalid") !== event.target) return;
  const tab = event.target.closest(".tab-content");
  if (tab) document.querySelector(`.tab-btn[data-tab="${tab.id}"]`).click();
}, true);

masterEditorForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isAuthenticated || savingPeriod) return;

  const period = isNewPeriod ? `${periodYearInput.value}-${periodMonthInput.value}` : editorPeriod;
  if (!isPeriodKey(period)) return;
  if (isNewPeriod && (Object.hasOwn(getHistory(), period)
    || Object.hasOwn(readStoredPeriods(STORAGE_KEY_LOCAL_PERIODS) || {}, period))) {
    periodFeedback.setAttribute("data-error", "");
    periodFeedback.textContent = "Já existe um registro para este mês. Abra esse período no histórico para editá-lo.";
    return;
  }

  // Coleta Campanhas
  const campaigns = [];
  document.querySelectorAll(".mkt-camp-card").forEach((c) => {
    campaigns.push({
      name: c.querySelector(".camp-name").value.trim(),
      emailLeads: c.querySelector(".camp-email").value.trim(),
      wppLeads: c.querySelector(".camp-wpp").value.trim(),
      costObs: c.querySelector(".camp-obs").value.trim(),
    });
  });

  // Coleta Membros Tickets
  const ticketMembers = [];
  document.querySelectorAll(".ticket-member-card").forEach((m) => {
    ticketMembers.push({
      role: m.querySelector(".member-role").value.trim(),
      name: m.querySelector(".member-name").value.trim(),
      opened: parseInt(m.querySelector(".member-opened").value, 10) || 0,
      resolved: parseInt(m.querySelector(".member-resolved").value, 10) || 0,
    });
  });

  const ticketCycles = Array.from(document.querySelectorAll(".ticket-cycle-card"), (card) => {
    const [c1, c2, c3, c4] = Array.from(card.querySelectorAll(".cycle-value"), (input) => input.value.trim());
    return { name: card.querySelector(".cycle-name").value.trim(), c1, c2, c3, c4 };
  });

  // Coleta Projetos
  const projects = [];
  document.querySelectorAll(".sys-project-card").forEach((p) => {
    projects.push({
      name: p.querySelector(".proj-name").value.trim(),
      status: p.querySelector(".proj-status").value,
      statusText: p.querySelector(".proj-statustext").value.trim(),
      planned: p.querySelector(".proj-planned").value.trim(),
      done: p.querySelector(".proj-done").value.trim(),
    });
  });

  // Coleta Categorias de Planejamento
  const planCategories = [];
  document.querySelectorAll(".plan-cat-card").forEach((c) => {
    const rawItems = c.querySelector(".plan-cat-items").value;
    const items = rawItems
      .replace(/\r\n/g, "\n")
      .split("\n");
    planCategories.push({
      title: c.querySelector(".plan-cat-title").value.trim(),
      items: items,
    });
  });

  const parseLines = (text) =>
    text
      .replace(/\r\n/g, "\n")
      .split("\n");

  // Montagem do objeto atualizado
  const updatedData = {
    general: {
      badge: document.getElementById("input-main-badge").value.trim(),
      title: document.getElementById("input-main-title").value.trim(),
      subtitle: document.getElementById("input-main-subtitle").value.trim(),
    },
    certificates: {
      tag: "Portal de Operações",
      title: document.getElementById("input-cert-title").value.trim(),
      period: document.getElementById("input-cert-period").value.trim(),
      desc: document.getElementById("input-cert-desc").value.trim(),
      delivered: parseInt(document.getElementById("input-cert-delivered").value, 10) || 0,
      issued: parseInt(document.getElementById("input-cert-issued").value, 10) || 0,
      waiting: parseInt(document.getElementById("input-cert-waiting").value, 10) || 0,
      improved: parseLines(document.getElementById("input-cert-improved").value),
      attention: parseLines(document.getElementById("input-cert-attention").value),
    },
    marketing: {
      tag: "Aquisição & Tráfego",
      title: document.getElementById("input-mkt-title").value.trim(),
      period: document.getElementById("input-mkt-period").value.trim(),
      desc: document.getElementById("input-mkt-desc").value.trim(),
      leadsEmail: parseInt(document.getElementById("input-mkt-leads-email").value, 10) || 0,
      leadsWpp: parseInt(document.getElementById("input-mkt-leads-wpp").value, 10) || 0,
      leadsPaid: parseInt(document.getElementById("input-mkt-leads-paid").value, 10) || 0,
      campaigns: campaigns,
      improved: parseLines(document.getElementById("input-mkt-improved").value),
      attention: parseLines(document.getElementById("input-mkt-attention").value),
    },
    tickets: {
      ...editorData.tickets,
      title: document.getElementById("input-tickets-title").value.trim(),
      goal: parseFloat(document.getElementById("input-tickets-goal").value) || 80,
      heroDescription: document.getElementById("input-tickets-desc").value.trim(),
      team: ticketMembers,
      cycles: ticketCycles,
      improved: parseLines(document.getElementById("input-tickets-improved").value),
      attention: parseLines(document.getElementById("input-tickets-attention").value),
    },
    communities: {
      tag: "Engajamento & Canais",
      title: document.getElementById("input-com-title").value.trim(),
      period: document.getElementById("input-com-period").value.trim(),
      desc: document.getElementById("input-com-desc").value.trim(),
      rdLeads: parseInt(document.getElementById("input-com-rd").value, 10) || 0,
      wppLeads: parseInt(document.getElementById("input-com-wpp").value, 10) || 0,
      improved: parseLines(document.getElementById("input-com-improved").value),
      attention: parseLines(document.getElementById("input-com-attention").value),
    },
    systems: {
      tag: "Engenharia & Soluções",
      title: document.getElementById("input-sys-title").value.trim(),
      period: document.getElementById("input-sys-period").value.trim(),
      desc: document.getElementById("input-sys-desc").value.trim(),
      projects: projects,
    },
    planning: {
      tag: "Roadmap Estratégico",
      title: document.getElementById("input-plan-title").value.trim(),
      period: document.getElementById("input-plan-period").value.trim(),
      desc: document.getElementById("input-plan-desc").value.trim(),
      categories: planCategories,
    },
  };

  savingPeriod = true;
  updateNewPeriodFeedback();
  let savedToPreview;
  try {
    savedToPreview = await savePeriods({ [period]: updatedData }, period, editorPreviewPeriods);
  } catch (error) {
    alert(`Não foi possível salvar o período neste navegador: ${error.message}`);
    return;
  } finally {
    savingPeriod = false;
    updateNewPeriodFeedback();
  }

  const newPassword = document.getElementById("input-new-password").value;
  if (newPassword && newPassword.trim()) {
    setStoredPassword(newPassword);
  }

  // Configurações do GitHub Sync
  const ghToken = tokenInput.value.trim();
  const ghRepo = document.getElementById("input-gh-repo").value.trim() || "DEVFEX00/indicadores-ti";
  const ghBranch = document.getElementById("input-gh-branch").value.trim() || "main";

  if (ghToken) {
    localStorage.setItem(STORAGE_KEY_GH_TOKEN, ghToken);
    localStorage.setItem(STORAGE_KEY_GH_REPO, ghRepo);
    localStorage.setItem(STORAGE_KEY_GH_BRANCH, ghBranch);
  } else {
    localStorage.removeItem(STORAGE_KEY_GH_TOKEN);
  }

  if (ghToken) {
    showToast(`Publicando ${formatPeriod(period)} no GitHub…`);
    syncToGitHub(period, updatedData, ghRepo, ghBranch, ghToken)
      .then(() => {
        showToast(`${formatPeriod(period)} publicado no GitHub. A Vercel atualizará o painel após o deploy.`);
      })
      .catch((err) => {
        alert("Aviso: Dados salvos localmente, mas erro ao publicar no GitHub: " + err.message);
      });
  } else if (savedToPreview) {
    showToast(`${formatPeriod(period)} salvo ${previewPeriods ? "na prévia local" : "neste navegador"}.`);
  }

  closeModal();
});

// Sincronização direta com a API do GitHub via commit do data.json
async function syncToGitHub(period, snapshot, repo, branch, token) {
  const repositoryUrl = `https://api.github.com/repos/${repo}`;
  const apiUrl = `${repositoryUrl}/contents/data.json`;
  const headers = { Authorization: `token ${token}`, Accept: "application/vnd.github+json" };
  const baseSnapshot = publishedPeriods[period];
  const response = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
  if (!response.ok) throw new Error(`Falha ao carregar o histórico no GitHub (HTTP ${response.status}).`);

  const file = await response.json();
  let content = file.content;
  if (!content && file.sha) {
    const blob = await fetch(`${repositoryUrl}/git/blobs/${file.sha}`, { headers });
    if (blob.ok) content = (await blob.json()).content;
  }
  if (!content || !file.sha) throw new Error("O GitHub não retornou o arquivo de histórico completo.");

  const bytes = Uint8Array.from(atob(content), (character) => character.charCodeAt(0));
  const remotePeriods = normalizePeriods(JSON.parse(new TextDecoder().decode(bytes)));
  if (!remotePeriods) throw new Error("O arquivo do GitHub está em um formato de histórico desconhecido.");

  const remoteSnapshot = JSON.stringify(remotePeriods[period]);
  const newSnapshot = JSON.stringify(snapshot);
  if (remoteSnapshot === newSnapshot) return;
  if (remoteSnapshot !== JSON.stringify(baseSnapshot)) {
    throw new Error(`O período ${formatPeriod(period)} foi alterado no GitHub. A edição foi mantida neste navegador.`);
  }

  const periods = { ...remotePeriods, [period]: snapshot };
  const jsonContent = JSON.stringify({ periods }, null, 2) + "\n";
  const base64Content = btoa(unescape(encodeURIComponent(jsonContent)));
  const commitPayload = {
    message: `docs(indicadores): atualiza período ${period}`,
    content: base64Content,
    branch,
    sha: file.sha,
  };

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify(commitPayload),
  });

  if (!putRes.ok) {
    const errorBody = await putRes.json();
    throw new Error(errorBody.message || `HTTP ${putRes.status}`);
  }
  publishedPeriods = periods;
  selectPeriod(selectedPeriod);
}

// Restaurar Padrões
btnResetDefault.addEventListener("click", async () => {
  const scope = previewPeriods ? "na prévia local" : "neste navegador";
  if (editorPeriod === FIRST_PERIOD && !isNewPeriod && confirm(`Deseja restaurar os dados padrão de outubro de 2026 ${scope}?`)) {
    const saved = await savePeriods({ [FIRST_PERIOD]: DEFAULT_DATA }, FIRST_PERIOD, editorPreviewPeriods);
    editorPreviewPeriods = previewPeriods;
    setEditorPeriodMode(false);
    if (saved) showToast("Dados padrão de outubro de 2026 restaurados.");
  }
});

// Exportar o mês exibido em HTML ou o histórico completo em JSON
const exportMenu = document.getElementById("export-menu");

function closeExportMenu() {
  exportMenu.open = false;
  exportMenu.querySelector("summary").focus();
}

function downloadFile(content, filename, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.href = url;
  downloadAnchor.download = filename;
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function createPeriodHtml(period) {
  const stylesheet = document.getElementById("panel-styles").sheet;
  const css = Array.from(stylesheet.cssRules, (rule) => rule.cssText).join("\n");
  const page = document.implementation.createHTMLDocument(`${appData.general.title} — ${formatPeriod(period)}`);
  page.documentElement.lang = document.documentElement.lang;

  const policy = page.createElement("meta");
  policy.httpEquiv = "Content-Security-Policy";
  policy.content = "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'";
  page.head.prepend(
    document.querySelector("meta[charset]").cloneNode(true),
    policy,
    document.querySelector('meta[name="viewport"]').cloneNode(true)
  );
  const style = page.createElement("style");
  style.textContent = css;
  page.head.appendChild(style);

  const header = document.querySelector(".top-nav").cloneNode(true);
  header.querySelector(".nav-actions").remove();
  const badge = header.querySelector("#mode-badge");
  badge.textContent = "Visualização";
  badge.classList.remove("badge-active");

  const dashboard = document.querySelector(".page-container").cloneNode(true);
  dashboard.querySelector(".history-filters").setAttribute("aria-label", "Período exportado");
  for (const select of [historyYear, historyMonth]) {
    const copy = dashboard.querySelector(`#${select.id}`);
    copy.replaceChildren(select.selectedOptions[0].cloneNode(true));
    copy.disabled = true;
  }

  page.body.append(header, dashboard);
  return `<!doctype html>\n${page.documentElement.outerHTML}\n`;
}

document.getElementById("btn-export-html").addEventListener("click", () => {
  closeExportMenu();
  try {
    downloadFile(createPeriodHtml(selectedPeriod), `indicadores-ti-${selectedPeriod}.html`, "text/html;charset=utf-8");
    showToast(`HTML de ${formatPeriod(selectedPeriod)} exportado.`);
  } catch (error) {
    console.error("Falha ao exportar o HTML do mês:", error);
    showToast("Não foi possível gerar o HTML. Recarregue o painel e tente novamente.");
  }
});

document.getElementById("btn-export").addEventListener("click", () => {
  closeExportMenu();
  downloadFile(
    JSON.stringify({ periods: getHistory() }, null, 2),
    `historico-indicadores-ti-${new Date().toISOString().slice(0, 10)}.json`,
    "application/json"
  );
  showToast("Backup do histórico exportado.");
});

document.addEventListener("click", (event) => {
  if (!exportMenu.contains(event.target)) exportMenu.open = false;
});

// Importar JSON
const fileImport = document.getElementById("file-import");
document.getElementById("btn-import-trigger").addEventListener("click", () => {
  fileImport.click();
});

fileImport.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (event) => {
    try {
      const imported = normalizePeriods(JSON.parse(event.target.result));
      const latest = imported && Object.keys(imported).sort().at(-1);
      if (!latest) throw new Error("O arquivo JSON não contém períodos válidos do painel.");
      const saved = await savePeriods(imported, latest);
      if (saved) showToast(`Backup importado ${previewPeriods ? "para a prévia local" : "neste navegador"}.`);
    } catch (err) {
      alert("Erro ao ler o arquivo JSON: " + err.message);
    }
    fileImport.value = "";
  };
  reader.readAsText(file);
});

// Eventos Modal
btnEditToggle.addEventListener("click", openModal);
btnModalClose.addEventListener("click", closeModal);
btnCancelEdit.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (modal.classList.contains("open")) closeModal();
  else if (exportMenu.open) closeExportMenu();
});

// Inicialização Geral
initAppData();
