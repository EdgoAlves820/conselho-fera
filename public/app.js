const HISTORY_KEY = "conselhoFera.history.v1";
const SETTINGS_KEY = "conselhoFera.settings.v1";

const I18N = {
  pt: {
    brandSub: "várias IAs, um veredito",
    history: "Histórico",
    eyebrow: "ORQUESTRADOR LOCAL • GRATUITO PRIMEIRO",
    heroTitle: "Coloque as IAs para pensar juntas.",
    heroCopy:
      "Uma tarefa entra. Conselheiros respondem, um crítico procura falhas e o juiz entrega a decisão final — com fallback quando um limite gratuito acaba.",
    badgeKeys: "Chaves fora do navegador",
    badgeArena: "Arena prevista",
    badgeDemo: "Demo sem chave",
    providersKicker: "PROVEDORES",
    providersTitle: "Quem entra no Conselho?",
    providerNote:
      "Configure as chaves no arquivo .env do computador. A tela nunca recebe nem guarda suas chaves.",
    taskKicker: "TAREFA",
    composerTitle: "O que o Conselho deve decidir?",
    skill: "Skill especialista",
    modeCouncil: "Conselho",
    modeCouncilCopy: "Várias respostas + juiz",
    modeBattle: "Batalha",
    modeBattleCopy: "A contra B, você vota",
    modeCode: "Código",
    modeCodeCopy: "Arquiteto, programador e revisor",
    modeQuick: "Rápido",
    modeQuickCopy: "Uma IA, com fallback",
    promptLabel: "Sua tarefa",
    promptPlaceholder:
      "Ex.: Quero lançar um site para uma barbearia em Aracaju. Qual conceito, estrutura e plano de divulgação você recomenda?",
    critique: "Rodada de crítica",
    critiqueCopy: "usa mais cota",
    run: "Convocar o Conselho",
    resultKicker: "RESULTADO",
    resultsTitle: "O Conselho respondeu",
    copyVerdict: "Copiar veredito",
    copyResult: "Copiar resultado",
    download: "Salvar .md",
    howKicker: "COMO FUNCIONA",
    howTitle: "Difícil por dentro. Simples por fora.",
    step1Title: "Roteia",
    step1Copy: "Escolhe provedores configurados e papéis conforme o modo e a skill.",
    step2Title: "Compara",
    step2Copy: "Respostas independentes evitam depender da primeira opinião de uma única IA.",
    step3Title: "Recupera",
    step3Copy: "Se uma cota gratuita acabar, o erro fica visível e outro provedor pode assumir.",
    step4Title: "Decide",
    step4Copy: "O juiz resolve divergências e entrega consenso, riscos e próximo passo.",
    localKicker: "SOMENTE NESTE NAVEGADOR",
    historyTitle: "Histórico do Conselho",
    export: "Exportar",
    import: "Importar",
    clear: "Limpar",
    footer:
      "Conselho Fera v1.0.0, de DevFeraBoy • limites gratuitos podem mudar • confira sempre respostas importantes",
    ready: "configurado",
    planned: "previsto",
    waitingKey: "aguardando chave",
    free: "grátis/limite",
    optional: "opcional",
    selected: "selecionado",
    clickSelect: "toque para selecionar",
    addKeyInEnv: "adicione a chave no arquivo .env",
    noRealProviders: "Nenhuma IA real configurada ainda — a Demo local está pronta.",
    realProviders: (count) => `${count} provedor(es) real(is) configurado(s).`,
    selectedProviders: (count) => `${count} selecionado(s) manualmente.`,
    loadingStatus: "Consultando provedores locais…",
    statusError: "Não consegui falar com o servidor local. Ele está rodando?",
    writeTask: "Escreva uma tarefa antes de convocar o Conselho.",
    running: "O Conselho está pensando… respostas reais podem levar alguns segundos.",
    doneDemo: "Demonstração concluída. Configure uma chave gratuita para respostas reais.",
    done: "Conselho concluído.",
    runError: "O Conselho não conseguiu responder.",
    verdict: "Veredito do juiz",
    candidate: "Candidata",
    vote: "Votar nesta",
    winner: "Sua vencedora",
    revealed: "identidade revelada após o voto",
    critiques: "Rodada de crítica",
    providerErrors: "Provedores que falharam ou bateram no limite",
    calls: "chamadas",
    mode: "modo",
    skillUsed: "skill",
    demoResult: "resultado de demonstração",
    copied: "Veredito copiado.",
    copyError: "Não consegui copiar automaticamente.",
    historyEmpty: "Nenhuma sessão salva ainda.",
    historySaved: "Sessão salva neste navegador.",
    historySaveError:
      "A resposta chegou, mas o navegador não conseguiu salvar o histórico. Exporte ou copie o resultado.",
    historyCorrupt:
      "O histórico salvo estava ilegível e foi preservado sem sobrescrever. Exporte uma cópia bruta pelo suporte antes de limpar.",
    clearConfirm: "Apagar todo o histórico salvo neste navegador?",
    cleared: "Histórico apagado.",
    imported: "Histórico importado.",
    importError: "Arquivo inválido. Nada foi alterado.",
    exportEmpty: "Não há histórico para exportar.",
    exportSaving: "Salvando na pasta do Conselho Fera…",
    exportSaved: (path) => `Salvo em: ${path}`,
    exportFallback:
      "Não consegui salvar na pasta do Conselho Fera; baixei pelo navegador (pasta Downloads).",
    roles: {
      resposta: "resposta",
      conselheiro: "conselheiro",
      critico: "crítico",
      construtor: "construtor",
      arquiteto: "arquiteto",
      programador: "programador",
      revisor: "revisor",
      estrategista: "estrategista",
      juiz: "juiz",
    },
    modes: { council: "Conselho", battle: "Batalha", code: "Código", quick: "Rápido" },
    providerNotes: {
      demo: "Simulação local para testar o fluxo; não é uma IA externa.",
      gemini: "Plano gratuito com limites por projeto/modelo.",
      groq: "Plano gratuito com limites por modelo.",
      openrouter: "Use modelos gratuitos; cotas diárias se aplicam.",
      cloudflare: "Workers AI: 10.000 Neurons grátis por dia; precisa token e ID da conta.",
      sambanova: "Modelos em prévia; contas novas podem exigir pagamento e créditos.",
      nvidia: "Chave grátis para teste e avaliação; não é para produção.",
      ollama: "Roda no seu PC; depende do hardware e do modelo baixado.",
      arena: "Adaptador previsto: confirme acesso, URL, modelo, créditos e limites na sua conta.",
      custom: "Provedor opcional compatível com OpenAI, com sua própria chave.",
    },
    errorCodes: {
      auth: "chave recusada ou sem permissão",
      rate_limit: "limite gratuito atingido",
      credits: "créditos insuficientes ou modelo fora do plano gratuito",
      timeout: "tempo esgotado",
      network: "provedor inacessível",
      empty: "resposta vazia",
      not_configured: "não configurado",
      provider_error: "erro do provedor",
      unexpected: "falha inesperada",
    },
  },
  en: {
    brandSub: "many AIs, one verdict",
    history: "History",
    eyebrow: "LOCAL ORCHESTRATOR • FREE FIRST",
    heroTitle: "Make AIs think together.",
    heroCopy:
      "One task goes in. Advisors answer, a critic looks for flaws and the judge delivers the final decision — with fallback when a free limit runs out.",
    badgeKeys: "Keys stay out of the browser",
    badgeArena: "Arena planned",
    badgeDemo: "Demo without a key",
    providersKicker: "PROVIDERS",
    providersTitle: "Who joins the Council?",
    providerNote:
      "Configure keys in the computer's .env file. This screen never receives or stores your keys.",
    taskKicker: "TASK",
    composerTitle: "What should the Council decide?",
    skill: "Specialist skill",
    modeCouncil: "Council",
    modeCouncilCopy: "Multiple answers + judge",
    modeBattle: "Battle",
    modeBattleCopy: "A versus B, you vote",
    modeCode: "Code",
    modeCodeCopy: "Architect, programmer and reviewer",
    modeQuick: "Quick",
    modeQuickCopy: "One AI, with fallback",
    promptLabel: "Your task",
    promptPlaceholder:
      "Example: I want to launch a website for a barbershop. Which concept, structure and promotion plan do you recommend?",
    critique: "Critique round",
    critiqueCopy: "uses more quota",
    run: "Call the Council",
    resultKicker: "RESULT",
    resultsTitle: "The Council answered",
    copyVerdict: "Copy verdict",
    copyResult: "Copy result",
    download: "Save .md",
    howKicker: "HOW IT WORKS",
    howTitle: "Hard inside. Simple outside.",
    step1Title: "Route",
    step1Copy: "Chooses configured providers and roles based on mode and skill.",
    step2Title: "Compare",
    step2Copy: "Independent answers avoid depending on one AI's first opinion.",
    step3Title: "Recover",
    step3Copy: "If a free quota ends, the error stays visible and another provider can take over.",
    step4Title: "Decide",
    step4Copy: "The judge resolves disagreements and delivers consensus, risks and next step.",
    localKicker: "THIS BROWSER ONLY",
    historyTitle: "Council history",
    export: "Export",
    import: "Import",
    clear: "Clear",
    footer:
      "Conselho Fera v1.0.0 by DevFeraBoy • free limits can change • always verify important answers",
    ready: "configured",
    planned: "planned",
    waitingKey: "waiting for key",
    free: "free/limited",
    optional: "optional",
    selected: "selected",
    clickSelect: "tap to select",
    addKeyInEnv: "add the key in the .env file",
    noRealProviders: "No real AI configured yet — the local Demo is ready.",
    realProviders: (count) => `${count} real provider(s) configured.`,
    selectedProviders: (count) => `${count} manually selected.`,
    loadingStatus: "Checking local providers…",
    statusError: "Could not reach the local server. Is it running?",
    writeTask: "Write a task before calling the Council.",
    running: "The Council is thinking… real answers may take a few seconds.",
    doneDemo: "Demo complete. Configure a free key for real answers.",
    done: "Council complete.",
    runError: "The Council could not answer.",
    verdict: "Judge's verdict",
    candidate: "Candidate",
    vote: "Vote for this one",
    winner: "Your winner",
    revealed: "identity revealed after voting",
    critiques: "Critique round",
    providerErrors: "Providers that failed or hit a limit",
    calls: "calls",
    mode: "mode",
    skillUsed: "skill",
    demoResult: "demo result",
    copied: "Verdict copied.",
    copyError: "Could not copy automatically.",
    historyEmpty: "No saved sessions yet.",
    historySaved: "Session saved in this browser.",
    historySaveError:
      "The answer arrived, but the browser could not save history. Export or copy the result.",
    historyCorrupt:
      "Saved history was unreadable and was preserved without overwriting. Export a raw copy through support before clearing it.",
    clearConfirm: "Delete all history saved in this browser?",
    cleared: "History deleted.",
    imported: "History imported.",
    importError: "Invalid file. Nothing was changed.",
    exportEmpty: "There is no history to export.",
    exportSaving: "Saving to the Conselho Fera folder…",
    exportSaved: (path) => `Saved to: ${path}`,
    exportFallback:
      "Could not save to the Conselho Fera folder; downloaded through the browser (Downloads folder).",
    roles: {
      resposta: "answer",
      conselheiro: "advisor",
      critico: "critic",
      construtor: "builder",
      arquiteto: "architect",
      programador: "programmer",
      revisor: "reviewer",
      estrategista: "strategist",
      juiz: "judge",
    },
    modes: { council: "Council", battle: "Battle", code: "Code", quick: "Quick" },
    providerNotes: {
      demo: "Local simulation to test the flow; it is not an external AI.",
      gemini: "Free tier with project/model limits.",
      groq: "Free tier with model limits.",
      openrouter: "Use free models; daily quotas apply.",
      cloudflare: "Workers AI: 10,000 free Neurons a day; needs token and account ID.",
      sambanova: "Preview models; new accounts may require payment and credits.",
      nvidia: "Free key for testing and evaluation; not for production.",
      ollama: "Runs on your PC; depends on hardware and downloaded model.",
      arena: "Planned adapter: confirm access, URL, model, credits and limits in your account.",
      custom: "Optional OpenAI-compatible provider with your own key.",
    },
    errorCodes: {
      auth: "key rejected or no permission",
      rate_limit: "free limit reached",
      credits: "insufficient credits or model outside the free tier",
      timeout: "timed out",
      network: "provider unreachable",
      empty: "empty answer",
      not_configured: "not configured",
      provider_error: "provider error",
      unexpected: "unexpected failure",
    },
  },
};

