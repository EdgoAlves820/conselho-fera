export class ProviderError extends Error {
  constructor(providerId, code, message, status = null, detail = null) {
    super(message);
    this.name = "ProviderError";
    this.providerId = providerId;
    this.code = code;
    this.status = status;
    this.detail = detail;
  }
}

function networkDetail(error) {
  const code = error?.cause?.code || error?.code;
  return typeof code === "string" && /^[A-Z0-9_]{2,40}$/.test(code) ? code : null;
}

function excerpt(text, limit = 220) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  return clean.length > limit ? `${clean.slice(0, limit - 1)}…` : clean;
}

function demoAnswer({ role, prompt }) {
  const cleanPrompt = String(prompt || "").startsWith("Tarefa original:")
    ? String(prompt).split(/\r?\n/)[1] || "a tarefa enviada ao Conselho"
    : prompt;
  const topic = excerpt(cleanPrompt, 180) || "sua tarefa";
  const roleText = {
    conselheiro:
      "Eu começaria separando objetivo, restrições e critério de sucesso. Depois escolheria o caminho menor que entrega valor e pode ser testado.",
    critico:
      "Eu procuraria o ponto fraco: cota gratuita, chave exposta, promessa exagerada, falta de fallback e ausência de teste no aparelho real.",
    construtor:
      "Eu transformaria a ideia em um MVP pequeno: uma tela, um fluxo principal, estados de erro claros e uma entrega que dá para abrir e testar.",
    arquiteto:
      "Eu desenharia módulos pequenos: provedores isolados, orquestrador, histórico local e uma interface que não conhece chaves secretas.",
    programador:
      "Eu implementaria primeiro o caminho feliz e o fallback. Só depois adicionaria debate, documentos e automações.",
    revisor:
      "Eu revisaria segurança, limites, mensagens de erro e se a interface continua legível no celular antes de chamar de pronto.",
    estrategista:
      "Eu olharia posicionamento e timing: onde a oferta se diferencia, o que fazer primeiro e o que deixar para depois.",
    juiz:
      "Síntese da demonstração: comece pequeno, prove o fluxo, proteja as chaves, trate limites com fallback e só amplie depois do teste real.",
    resposta:
      "Resposta de demonstração: o fluxo está funcionando localmente. Configure uma chave gratuita no arquivo .env para receber respostas reais de uma IA.",
  };
  return [
    `**Demonstração local — ${role}**`,
    "",
    `Tarefa recebida: “${topic}”`,
    "",
    roleText[role] || roleText.resposta,
    "",
    "_Isto é uma simulação transparente para testar a interface, não uma resposta de IA externa._",
  ].join("\n");
}

async function fetchJson(fetchImpl, url, options, providerId, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let response;
  try {
    response = await fetchImpl(url, { ...options, signal: controller.signal });
  } catch (error) {
    clearTimeout(timer);
    if (error?.name === "AbortError") {
      throw new ProviderError(providerId, "timeout", "O provedor demorou demais para responder.");
    }
    throw new ProviderError(
      providerId,
      "network",
      "Não foi possível alcançar o provedor.",
      null,
      networkDetail(error),
    );
  }

  let data = null;
  try {
    // O cronômetro continua valendo durante a leitura do corpo: se ele
    // travar, o abort derruba a leitura em vez de esperar para sempre.
    data = await response.json();
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new ProviderError(providerId, "timeout", "O provedor demorou demais para responder.");
    }
    data = null;
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const code =
      response.status === 401 || response.status === 403
        ? "auth"
        : response.status === 429
          ? "rate_limit"
          : response.status === 402
            ? "credits"
            : "provider_error";
    const messages = {
      auth: "Chave recusada ou sem permissão para este modelo.",
      rate_limit: "Limite gratuito atingido neste provedor.",
      credits: "Créditos insuficientes ou modelo fora do plano gratuito.",
      provider_error: `O provedor retornou erro HTTP ${response.status}.`,
    };
    throw new ProviderError(providerId, code, messages[code], response.status);
  }
  return data;
}

function extractOpenAIText(data) {
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content === "string") return content.trim();
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part?.text === "string" ? part.text : ""))
      .join("")
      .trim();
  }
  return "";
}

function extractGeminiText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  return parts
    .map((part) => (typeof part?.text === "string" ? part.text : ""))
    .join("")
    .trim();
}

export async function callProvider(
  provider,
  { system, prompt, role = "resposta" },
  { fetchImpl = fetch, timeoutMs = 45000 } = {},
) {
  if (!provider?.configured) {
    throw new ProviderError(provider?.id || "unknown", "not_configured", "Provedor não configurado.");
  }

  const started = Date.now();

  if (provider.kind === "demo") {
    return {
      providerId: provider.id,
      providerName: provider.name,
      model: provider.model,
      role,
      text: demoAnswer({ role, prompt }),
      latencyMs: Date.now() - started,
      demo: true,
    };
  }

  let text = "";
  let truncated = false;
  if (provider.kind === "gemini") {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(provider.model)}:generateContent`;
    const data = await fetchJson(
      fetchImpl,
      url,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-goog-api-key": provider.apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 1800 },
        }),
      },
      provider.id,
      timeoutMs,
    );
    text = extractGeminiText(data);
    truncated = data?.candidates?.[0]?.finishReason === "MAX_TOKENS";
  } else if (provider.kind === "openai-compatible") {
    const headers = { "content-type": "application/json" };
    if (provider.apiKey) headers.authorization = `Bearer ${provider.apiKey}`;
    if (provider.id === "openrouter") {
      headers["http-referer"] = "http://127.0.0.1";
      headers["x-title"] = "Conselho Fera";
    }
    const data = await fetchJson(
      fetchImpl,
      `${provider.baseUrl}/chat/completions`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          model: provider.model,
          messages: [
            { role: "system", content: system },
            { role: "user", content: prompt },
          ],
          temperature: 0.4,
          max_tokens: 1800,
        }),
      },
      provider.id,
      timeoutMs,
    );
    text = extractOpenAIText(data);
    truncated = data?.choices?.[0]?.finish_reason === "length";
  } else {
    throw new ProviderError(provider.id, "unsupported", "Tipo de provedor não suportado.");
  }

  if (!text) {
    throw new ProviderError(provider.id, "empty", "O provedor respondeu sem texto utilizável.");
  }
  if (truncated) {
    text += "\n\n_[Resposta cortada pelo limite de tamanho do provedor.]_";
  }

  return {
    providerId: provider.id,
    providerName: provider.name,
    model: provider.model,
    role,
    text,
    latencyMs: Date.now() - started,
    demo: false,
  };
}
