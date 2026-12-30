import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="montar-plano",categoria="pensamento",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:pensamento:montar-plano",[]);h.push(registro);salvar("kai:pensamento:montar-plano",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"montar plano: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:pensamento:montar-plano",[])}