const elements = {
  providerGrid: document.querySelector("#providerGrid"),
  providerSummary: document.querySelector("#providerSummary"),
  skillSelect: document.querySelector("#skillSelect"),
  prompt: document.querySelector("#promptInput"),
  critique: document.querySelector("#critiqueInput"),
  run: document.querySelector("#runButton"),
  status: document.querySelector("#statusMessage"),
  charCount: document.querySelector("#charCount"),
  results: document.querySelector("#resultsSection"),
  resultMeta: document.querySelector("#resultMeta"),
  verdictSlot: document.querySelector("#verdictSlot"),
  answersGrid: document.querySelector("#answersGrid"),
  critiquesSlot: document.querySelector("#critiquesSlot"),
  errorsSlot: document.querySelector("#errorsSlot"),
  historyDrawer: document.querySelector("#historyDrawer"),
  drawerBackdrop: document.querySelector("#drawerBackdrop"),
  historyList: document.querySelector("#historyList"),
  historyWarning: document.querySelector("#historyWarning"),
  languageButton: document.querySelector("#languageButton"),
  themeButton: document.querySelector("#themeButton"),
};

const state = {
  lang: "pt",
  theme: "dark",
  mode: "council",
  providers: [],
  skills: [],
  selectedProviders: new Set(),
  currentResult: null,
  history: [],
  historyCorrupt: false,
  notice: null,
};

