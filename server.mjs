import { createServer as createHttpServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, extname, join, normalize, parse } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getConfig, loadDotEnv, publicProviders } from "./src/config.mjs";
import { runCouncil } from "./src/orchestrator.mjs";
import { publicSkills } from "./src/skills.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const publicDir = join(root, "public");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function sendJson(response, status, payload) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  response.end(body);
}

function securityHeaders(response) {
  response.setHeader(
    "content-security-policy",
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  );
  response.setHeader("x-content-type-options", "nosniff");
  response.setHeader("referrer-policy", "no-referrer");
  response.setHeader("permissions-policy", "camera=(), microphone=(), geolocation=()");
}

async function readJsonBody(request, limit = 64 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > limit) {
      const error = new Error("Pedido grande demais.");
      error.code = "body_too_large";
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("JSON inválido.");
    error.code = "invalid_json";
    error.status = 400;
    throw error;
  }
}

// Exportações vão para uma pasta própria dentro de Documentos, nunca para
// Downloads: Windows %USERPROFILE%\Documents\DevFeraBoy\Conselho-Fera,
// Linux/macOS ~/Documents/DevFeraBoy/Conselho-Fera.
export function defaultExportDir() {
  return join(homedir(), "Documents", "DevFeraBoy", "Conselho-Fera");
}

// Só os formatos que a interface realmente exporta: resultado .md e histórico .json.
const EXPORT_EXTENSIONS = new Set([".md", ".json"]);
const EXPORT_MAX_BYTES = 5 * 1024 * 1024; // mesmo teto da importação de histórico
const WINDOWS_RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;

function exportError(code, message, status = 400) {
  const error = new Error(message);
  error.code = code;
  error.status = status;
  return error;
}

