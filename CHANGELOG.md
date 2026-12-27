# Changelog

## v1.0.0 — 2026-12-27

Primeira versão pública do Conselho Fera: orquestrador local de múltiplas IAs.

- Modos Conselho (até seis papéis + juiz), Batalha, Código e Rápido com fallback.
- Provedores gratuitos testados com chaves reais: Gemini, Groq, OpenRouter,
  Cloudflare Workers AI e NVIDIA NIM. Ollama local, SambaNova, Arena e provedor
  personalizado compatível com OpenAI são opcionais.
- Chaves somente no arquivo `.env` do servidor local; a tela nunca as recebe.
- Servidor local protegido: só aceita pedidos locais em JSON.
- Exportações `.md`/`.json` em pasta própria em Documentos, sem sobrescrever.
- Interface PT/EN, tema claro/escuro, histórico local no navegador.
- Zero dependências externas. Licença MIT.
