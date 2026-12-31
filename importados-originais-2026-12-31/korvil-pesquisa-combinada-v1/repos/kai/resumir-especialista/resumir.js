// Kai — dono do pensamento/texto. Resume como especialista, com palavras próprias.
export function montarPrompt(assunto, fontes, nicho = 'geral') {
  return 'Explique como especialista e professor de ' + nicho + ', simples e direto, sem copiar as fontes. Assunto: ' + assunto + '. Fontes: ' + fontes.map(f => f.titulo + ' (' + f.url + '): ' + (f.resumo || f.texto || '').slice(0, 600)).join(' | ');
}
export async function resumir(assunto, fontes, config = {}) {
  if (config.iaEndpoint) {
    const r = await fetch(config.iaEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: montarPrompt(assunto, fontes, config.nicho) }) });
    if (r.ok) { const d = await r.json(); return d.resposta || d.texto || ''; }
  }
  // Sem API ligada: resumo extrativo honesto a partir das fontes achadas.
  const partes = fontes.filter(f => f.resumo || f.texto).slice(0, 3).map(f => (f.resumo || f.texto).trim());
  if (!partes.length) return 'Não achei fonte boa para resumir "' + assunto + '" ainda. Ligue a busca geral ou tente outro termo.';
  return 'Sobre ' + assunto + ': ' + partes.join(' ');
}
