import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { getConfig, publicProviders } from "../src/config.mjs";
import { runCouncil } from "../src/orchestrator.mjs";
import { callProvider, ProviderError } from "../src/providers.mjs";
import { createServer } from "../server.mjs";

function fakeProvider(id, name = id) {
  return {
    id,
    name,
    kind: "openai-compatible",
    apiKey: "test-key",
    baseUrl: "https://example.invalid/v1",
    model: `${id}-model`,
    configured: true,
    free: true,
    note: "test",
  };
}

function configWith(providers) {
  return {
    host: "127.0.0.1",
    port: 8787,
    providers: {
      demo: getConfig({}).providers.demo,
      ...providers,
    },
  };
}

test("public provider status never exposes API keys", () => {
  const config = getConfig({
    GEMINI_API_KEY: "secret-gemini",
    ARENA_API_KEY: "secret-arena",
    ARENA_BASE_URL: "https://arena.example/v1",
    ARENA_MODEL: "arena-model",
  });
  const serialized = JSON.stringify(publicProviders(config));
  assert.equal(serialized.includes("secret-gemini"), false);
  assert.equal(serialized.includes("secret-arena"), false);
  assert.equal(publicProviders(config).find((item) => item.id === "arena").configured, true);
});

test("Arena adapter stays planned until key, base URL and model exist", () => {
  const incomplete = getConfig({ ARENA_API_KEY: "x" });
  assert.equal(incomplete.providers.arena.configured, false);
  assert.equal(incomplete.providers.arena.planned, true);
});

test("demo council creates role answers and a verdict without external calls", async () => {
  const result = await runCouncil(getConfig({}), {
    mode: "council",
    skillId: "geral",
    prompt: "Como lanço um site local?",
  });
  assert.equal(result.demo, true);
  assert.equal(result.answers.length, 3);
  assert.ok(result.verdict.text.includes("Demonstração local"));
  assert.equal(result.errors.length, 0);
});

test("quick mode falls back after a provider rate limit", async () => {
  const config = configWith({ first: fakeProvider("first"), second: fakeProvider("second") });
  const result = await runCouncil(
    config,
    { mode: "quick", prompt: "Teste", providerIds: ["first", "second"] },
    {
      callProvider: async (provider, { role }) => {
        if (provider.id === "first") {
          throw new ProviderError("first", "rate_limit", "Limite atingido.", 429);
        }
        return {
          providerId: provider.id,
          providerName: provider.name,
          model: provider.model,
          role,
          text: "Resposta do fallback",
          latencyMs: 1,
          demo: false,
        };
      },
    },
  );
  assert.equal(result.answers[0].providerId, "second");
  assert.equal(result.errors[0].code, "rate_limit");
});

test("battle returns A and B without a judge", async () => {
  const config = configWith({ a: fakeProvider("a"), b: fakeProvider("b") });
  const result = await runCouncil(
    config,
    { mode: "battle", prompt: "Qual caminho?", providerIds: ["a", "b"] },
    {
      callProvider: async (provider, { role }) => ({
        providerId: provider.id,
        providerName: provider.name,
        model: provider.model,
        role,
        text: `Resposta ${provider.id}`,
        latencyMs: 1,
        demo: false,
      }),
    },
  );
  assert.deepEqual(result.answers.map((answer) => answer.label), ["A", "B"]);
  assert.equal(result.verdict, null);
});

test("code mode uses architect, programmer, reviewer and judge", async () => {
  const config = configWith({ coder: fakeProvider("coder") });
  const roles = [];
  const result = await runCouncil(
    config,
    { mode: "code", prompt: "Revise este plano", providerIds: ["coder"] },
    {
      callProvider: async (provider, { role }) => {
        roles.push(role);
        return {
          providerId: provider.id,
          providerName: provider.name,
          model: provider.model,
          role,
          text: `Texto ${role}`,
          latencyMs: 1,
          demo: false,
        };
      },
    },
  );
  assert.deepEqual(result.answers.map((answer) => answer.role), [
    "arquiteto",
    "programador",
    "revisor",
  ]);
  assert.equal(result.verdict.role, "juiz");
  assert.ok(roles.includes("juiz"));
});

