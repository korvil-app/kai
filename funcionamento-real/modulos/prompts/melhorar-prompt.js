import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="melhorar-prompt",categoria="prompts",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:prompts:melhorar-prompt",[]);h.push(registro);salvar("kai:prompts:melhorar-prompt",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"melhorar prompt: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:prompts:melhorar-prompt",[])}