function t(key) {
  return I18N[state.lang][key] || I18N.pt[key] || key;
}

function formatProviderError(error) {
  const label = I18N[state.lang].errorCodes[error.code] || error.message;
  const detail = error.status ? `HTTP ${error.status}` : error.detail || "";
  return detail ? `${label} (${detail})` : label;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function inlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
}

function renderMarkdown(text) {
  const lines = String(text || "").split(/\r?\n/);
  const html = [];
  let list = null;
  let code = null;

  const closeList = () => {
    if (list) html.push(`</${list}>`);
    list = null;
  };

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      closeList();
      if (code === null) code = [];
      else {
        html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        code = null;
      }
      continue;
    }
    if (code !== null) {
      code.push(line);
      continue;
    }
    const bullet = line.match(/^\s*[-*]\s+(.+)$/);
    const numbered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (bullet || numbered) {
      const type = bullet ? "ul" : "ol";
      if (list !== type) {
        closeList();
        list = type;
        html.push(`<${type}>`);
      }
      html.push(`<li>${inlineMarkdown((bullet || numbered)[1])}</li>`);
      continue;
    }
    closeList();
    if (!line.trim()) continue;
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const level = Math.min(4, heading[1].length + 2);
      html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
    } else {
      html.push(`<p>${inlineMarkdown(line)}</p>`);
    }
  }
  closeList();
  if (code !== null) html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
  return `<div class="markdown">${html.join("")}</div>`;
}

