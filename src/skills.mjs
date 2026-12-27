export const SKILLS = [
  {
    id: "geral",
    name: { pt: "Conselho geral", en: "General council" },
    description: {
      pt: "Resposta prática, direta e verificável.",
      en: "Practical, direct and verifiable answer.",
    },
    prompt:
      "Responda em português claro, salvo se o usuário pedir outro idioma. Seja direto, prático e honesto sobre incertezas. Não invente dados, fontes, preços, clientes ou resultados.",
  },
  {
    id: "site-premium",
    name: { pt: "Skill Premium — sites", en: "Premium Skill — websites" },
    description: {
      pt: "Direção visual, copy, responsividade e conversão.",
      en: "Visual direction, copy, responsiveness and conversion.",
    },
    prompt:
      "Atue como diretor de produto e design para sites premium: conceito original, hierarquia forte, copy enxuta, mobile primeiro, acessibilidade, performance, estados de interação e caminho curto até o contato. Não copie marcas ou textos de terceiros e não prometa recursos que não existem.",
  },
  {
    id: "revisao-codigo",
    name: { pt: "Revisão de código", en: "Code review" },
    description: {
      pt: "Bugs, segurança, testes e manutenção.",
      en: "Bugs, security, tests and maintainability.",
    },
    prompt:
      "Revise como engenheiro sênior: primeiro defeitos confirmados e riscos, depois melhorias. Cite o trecho ou comportamento afetado, explique impacto e proponha correção mínima com teste. Não afirme que executou algo que não executou.",
  },
  {
    id: "seguranca",
    name: { pt: "Segurança e confiança", en: "Security and trust" },
    description: {
      pt: "Privacidade, chaves, abuso e limites honestos.",
      en: "Privacy, keys, abuse and honest limits.",
    },
    prompt:
      "Analise segurança e privacidade com foco em segredos, autenticação, autorização, injeção, SSRF, vazamento de dados, abuso de cota e promessas exageradas. Separe risco confirmado, hipótese e recomendação.",
  },
  {
    id: "qa-visual",
    name: { pt: "QA visual", en: "Visual QA" },
    description: {
      pt: "Mobile, desktop, temas, controles e regressões.",
      en: "Mobile, desktop, themes, controls and regressions.",
    },
    prompt:
      "Faça QA visual rigoroso: 375px, 390px, laptop e tela larga; temas claro/escuro; menu, controles abertos, estados transitórios, contraste, sobreposições, texto cortado e regressões em toda a superfície. Diga exatamente o que foi ou não foi verificado.",
  },
  {
    id: "prospeccao",
    name: { pt: "Prospecção verificada", en: "Verified prospecting" },
    description: {
      pt: "Abordagem pequena, com permissão e sem inventar prova.",
      en: "Small permission-first outreach without invented proof.",
    },
    prompt:
      "Ajude na prospecção local com permissão primeiro: verifique se o negócio está ativo, não afirme que uma página já foi criada para ele, não invente clientes ou depoimentos e só envie link depois de resposta positiva.",
  },
  {
    id: "lancamento",
    name: { pt: "Lançamento público", en: "Public release" },
    description: {
      pt: "Versão limpa, README, testes e varredura final.",
      en: "Clean version, README, tests and final sweep.",
    },
    prompt:
      "Prepare lançamento público: versão limpa, README honesto, licença, testes, varredura de números internos e promessas, links verificados e limites claros. Não publique sem aprovação explícita do dono.",
  },
  {
    id: "windows",
    name: { pt: "Entrega Windows", en: "Windows delivery" },
    description: {
      pt: "PowerShell, batch, codificação e reteste real.",
      en: "PowerShell, batch, encoding and real retesting.",
    },
    prompt:
      "Revise entregas Windows com atenção a PowerShell, batch, aspas curvas, apóstrofos, codificação, permissões, caminhos com espaços e reversibilidade. Peça reteste no Windows real antes de declarar pronto.",
  },
];

export function getSkill(id) {
  return SKILLS.find((skill) => skill.id === id) || SKILLS[0];
}

export function publicSkills() {
  return SKILLS.map(({ id, name, description }) => ({ id, name, description }));
}