test("OpenAI-compatible provider parses text and sends bearer key only to provider", async () => {
  let seen;
  const provider = fakeProvider("groq", "Groq");
  const result = await callProvider(
    provider,
    { system: "Sistema", prompt: "Pergunta", role: "resposta" },
    {
      fetchImpl: async (url, options) => {
        seen = { url, options };
        return {
          ok: true,
          status: 200,
          json: async () => ({ choices: [{ message: { content: "Resposta real" } }] }),
        };
      },
    },
  );
  assert.equal(result.text, "Resposta real");
  assert.equal(seen.options.headers.authorization, "Bearer test-key");
  assert.ok(seen.url.endsWith("/chat/completions"));
});

test("Gemini provider parses candidate text", async () => {
  const config = getConfig({ GEMINI_API_KEY: "gemini-key" });
  const result = await callProvider(
    config.providers.gemini,
    { system: "Sistema", prompt: "Pergunta", role: "resposta" },
    {
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        json: async () => ({
          candidates: [{ content: { parts: [{ text: "Olá " }, { text: "Conselho" }] } }],
        }),
      }),
    },
  );
  assert.equal(result.text, "Olá Conselho");
});

test("provider HTTP errors are sanitized by category", async () => {
  await assert.rejects(
    callProvider(
      fakeProvider("limited"),
      { system: "Sistema", prompt: "Pergunta", role: "resposta" },
      {
        fetchImpl: async () => ({
          ok: false,
          status: 429,
          json: async () => ({ error: { message: "secret upstream detail" } }),
        }),
      },
    ),
    (error) =>
      error.code === "rate_limit" &&
      error.status === 429 &&
      !error.message.includes("secret upstream"),
  );
});

test("network errors expose only a sanitized cause code", async () => {
  const cause = new Error("getaddrinfo failed for secret-host");
  cause.code = "ENOTFOUND";
  const failure = new TypeError("fetch failed");
  failure.cause = cause;
  await assert.rejects(
    callProvider(
      fakeProvider("offline"),
      { system: "Sistema", prompt: "Pergunta", role: "resposta" },
      {
        fetchImpl: async () => {
          throw failure;
        },
      },
    ),
    (error) =>
      error.code === "network" &&
      error.detail === "ENOTFOUND" &&
      !error.message.includes("secret-host"),
  );
});

test("server exposes status and demo run without keys", async (t) => {
  const server = createServer(getConfig({ GEMINI_API_KEY: "do-not-leak" }));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const { port } = server.address();

  const status = await fetch(`http://127.0.0.1:${port}/api/status`);
  const statusText = await status.text();
  assert.equal(status.status, 200);
  assert.equal(statusText.includes("do-not-leak"), false);

  const run = await fetch(`http://127.0.0.1:${port}/api/run`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ mode: "quick", providerIds: ["demo"], prompt: "Teste local" }),
  });
  const data = await run.json();
  assert.equal(run.status, 200);
  assert.equal(data.result.demo, true);
});