function loadSettings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
    if (parsed.lang === "en" || parsed.lang === "pt") state.lang = parsed.lang;
    if (parsed.theme === "light" || parsed.theme === "dark") state.theme = parsed.theme;
  } catch {
    // Settings are optional; defaults remain usable.
  }
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ lang: state.lang, theme: state.theme }));
  } catch {
    // The app remains usable if storage is unavailable.
  }
}

function isValidAnswer(answer) {
  return Boolean(
    answer &&
      typeof answer === "object" &&
      typeof answer.providerName === "string" &&
      typeof answer.role === "string" &&
      typeof answer.text === "string",
  );
}

function isValidResult(item) {
  return Boolean(
    item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.createdAt === "string" &&
      typeof item.mode === "string" &&
      typeof item.prompt === "string" &&
      Array.isArray(item.answers) &&
      item.answers.every(isValidAnswer) &&
      (item.verdict === null || item.verdict === undefined || isValidAnswer(item.verdict)) &&
      (item.critiques === undefined ||
        (Array.isArray(item.critiques) && item.critiques.every(isValidAnswer))) &&
      (item.errors === undefined ||
        (Array.isArray(item.errors) &&
          item.errors.every(
            (error) =>
              error &&
              typeof error.providerName === "string" &&
              typeof error.message === "string",
          ))),
  );
}

