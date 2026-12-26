// Cérebro do K-A.I — foco: ideias e arquitetura de projetos
const FOCO = "ideias e arquitetura de projetos";
const COMANDOS = ["criar ideia", "arquitetar projeto", "melhorar ideia"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};