test("server rejects oversized JSON bodies", async (t) => {
  const server = createServer(getConfig({}));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/api/run`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ prompt: "x".repeat(70_000) }),
  });
  assert.equal(response.status, 413);
});

async function startExportServer(t) {
  const base = await mkdtemp(join(tmpdir(), "conselho-fera-export-"));
  // Pasta ainda inexistente e aninhada: o endpoint precisa criá-la.
  const exportDir = join(base, "Documents", "DevFeraBoy", "Conselho-Fera");
  const server = createServer(getConfig({}), { exportDir });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    server.close();
    await rm(base, { recursive: true, force: true });
  });
  const { port } = server.address();
  const save = (body) =>
    fetch(`http://127.0.0.1:${port}/api/export/save`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  return { base, exportDir, port, save };
}

test("export save writes .md and .json into the dedicated folder and returns the path", async (t) => {
  const { exportDir, save } = await startExportServer(t);

  const md = await save({ filename: "conselho-fera-resultado.md", content: "# Veredito\n" });
  const mdData = await md.json();
  assert.equal(md.status, 200);
  assert.equal(mdData.ok, true);
  assert.equal(mdData.path, join(exportDir, "conselho-fera-resultado.md"));
  assert.equal(await readFile(mdData.path, "utf8"), "# Veredito\n");

  const json = await save({ filename: "conselho-fera-historico.json", content: "[]" });
  const jsonData = await json.json();
  assert.equal(json.status, 200);
  assert.equal(jsonData.path, join(exportDir, "conselho-fera-historico.json"));
  assert.equal(await readFile(jsonData.path, "utf8"), "[]");
});

test("export save never overwrites: duplicate names get (1), (2) suffixes", async (t) => {
  const { exportDir, save } = await startExportServer(t);

  const first = await (await save({ filename: "resultado.md", content: "um" })).json();
  const second = await (await save({ filename: "resultado.md", content: "dois" })).json();
  const third = await (await save({ filename: "resultado.md", content: "três" })).json();

  assert.equal(first.filename, "resultado.md");
  assert.equal(second.filename, "resultado (1).md");
  assert.equal(third.filename, "resultado (2).md");
  assert.equal(await readFile(join(exportDir, "resultado.md"), "utf8"), "um");
  assert.equal(await readFile(join(exportDir, "resultado (1).md"), "utf8"), "dois");
  assert.equal(await readFile(join(exportDir, "resultado (2).md"), "utf8"), "três");
});

test("export save rejects path traversal, invalid names and invalid extensions", async (t) => {
  const { base, exportDir, port, save } = await startExportServer(t);

  const rejected = [
    "../evil.md",
    "..\\evil.md",
    "sub/pasta.md",
    "sub\\pasta.md",
    "/tmp/evil.md",
    ".env",
    "resultado.exe",
    "resultado.txt",
    "resultado.md.exe",
    "resultado",
    "con.md",
    "resultado.md ",
    "",
  ];
  for (const filename of rejected) {
    const response = await save({ filename, content: "x" });
    const data = await response.json();
    assert.equal(response.status, 400, filename);
    assert.equal(data.ok, false, filename);
  }

  const badContent = await save({ filename: "resultado.md", content: 42 });
  assert.equal(badContent.status, 400);

  const get = await fetch(`http://127.0.0.1:${port}/api/export/save`);
  assert.equal(get.status, 405);

  // Nada foi gravado: nem na pasta de exportação, nem fora dela.
  assert.deepEqual(await readdir(base), []);
  await assert.rejects(readdir(exportDir), { code: "ENOENT" });
});

test("export save rejects content above the 5 MB limit", async (t) => {
  const { save } = await startExportServer(t);
  const response = await save({
    filename: "historico.json",
    content: "x".repeat(5 * 1024 * 1024 + 1),
  });
  assert.equal(response.status, 413);
});

test("Cloudflare, SambaNova and NVIDIA configure only with their keys", () => {
  const empty = getConfig({});
  assert.equal(empty.providers.cloudflare.configured, false);
  assert.equal(empty.providers.sambanova.configured, false);
  assert.equal(empty.providers.nvidia.configured, false);

  const tokenOnly = getConfig({ CLOUDFLARE_API_TOKEN: "secret-cf" });
  assert.equal(tokenOnly.providers.cloudflare.configured, false);

  const config = getConfig({
    CLOUDFLARE_API_TOKEN: "secret-cf",
    CLOUDFLARE_ACCOUNT_ID: "abc123abc123abc123abc123abc12345",
    SAMBANOVA_API_KEY: "secret-samba",
    NVIDIA_API_KEY: "secret-nvidia",
  });
  assert.equal(config.providers.cloudflare.configured, true);
  assert.equal(
    config.providers.cloudflare.baseUrl,
    "https://api.cloudflare.com/client/v4/accounts/abc123abc123abc123abc123abc12345/ai/v1",
  );
  assert.equal(config.providers.sambanova.configured, true);
  assert.equal(config.providers.sambanova.baseUrl, "https://api.sambanova.ai/v1");
  assert.equal(config.providers.nvidia.configured, true);
  assert.equal(config.providers.nvidia.baseUrl, "https://integrate.api.nvidia.com/v1");

  const serialized = JSON.stringify(publicProviders(config));
  for (const secret of ["secret-cf", "secret-samba", "secret-nvidia"]) {
    assert.equal(serialized.includes(secret), false);
  }
});

test("council uses up to six providers with six roles", async () => {
  const providers = {};
  for (const id of ["gemini", "groq", "openrouter", "cloudflare", "sambanova", "nvidia"]) {
    providers[id] = fakeProvider(id);
  }
  const result = await runCouncil(
    configWith(providers),
    { mode: "council", skillId: "geral", prompt: "Teste com seis IAs" },
    {
      callProvider: async (provider, { role }) => ({
        providerId: provider.id,
        providerName: provider.name,
        model: provider.model,
        role,
        text: `resposta ${provider.id}`,
        latencyMs: 1,
        demo: false,
      }),
    },
  );
  assert.equal(result.answers.length, 6);
  assert.deepEqual(
    result.answers.map((answer) => answer.role),
    ["conselheiro", "critico", "construtor", "arquiteto", "revisor", "estrategista"],
  );
  assert.ok(result.verdict);
});

test("server rejects cross-origin and non-JSON posts", async () => {
  const server = createServer(getConfig({}));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try {
    const evil = await fetch(`http://127.0.0.1:${port}/api/run`, {
      method: "POST",
      headers: { "content-type": "text/plain", origin: "https://evil.example" },
      body: JSON.stringify({ mode: "quick", prompt: "oi" }),
    });
    assert.equal(evil.status, 403);
    const wrongType = await fetch(`http://127.0.0.1:${port}/api/run`, {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "oi",
    });
    assert.equal(wrongType.status, 415);
  } finally {
    server.close();
  }
});

test("single-provider council still runs three roles and critique has material", async () => {
  const prompts = [];
  const result = await runCouncil(
    configWith({ groq: fakeProvider("groq", "Groq") }),
    { mode: "council", skillId: "geral", prompt: "Teste", critique: true },
    {
      callProvider: async (provider, { role, prompt }) => {
        prompts.push({ role, prompt });
        return {
          providerId: provider.id,
          providerName: provider.name,
          model: provider.model,
          role,
          text: `resposta ${role}`,
          latencyMs: 1,
          demo: false,
        };
      },
    },
  );
  assert.deepEqual(
    result.answers.map((answer) => answer.role),
    ["conselheiro", "critico", "construtor"],
  );
  assert.equal(result.critiques.length, 3);
  assert.ok(prompts.filter((item) => item.prompt.includes("Critique as respostas")).every((item) => item.prompt.includes("Resposta 1")));
});

test("battle requires two distinct providers and uses the same role", async () => {
  await assert.rejects(
    runCouncil(configWith({ groq: fakeProvider("groq") }), {
      mode: "battle",
      skillId: "geral",
      prompt: "Teste",
    }),
    (error) => error.code === "battle_needs_two",
  );
  const result = await runCouncil(
    configWith({ groq: fakeProvider("groq"), gemini: fakeProvider("gemini") }),
    { mode: "battle", skillId: "geral", prompt: "Teste" },
    {
      callProvider: async (provider, { role }) => ({
        providerId: provider.id,
        providerName: provider.name,
        model: provider.model,
        role,
        text: "ok",
        latencyMs: 1,
        demo: false,
      }),
    },
  );
  assert.deepEqual(result.answers.map((answer) => answer.role), ["conselheiro", "conselheiro"]);
  assert.notEqual(result.answers[0].providerId, result.answers[1].providerId);
});

test("judge falls back to another provider before the emergency verdict", async () => {
  const result = await runCouncil(
    configWith({ groq: fakeProvider("groq"), gemini: fakeProvider("gemini") }),
    { mode: "council", skillId: "geral", prompt: "Teste" },
    {
      callProvider: async (provider, { role }) => {
        if (role === "juiz" && provider.id === "groq") throw new Error("falhou");
        return {
          providerId: provider.id,
          providerName: provider.name,
          model: provider.model,
          role,
          text: role === "juiz" ? "veredito real" : "ok",
          latencyMs: 1,
          demo: false,
        };
      },
    },
  );
  assert.equal(result.verdict.text, "veredito real");
  assert.equal(result.verdict.providerId, "gemini");
});

test("explicit selection with no configured provider does not activate all", async () => {
  await assert.rejects(
    runCouncil(getConfig({}), {
      mode: "quick",
      skillId: "geral",
      prompt: "Teste",
      providerIds: ["nvidia"],
    }),
    (error) => error.code === "no_provider_selected",
  );
});

test("truncated provider answers are marked", async () => {
  const provider = fakeProvider("groq", "Groq");
  const result = await callProvider(
    provider,
    { system: "s", prompt: "p", role: "resposta" },
    {
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        json: async () => ({
          choices: [{ finish_reason: "length", message: { content: "texto parcial" } }],
        }),
      }),
    },
  );
  assert.ok(result.text.includes("cortada pelo limite"));
});