function loadHistory() {
  let raw = null;
  try {
    raw = localStorage.getItem(HISTORY_KEY);
  } catch {
    return;
  }
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isValidResult)) throw new Error("invalid");
    state.history = parsed;
  } catch {
    state.history = [];
    state.historyCorrupt = true;
    try {
      if (!localStorage.getItem(`${HISTORY_KEY}.corrupt`)) {
        localStorage.setItem(`${HISTORY_KEY}.corrupt`, raw);
      }
    } catch {
      // Keep the original value untouched.
    }
  }
}

function persistHistory() {
  if (state.historyCorrupt) return false;
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history.slice(0, 100)));
    return true;
  } catch {
    return false;
  }
}

function setStatus(message, type = "") {
  if (state.notice?.target === "status") state.notice = null;
  elements.status.textContent = message;
  elements.status.className = `status-message ${type}`.trim();
}

// Mensagens de exportação/importação ficam guardadas como chave + parâmetros,
// então trocar o idioma retraduz a mensagem que já está na tela.
function showNotice(target, key, params = [], type = "") {
  state.notice = { target, key, params, type };
  renderNotice();
}

function renderNotice() {
  const notice = state.notice;
  if (!notice) return;
  const value = t(notice.key);
  const text = typeof value === "function" ? value(...notice.params) : value;
  if (notice.target === "history") {
    elements.historyWarning.textContent = text;
    elements.historyWarning.className =
      `status-message ${notice.type === "success" ? "success" : notice.type === "error" ? "warning" : ""}`.trim();
  } else {
    elements.status.textContent = text;
    elements.status.className = `status-message ${notice.type}`.trim();
  }
}

function applyLanguage() {
  document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  elements.languageButton.textContent = state.lang === "pt" ? "EN" : "PT";
  elements.themeButton.textContent = state.theme === "dark" ? "☀" : "☾";
  renderProviders();
  renderSkills();
  renderHistory();
  updateCharCount();
  if (state.currentResult) renderResult(state.currentResult, { scroll: false });
  renderNotice();
}

function renderProviders() {
  if (!state.providers.length) {
    elements.providerGrid.innerHTML = `<div class="empty-state">${escapeHtml(t("loadingStatus"))}</div>`;
    elements.providerSummary.textContent = "";
    return;
  }
  const realConfigured = state.providers.filter(
    (provider) => provider.configured && provider.id !== "demo",
  ).length;
  elements.providerSummary.textContent = state.selectedProviders.size
    ? t("selectedProviders")(state.selectedProviders.size)
    : realConfigured
      ? t("realProviders")(realConfigured)
      : t("noRealProviders");

  elements.providerGrid.innerHTML = state.providers
    .map((provider) => {
      const selected = state.selectedProviders.has(provider.id);
      const stateLabel = provider.configured
        ? t("ready")
        : provider.planned
          ? t("planned")
          : t("waitingKey");
      const note = I18N[state.lang].providerNotes[provider.id] || provider.note;
      return `
        <button
          class="provider-card ${selected ? "is-selected" : ""} ${provider.configured ? "" : "is-disabled"}"
          type="button"
          data-provider="${escapeHtml(provider.id)}"
          aria-pressed="${selected}"
          ${provider.configured ? "" : "disabled"}
        >
          <span class="provider-top">
            <span class="status-dot ${provider.configured ? "ready" : ""}" aria-hidden="true"></span>
            <span class="chip">${escapeHtml(stateLabel)}</span>
          </span>
          <h3>${escapeHtml(provider.name)}</h3>
          <p>${escapeHtml(note)}</p>
          <span class="provider-model">${escapeHtml(provider.model || "—")}</span>
          <p>${escapeHtml(provider.free ? t("free") : t("optional"))} • ${escapeHtml(!provider.configured ? t("addKeyInEnv") : selected ? t("selected") : t("clickSelect"))}</p>
        </button>`;
    })
    .join("");

  elements.providerGrid.querySelectorAll("[data-provider]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.provider;
      if (state.selectedProviders.has(id)) state.selectedProviders.delete(id);
      else state.selectedProviders.add(id);
      renderProviders();
    });
  });
}

