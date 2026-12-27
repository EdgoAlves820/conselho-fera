# Conselho Fera

**Várias IAs, um veredito.**

Conselho Fera é um orquestrador local de múltiplas IAs criado por DevFeraBoy. Ele coloca provedores diferentes para responder à mesma tarefa, comparar pontos de vista e entregar uma decisão final com um juiz.

O Conselho funciona sem chave no modo **Demo local** e foi desenhado para usar primeiro opções gratuitas ou locais:

- Google Gemini — plano gratuito com limites
- Groq — plano gratuito com limites
- OpenRouter — modelos gratuitos com cota
- Cloudflare Workers AI — 10.000 Neurons grátis por dia (token + ID da conta)
- SambaNova — modelos em prévia; a documentação cita nível gratuito, mas contas novas podem exigir pagamento e créditos
- NVIDIA NIM — chave grátis para teste e avaliação, não para produção
- Ollama — modelos abertos rodando no seu PC
- Arena — adaptador previsto, aguardando configuração oficial da conta
- Provedor personalizado compatível com OpenAI — opcional, com sua própria chave

> Grátis não significa ilimitado. Cotas, modelos e condições podem mudar. O Conselho mostra falhas e limites em vez de escondê-los.

## Modos

- **Conselho:** até seis papéis respondem (conselheiro, crítico, construtor, arquiteto, revisor e estrategista); um juiz sintetiza.
- **Batalha:** duas respostas A/B para comparar e votar antes de revelar a identidade na tela.
- **Código:** arquiteto, programador e revisor trabalham em papéis separados.
- **Rápido:** uma resposta com fallback automático para outro provedor configurado.
- **Rodada de crítica opcional:** conselheiros criticam as outras respostas antes do veredito. Usa mais cota.

As skills especialistas incluídas cobrem sites premium, revisão de código, segurança, QA visual, prospecção verificada, lançamento público e entrega Windows.

## Rodar no Windows

Pré-requisito: Node.js 18 ou mais novo.

1. Extraia o ZIP.
2. Dê dois cliques em `iniciar.bat`.
3. Abra `http://127.0.0.1:8787` se o navegador não abrir sozinho.

Na primeira execução, o inicializador cria `.env` a partir de `.env.example`. Sem chaves, somente a Demo local fica ativa.

## Configurar IAs reais

Edite o arquivo `.env` e preencha apenas os provedores que for usar:

```dotenv
GEMINI_API_KEY=
GROQ_API_KEY=
OPENROUTER_API_KEY=
CLOUDFLARE_API_TOKEN=
CLOUDFLARE_ACCOUNT_ID=
SAMBANOVA_API_KEY=
NVIDIA_API_KEY=
OLLAMA_MODEL=
```

Depois feche e abra o servidor novamente.

Se um provedor mostrar `provedor inacessível (SELF_SIGNED_CERT_IN_CHAIN)`, algum antivírus ou filtro de rede está inspecionando o HTTPS e reassinando o tráfego com um certificado instalado no Windows. O `iniciar.bat` já pede ao Node para confiar também nos certificados do Windows (`--use-system-ca`, Node 22.15 ou mais novo) sem desligar a verificação. Se o erro continuar, atualize o Node.js para uma versão atual e tente de novo; nunca desative a verificação de certificados.

Regras de segurança:

- Nunca cole chaves no navegador, em prints ou em conversas.
- Nunca envie `.env` para o GitHub.
- O servidor escuta em `127.0.0.1` por padrão.
- A interface recebe apenas nome, modelo e estado “configurado/não configurado” — nunca a chave.
- Não exponha este servidor diretamente na internet usando suas chaves pessoais. Para uso público, cada usuário deve usar as próprias chaves ou o sistema precisa de autenticação, limites e proteção contra abuso.

## Arena

A Arena já está prevista na interface e na arquitetura como adaptador opcional compatível com OpenAI. Para ativar, confirme primeiro na sua conta Arena:

1. se o acesso oficial de API está liberado;
2. qual é a URL base correta;
3. qual modelo pode ser chamado;
4. quantos créditos existem;
5. quais são os limites e termos.

Só depois preencha:

```dotenv
ARENA_API_KEY=
ARENA_BASE_URL=
ARENA_MODEL=
```

Não automatize a conta logada no site nem tente contornar limites. A integração correta é pela API oficial, se estiver disponível para a conta.

## Rodar manualmente

```bash
npm start
```

Testes:

```bash
npm test
npm run check
```

Não há dependências externas para instalar.

## Histórico e privacidade

- O histórico fica no `localStorage` do navegador, neste computador.
- É possível exportar, importar e apagar.

## Exportações em pasta própria

Ao clicar em **Salvar .md** (resultado) ou **Exportar** (histórico), o arquivo é gravado pelo servidor local numa pasta própria, criada automaticamente — não vai para a pasta Downloads:

- **Windows:** `%USERPROFILE%\Documents\DevFeraBoy\Conselho-Fera` (Documentos → DevFeraBoy → Conselho-Fera)
- **Linux/macOS:** `~/Documents/DevFeraBoy/Conselho-Fera`

Detalhes:

- O resultado é salvo como `conselho-fera-resultado.md` e o histórico como `conselho-fera-historico.json`. Só `.md` e `.json` são aceitos pelo servidor.
- A tela mostra o caminho completo onde o arquivo foi salvo.
- Se já existir um arquivo com o mesmo nome, nada é sobrescrito: o novo ganha sufixo `(1)`, `(2)` e assim por diante.
- Se o servidor local não conseguir gravar (por exemplo, sem permissão na pasta), o navegador baixa o arquivo do jeito antigo, para a pasta Downloads, e a tela avisa que foi esse o caminho usado.
- Prompts enviados a provedores externos seguem as regras de privacidade e retenção de cada provedor.
- No plano gratuito de alguns provedores, o conteúdo pode ser usado para melhorar produtos. Não envie senhas, documentos pessoais, dados de clientes ou informações confidenciais sem verificar as condições do provedor.
- A Demo local não envia a tarefa para uma IA externa.

## Estrutura

```text
conselho-fera/
├── server.mjs
├── iniciar.bat
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   ├── config.mjs
│   ├── providers.mjs
│   ├── orchestrator.mjs
│   └── skills.mjs
└── test/
```

## Limites honestos

- Não junta “todas as IAs do mundo” nem promete uso ilimitado.
- ChatGPT e Claude não entram como gratuitos por padrão; podem entrar depois por chave própria ou por um gateway oficial configurado.
- A Batalha esconde nomes apenas na interface; não é uma votação científica cega.
- Respostas de IA podem errar. Confira decisões importantes, preços, leis, saúde, segurança e código antes de agir.
- Testado com chaves reais do dono em 27/12/2026: Gemini, Groq, OpenRouter, Cloudflare e NVIDIA responderam juntos no modo Conselho. SambaNova ficou de fora porque contas novas passaram a exigir pagamento; Arena segue como adaptador previsto, sem teste.

## English summary

Conselho Fera is a local multi-AI orchestrator. It runs in a transparent demo mode without keys and can connect free-tier or local providers through a server-side `.env` file. Council, Battle, Code and Quick modes include role-based prompts, fallback, optional critique rounds, local history and a planned Arena adapter. Exports (.md result, .json history) are saved by the local server into a dedicated folder — `%USERPROFILE%\Documents\DevFeraBoy\Conselho-Fera` on Windows, `~/Documents/DevFeraBoy/Conselho-Fera` on Linux/macOS — never overwriting existing files (duplicates get a `(1)`, `(2)` suffix); if saving fails, the browser falls back to a regular download into Downloads and the screen says so. Free tiers are limited and can change; API keys must never be exposed in the browser or committed to Git.

## Licença

MIT.
