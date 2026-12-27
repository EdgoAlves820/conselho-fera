import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

export function loadDotEnv(path = join(root, ".env"), target = process.env) {
  if (!existsSync(path)) return false;
  const text = readFileSync(path, "utf8");
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match) continue;
    const [, key, rawValue] = match;
    if (target[key] !== undefined && target[key] !== "") continue;
    let value = rawValue.trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    target[key] = value;
  }
  return true;
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function cleanBaseUrl(value) {
  return clean(value).replace(/\/+$/, "");
}

export function getConfig(env = process.env) {
  const port = Number.parseInt(env.PORT || "8787", 10);
  return {
    host: clean(env.HOST) || "127.0.0.1",
    port: Number.isInteger(port) && port > 0 && port < 65536 ? port : 8787,
    providers: {
      demo: {
        id: "demo",
        name: "Demo local",
        kind: "demo",
        model: "simulador-transparente",
        configured: true,
        free: true,
        note: "Simulação local para testar o fluxo; não é uma IA externa.",
      },
      gemini: {
        id: "gemini",
        name: "Gemini",
        kind: "gemini",
        apiKey: clean(env.GEMINI_API_KEY),
        model: clean(env.GEMINI_MODEL) || "gemini-3.5-flash-lite",
        configured: Boolean(clean(env.GEMINI_API_KEY)),
        free: true,
        note: "Plano gratuito com limites por projeto/modelo.",
      },
      groq: {
        id: "groq",
        name: "Groq",
        kind: "openai-compatible",
        apiKey: clean(env.GROQ_API_KEY),
        baseUrl: "https://api.groq.com/openai/v1",
        model: clean(env.GROQ_MODEL) || "openai/gpt-oss-20b",
        configured: Boolean(clean(env.GROQ_API_KEY)),
        free: true,
        note: "Plano gratuito com limites por modelo.",
      },
      openrouter: {
        id: "openrouter",
        name: "OpenRouter",
        kind: "openai-compatible",
        apiKey: clean(env.OPENROUTER_API_KEY),
        baseUrl: "https://openrouter.ai/api/v1",
        model: clean(env.OPENROUTER_MODEL) || "openrouter/free",
        configured: Boolean(clean(env.OPENROUTER_API_KEY)),
        free: true,
        note: "Use modelos gratuitos; cotas diárias se aplicam.",
      },
      cloudflare: {
        id: "cloudflare",
        name: "Cloudflare",
        kind: "openai-compatible",
        apiKey: clean(env.CLOUDFLARE_API_TOKEN),
        baseUrl: /^[A-Za-z0-9]{16,64}$/.test(clean(env.CLOUDFLARE_ACCOUNT_ID))
          ? `https://api.cloudflare.com/client/v4/accounts/${clean(env.CLOUDFLARE_ACCOUNT_ID)}/ai/v1`
          : "",
        model: clean(env.CLOUDFLARE_MODEL) || "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
        configured: Boolean(
          clean(env.CLOUDFLARE_API_TOKEN) &&
            /^[A-Za-z0-9]{16,64}$/.test(clean(env.CLOUDFLARE_ACCOUNT_ID)),
        ),
        free: true,
        note: "Workers AI: 10.000 Neurons grátis por dia; precisa token e ID da conta.",
      },
      sambanova: {
        id: "sambanova",
        name: "SambaNova",
        kind: "openai-compatible",
        apiKey: clean(env.SAMBANOVA_API_KEY),
        baseUrl: "https://api.sambanova.ai/v1",
        model: clean(env.SAMBANOVA_MODEL) || "gpt-oss-120b",
        configured: Boolean(clean(env.SAMBANOVA_API_KEY)),
        free: true,
        note: "Modelos em prévia; contas novas podem exigir pagamento e créditos.",
      },
      nvidia: {
        id: "nvidia",
        name: "NVIDIA",
        kind: "openai-compatible",
        apiKey: clean(env.NVIDIA_API_KEY),
        baseUrl: "https://integrate.api.nvidia.com/v1",
        model: clean(env.NVIDIA_MODEL) || "nvidia/nemotron-3.5-lightning-30b-a3b",
        configured: Boolean(clean(env.NVIDIA_API_KEY)),
        free: true,
        note: "Chave grátis para teste e avaliação; não é para produção.",
      },
      ollama: {
        id: "ollama",
        name: "Ollama local",
        kind: "openai-compatible",
        apiKey: "",
        baseUrl: cleanBaseUrl(env.OLLAMA_BASE_URL) || "http://127.0.0.1:11434/v1",
        model: clean(env.OLLAMA_MODEL),
        configured: Boolean(clean(env.OLLAMA_MODEL)),
        free: true,
        note: "Roda no seu PC; depende do hardware e do modelo baixado.",
      },
      arena: {
        id: "arena",
        name: "Arena",
        kind: "openai-compatible",
        apiKey: clean(env.ARENA_API_KEY),
        baseUrl: cleanBaseUrl(env.ARENA_BASE_URL),
        model: clean(env.ARENA_MODEL),
        configured: Boolean(
          clean(env.ARENA_API_KEY) && cleanBaseUrl(env.ARENA_BASE_URL) && clean(env.ARENA_MODEL),
        ),
        free: false,
        planned: true,
        note: "Adaptador previsto: confirme acesso, URL, modelo, créditos e limites na sua conta.",
      },
      custom: {
        id: "custom",
        name: clean(env.CUSTOM_AI_NAME) || "IA personalizada",
        kind: "openai-compatible",
        apiKey: clean(env.CUSTOM_AI_API_KEY),
        baseUrl: cleanBaseUrl(env.CUSTOM_AI_BASE_URL),
        model: clean(env.CUSTOM_AI_MODEL),
        configured: Boolean(
          clean(env.CUSTOM_AI_API_KEY) &&
            cleanBaseUrl(env.CUSTOM_AI_BASE_URL) &&
            clean(env.CUSTOM_AI_MODEL),
        ),
        free: false,
        note: "Provedor opcional compatível com OpenAI, com sua própria chave.",
      },
    },
  };
}

export function publicProviders(config) {
  return Object.values(config.providers).map((provider) => ({
    id: provider.id,
    name: provider.name,
    model: provider.model || null,
    configured: provider.configured,
    free: provider.free,
    planned: Boolean(provider.planned),
    note: provider.note,
  }));
}