function renderSkills() {
  const current = elements.skillSelect.value || "geral";
  elements.skillSelect.innerHTML = state.skills
    .map(
      (skill) =>
        `<option value="${escapeHtml(skill.id)}">${escapeHtml(skill.name[state.lang] || skill.name.pt)}</option>`,
    )
    .join("");
  elements.skillSelect.value = state.skills.some((skill) => skill.id === current)
    ? current
    : "geral";
}

function answerCard(answer, result) {
  const isBattle = result.mode === "battle";
  const voted = Boolean(result.voteLabel);
  const title =
    isBattle && !voted
      ? `${t("candidate")} ${answer.label}`
      : answer.providerName;
  const subtitle =
    isBattle && !voted
      ? t("revealed")
      : `${answer.model || "—"} • ${Math.round(answer.latencyMs || 0)} ms`;
  const role = I18N[state.lang].roles[answer.role] || answer.role;
  const voteButton = isBattle
    ? `<div class="vote-row"><button class="ghost-button vote-button ${result.voteLabel === answer.label ? "is-winner" : ""}" type="button" data-vote="${escapeHtml(answer.label)}">${escapeHtml(result.voteLabel === answer.label ? t("winner") : t("vote"))}</button></div>`
    : "";
  return `
    <article class="answer-card">
      <div class="answer-head">
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(subtitle)}</p>
        </div>
        <span class="role-badge">${escapeHtml(isBattle ? answer.label : role)}</span>
      </div>
      ${renderMarkdown(answer.text)}
      ${voteButton}
    </article>`;
}

function renderResult(result, { scroll = true } = {}) {
  state.currentResult = result;
  elements.results.hidden = false;
  const skill = state.skills.find((item) => item.id === result.skillId);
  const meta = [
    `${t("mode")}: ${I18N[state.lang].modes[result.mode] || result.mode}`,
    `${t("skillUsed")}: ${skill?.name[state.lang] || result.skillId}`,
    `${result.calls || 0} ${t("calls")}`,
    new Date(result.createdAt).toLocaleString(state.lang === "pt" ? "pt-BR" : "en-US"),
  ];
  if (result.demo) meta.push(t("demoResult"));
  document.querySelector("#copyVerdictButton").textContent = result.verdict
    ? t("copyVerdict")
    : t("copyResult");
  elements.resultMeta.innerHTML = meta
    .map((item) => `<span class="chip">${escapeHtml(item)}</span>`)
    .join("");

  elements.verdictSlot.innerHTML = result.verdict
    ? `<article class="verdict-card">
        <div class="answer-head">
          <div>
            <h3>${escapeHtml(t("verdict"))}</h3>
            <p>${escapeHtml(result.verdict.providerName)} • ${escapeHtml(result.verdict.model || "—")}</p>
          </div>
          <span class="role-badge">${escapeHtml(I18N[state.lang].roles.juiz)}</span>
        </div>
        ${renderMarkdown(result.verdict.text)}
      </article>`
    : "";

  elements.answersGrid.innerHTML = result.answers.map((answer) => answerCard(answer, result)).join("");
  elements.answersGrid.querySelectorAll("[data-vote]").forEach((button) => {
    button.addEventListener("click", () => {
      result.voteLabel = button.dataset.vote;
      const saved = state.history.find((item) => item.id === result.id);
      if (saved) saved.voteLabel = result.voteLabel;
      persistHistory();
      renderResult(result, { scroll: false });
    });
  });

  elements.critiquesSlot.innerHTML = result.critiques?.length
    ? `<h3 class="critiques-title">${escapeHtml(t("critiques"))}</h3><div class="answers-grid">${result.critiques
        .map((answer) => answerCard(answer, { ...result, mode: "council" }))
        .join("")}</div>`
    : "";

  elements.errorsSlot.innerHTML = result.errors?.length
    ? `<div class="errors-card"><h3>${escapeHtml(t("providerErrors"))}</h3><ul>${result.errors
        .map(
          (error) =>
            `<li><strong>${escapeHtml(error.providerName)}</strong>: ${escapeHtml(formatProviderError(error))}</li>`,
        )
        .join("")}</ul></div>`
    : "";

  if (scroll) elements.results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderHistory() {
  if (state.notice?.target === "history") renderNotice();
  else {
    elements.historyWarning.textContent = state.historyCorrupt ? t("historyCorrupt") : "";
    elements.historyWarning.className = "status-message warning";
  }
  if (!state.history.length) {
    elements.historyList.innerHTML = `<div class="empty-state">${escapeHtml(t("historyEmpty"))}</div>`;
    return;
  }
  elements.historyList.innerHTML = state.history
    .map(
      (item) => `
        <button class="history-item" type="button" data-history="${escapeHtml(item.id)}">
          <strong>${escapeHtml(item.prompt.slice(0, 110))}${item.prompt.length > 110 ? "…" : ""}</strong>
          <span>${escapeHtml(I18N[state.lang].modes[item.mode] || item.mode)} • ${escapeHtml(new Date(item.createdAt).toLocaleString(state.lang === "pt" ? "pt-BR" : "en-US"))}${item.demo ? ` • ${escapeHtml(t("demoResult"))}` : ""}</span>
        </button>`,
    )
    .join("");
  elements.historyList.querySelectorAll("[data-history]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = state.history.find((entry) => entry.id === button.dataset.history);
      if (!item) return;
      elements.prompt.value = item.prompt;
      updateCharCount();
      renderResult(item);
      closeHistory();
    });
  });
}

