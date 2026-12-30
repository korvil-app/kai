import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="quebrar-tarefa",categoria="pensamento",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:pensamento:quebrar-tarefa",[]);h.push(registro);salvar("kai:pensamento:quebrar-tarefa",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"quebrar tarefa: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:pensamento:quebrar-tarefa",[])}