function validateExportFilename(filename) {
  const invalid = () =>
    exportError("invalid_filename", "Nome de arquivo de exportação inválido.");
  if (typeof filename !== "string" || !filename || filename.length > 120) throw invalid();
  // Só nome base: qualquer separador de caminho, ".." ou caractere inválido
  // no Windows é rejeitado (sem path traversal).
  if (basename(filename) !== filename) throw invalid();
  if (/[/\\<>:"|?*\u0000-\u001f]/.test(filename)) throw invalid();
  if (filename.startsWith(".") || filename.endsWith(".") || filename.endsWith(" ")) {
    throw invalid();
  }
  const { name, ext } = parse(filename);
  if (!name || WINDOWS_RESERVED.test(name)) throw invalid();
  if (!EXPORT_EXTENSIONS.has(ext.toLowerCase())) {
    throw exportError(
      "invalid_extension",
      "Extensão de exportação não permitida. Use .md ou .json.",
    );
  }
  return filename;
}

async function saveExport(exportDir, input) {
  const filename = validateExportFilename(input?.filename);
  if (typeof input?.content !== "string") {
    throw exportError("invalid_content", "Conteúdo de exportação inválido.");
  }
  if (Buffer.byteLength(input.content, "utf8") > EXPORT_MAX_BYTES) {
    throw exportError("export_too_large", "Exportação grande demais.", 413);
  }
  await mkdir(exportDir, { recursive: true });
  const { name, ext } = parse(filename);
  // Nunca sobrescreve: se já existir, usa sufixo (1), (2), ... A flag "wx"
  // torna a criação atômica, então nem duas exportações simultâneas colidem.
  for (let attempt = 0; attempt <= 999; attempt += 1) {
    const candidate = attempt === 0 ? filename : `${name} (${attempt})${ext}`;
    const filePath = join(exportDir, candidate);
    try {
      await writeFile(filePath, input.content, { encoding: "utf8", flag: "wx" });
      return { filename: candidate, path: filePath, folder: exportDir };
    } catch (error) {
      if (error?.code !== "EEXIST") throw error;
    }
  }
  throw exportError(
    "export_name_exhausted",
    "Já existem muitas exportações com esse nome na pasta.",
    409,
  );
}

export function createServer(config = getConfig(), deps = {}) {
  // deps.exportDir existe só para os testes apontarem para uma pasta
  // temporária; em produção (main abaixo) nada é injetado e vale a pasta
  // padrão em Documentos. Não há variável de ambiente nem parâmetro de
  // requisição que mude o destino.
  const exportDir = deps.exportDir || defaultExportDir();
  const hits = new Map();

  function rateLimited(request) {
    const key = request.socket.remoteAddress || "local";
    const now = Date.now();
    const recent = (hits.get(key) || []).filter((time) => now - time < 60_000);
    recent.push(now);
    hits.set(key, recent);
    return recent.length > 30;
  }

  function requestAllowed(request) {
    // Servidor local: só aceita Host local (bloqueia DNS rebinding) e,
    // quando o navegador manda Origin, ela precisa ser a própria origem
    // local (bloqueia outro site acionando /api/run ou /api/export/save).
    const localNames = new Set(["127.0.0.1", "localhost", "[::1]"]);
    const hostName = String(request.headers.host || "")
      .toLowerCase()
      .replace(/:\d+$/, "");
    if (!localNames.has(hostName)) return false;
    const origin = request.headers.origin;
    if (origin) {
      try {
        const parsed = new URL(origin);
        if (parsed.protocol !== "http:" || !localNames.has(parsed.hostname.toLowerCase())) {
          return false;
        }
      } catch {
        return false;
      }
    }
    return true;
  }

  return createHttpServer(async (request, response) => {
    securityHeaders(response);
    try {
      if (!requestAllowed(request)) {
        sendJson(response, 403, {
          ok: false,
          code: "forbidden_origin",
          message: "Pedido recusado: origem não local.",
        });
        return;
      }
      if (
        request.method === "POST" &&
        !String(request.headers["content-type"] || "")
          .toLowerCase()
          .startsWith("application/json")
      ) {
        sendJson(response, 415, {
          ok: false,
          code: "unsupported_media_type",
          message: "Use application/json.",
        });
        return;
      }
      const url = new URL(request.url || "/", "http://127.0.0.1");

      if (url.pathname === "/api/status" && request.method === "GET") {
        sendJson(response, 200, {
          ok: true,
          name: "Conselho Fera",
          version: "1.0.0",
          providers: publicProviders(config),
          skills: publicSkills(),
        });
        return;
      }

      if (url.pathname === "/api/run") {
        if (request.method !== "POST") {
          sendJson(response, 405, { ok: false, code: "method_not_allowed", message: "Use POST." });
          return;
        }
        if (rateLimited(request)) {
          sendJson(response, 429, {
            ok: false,
            code: "local_rate_limit",
            message: "Muitos pedidos em pouco tempo. Aguarde um minuto.",
          });
          return;
        }
        const input = await readJsonBody(request);
        const result = await runCouncil(config, input, deps);
        sendJson(response, 200, { ok: true, result });
        return;
      }

      if (url.pathname === "/api/export/save") {
        if (request.method !== "POST") {
          sendJson(response, 405, { ok: false, code: "method_not_allowed", message: "Use POST." });
          return;
        }
        if (rateLimited(request)) {
          sendJson(response, 429, {
            ok: false,
            code: "local_rate_limit",
            message: "Muitos pedidos em pouco tempo. Aguarde um minuto.",
          });
          return;
        }
        // Corpo maior que o do /api/run: o histórico exportado pode passar
        // de 64 KB. Teto de 6 MB no JSON + 5 MB de conteúdo em saveExport.
        const input = await readJsonBody(request, 6 * 1024 * 1024);
        const saved = await saveExport(exportDir, input);
        sendJson(response, 200, { ok: true, ...saved });
        return;
      }

      if (url.pathname.startsWith("/api/")) {
        sendJson(response, 404, { ok: false, code: "not_found", message: "Rota não encontrada." });
        return;
      }

      if (request.method !== "GET" && request.method !== "HEAD") {
        response.writeHead(405, { "content-type": "text/plain; charset=utf-8" });
        response.end("Método não permitido");
        return;
      }

      const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
      const safePath = normalize(requested).replace(/^(\.\.[/\\])+/, "");
      const filePath = join(publicDir, safePath);
      if (!filePath.startsWith(publicDir)) {
        response.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
        response.end("Acesso negado");
        return;
      }

      const body = await readFile(filePath);
      response.writeHead(200, {
        "content-type": MIME[extname(filePath)] || "application/octet-stream",
        "cache-control": "no-cache",
      });
      response.end(request.method === "HEAD" ? undefined : body);
    } catch (error) {
      if (error?.code === "ENOENT") {
        response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        response.end("Não encontrado");
        return;
      }
      sendJson(response, error?.status || 500, {
        ok: false,
        code: error?.code || "internal_error",
        message: error?.message || "Erro interno.",
        details: error?.details || undefined,
      });
    }
  });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  loadDotEnv();
  const config = getConfig();
  const server = createServer(config);
  server.listen(config.port, config.host, () => {
    const configured = publicProviders(config)
      .filter((provider) => provider.configured && provider.id !== "demo")
      .map((provider) => provider.name);
    console.log(`Conselho Fera em http://${config.host}:${config.port}`);
    console.log(
      configured.length
        ? `Provedores configurados: ${configured.join(", ")}`
        : "Nenhuma chave configurada: modo Demo local disponível.",
    );
  });
}
