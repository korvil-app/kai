// Biblioteca Kai / K-A.I — funções reais e comandos combinados, sem duplicar nicho.
export const IA = {
  "repo": "kai",
  "nome": "Kai / K-A.I",
  "nicho": "pensamento, texto e ideias",
  "funcoes": [
    "Chat inteligente com memória da conversa",
    "Projetos e pastas de conversa",
    "Canvas de texto editável",
    "Raciocínio passo a passo",
    "Prompt Master personalizado",
    "Modo estudo com perguntas e quiz",
    "Resumo e reescrita de textos",
    "Ideias, nomes e conceitos",
    "Planejamento de tarefas",
    "Chamar a IA dona de cada função"
  ]
};
export function pedirPesquisa(assunto) { return { comando: "pesquisa-combinada", de: "kai", nicho: "pensamento, texto e ideias", assunto }; }
export async function executar(comando, dados = {}, config = {}) {
  if (!config.endpoint) return { ok: false, motivo: "pronto para conectar: ligue o endpoint da IA/servidor", comando, dados };
  const r = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ia: "kai", comando, dados }) });
  return { ok: r.ok, status: r.status, resultado: r.ok ? await r.json() : null };
}