function openHistory() {
  elements.historyDrawer.hidden = false;
  elements.drawerBackdrop.hidden = false;
  document.querySelector("#closeHistoryButton").focus();
}

function closeHistory() {
  elements.historyDrawer.hidden = true;
  elements.drawerBackdrop.hidden = true;
}

function updateCharCount() {
  const count = elements.prompt.value.length;
  elements.charCount.textContent = `${count.toLocaleString(state.lang === "pt" ? "pt-BR" : "en-US")} / 12.000`;
}

async function loadStatus() {
  setStatus(t("loadingStatus"));
  try {
    const response = await fetch("/api/status");
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error("status");
    state.providers = data.providers;
    state.skills = data.skills;
    renderProviders();
    renderSkills();
    setStatus("");
  } catch {
    setStatus(t("statusError"), "error");
    elements.providerGrid.innerHTML = `<div class="empty-state">${escapeHtml(t("statusError"))}</div>`;
  }
}

async function runCouncil() {
  const prompt = elements.prompt.value.trim();
  if (!prompt) {
    setStatus(t("writeTask"), "error");
    elements.prompt.focus();
    return;
  }
  elements.run.disabled = true;
  setStatus(t("running"));
  try {
    const response = await fetch("/api/run", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        mode: state.mode,
        skillId: elements.skillSelect.value,
        providerIds: [...state.selectedProviders],
        critique: elements.critique.checked && state.mode === "council",
        prompt,
      }),
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      const details = Array.isArray(data.details)
        ? data.details
            .map(
              (error) =>
                `${error.providerName}: ${formatProviderError(error)}`,
            )
            .join(" • ")
        : "";
      throw new Error(details || data.message || t("runError"));
    }
    const result = data.result;
    state.history = [result, ...state.history.filter((item) => item.id !== result.id)].slice(0, 100);
    const saved = persistHistory();
    renderHistory();
    renderResult(result);
    setStatus(
      saved ? `${result.demo ? t("doneDemo") : t("done")} ${t("historySaved")}` : t("historySaveError"),
      saved ? "success" : "error",
    );
  } catch (error) {
    setStatus(error.message || t("runError"), "error");
  } finally {
    elements.run.disabled = false;
  }
}

function resultMarkdown(result) {
  const lines = [
    "# Conselho Fera",
    "",
    `**${t("mode")}:** ${I18N[state.lang].modes[result.mode] || result.mode}`,
    `**${t("skillUsed")}:** ${result.skillId}`,
    `**Data:** ${result.createdAt}`,
    "",
    "## Tarefa",
    "",
    result.prompt,
    "",
  ];
  if (result.verdict) lines.push(`## ${t("verdict")}`, "", result.verdict.text, "");
  for (const answer of result.answers) {
    lines.push(`## ${answer.providerName} — ${answer.role}`, "", answer.text, "");
  }
  for (const critique of result.critiques || []) {
    lines.push(`## ${t("critiques")} — ${critique.providerName}`, "", critique.text, "");
  }
  if (result.voteLabel) lines.push(`**${t("winner")}:** ${result.voteLabel}`, "");
  return lines.join("\n");
}

function downloadText(filename, text, type = "text/plain;charset=utf-8") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Salva pela pasta própria (Documentos\DevFeraBoy\Conselho-Fera) via servidor
// local e mostra o caminho. Se o servidor falhar, cai para o download pelo
// navegador (pasta Downloads) e avisa.
async function saveExport(button, target, filename, text, type) {
  button.disabled = true;
  showNotice(target, "exportSaving");
  try {
    const response = await fetch("/api/export/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ filename, content: text }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.ok || !data.path) throw new Error("export");
    showNotice(target, "exportSaved", [data.path], "success");
  } catch {
    downloadText(filename, text, type);
    showNotice(target, "exportFallback", [], "error");
  } finally {
    button.disabled = false;
  }
}

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-checked", String(active));
    });
    elements.critique.disabled = state.mode !== "council";
    if (state.mode !== "council") elements.critique.checked = false;
  });
});

elements.prompt.addEventListener("input", updateCharCount);
elements.run.addEventListener("click", runCouncil);
elements.prompt.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") runCouncil();
});

elements.languageButton.addEventListener("click", () => {
  state.lang = state.lang === "pt" ? "en" : "pt";
  saveSettings();
  applyLanguage();
});

elements.themeButton.addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = state.theme;
  elements.themeButton.textContent = state.theme === "dark" ? "☀" : "☾";
  saveSettings();
});

document.querySelector("#historyButton").addEventListener("click", openHistory);
document.querySelector("#closeHistoryButton").addEventListener("click", closeHistory);
elements.drawerBackdrop.addEventListener("click", closeHistory);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeHistory();
});

document.querySelector("#copyVerdictButton").addEventListener("click", async () => {
  if (!state.currentResult) return;
  const text = state.currentResult.verdict?.text || state.currentResult.answers[0]?.text || "";
  try {
    await navigator.clipboard.writeText(text);
    setStatus(t("copied"), "success");
  } catch {
    setStatus(t("copyError"), "error");
  }
});

document.querySelector("#downloadButton").addEventListener("click", (event) => {
  if (!state.currentResult) return;
  saveExport(
    event.currentTarget,
    "status",
    "conselho-fera-resultado.md",
    resultMarkdown(state.currentResult),
    "text/markdown;charset=utf-8",
  );
});

document.querySelector("#exportHistoryButton").addEventListener("click", (event) => {
  if (!state.history.length) {
    showNotice("history", "exportEmpty", [], "error");
    return;
  }
  saveExport(
    event.currentTarget,
    "history",
    "conselho-fera-historico.json",
    JSON.stringify(state.history, null, 2),
    "application/json;charset=utf-8",
  );
});

document.querySelector("#importHistoryInput").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  try {
    if (file.size > 5 * 1024 * 1024) throw new Error("large");
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed) || parsed.length > 500 || !parsed.every(isValidResult)) {
      throw new Error("invalid");
    }
    const merged = [...parsed, ...state.history];
    state.history = [...new Map(merged.map((item) => [item.id, item])).values()]
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
      .slice(0, 100);
    state.historyCorrupt = false;
    if (!persistHistory()) throw new Error("save");
    renderHistory();
    showNotice("history", "imported", [], "success");
  } catch {
    showNotice("history", "importError", [], "error");
  }
});

document.querySelector("#clearHistoryButton").addEventListener("click", () => {
  if (!window.confirm(t("clearConfirm"))) return;
  state.history = [];
  state.historyCorrupt = false;
  try {
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(`${HISTORY_KEY}.corrupt`);
  } catch {
    // The in-memory list is already clear.
  }
  renderHistory();
  showNotice("history", "cleared", [], "success");
});

loadSettings();
document.documentElement.dataset.theme = state.theme;
loadHistory();
applyLanguage();
loadStatus();
