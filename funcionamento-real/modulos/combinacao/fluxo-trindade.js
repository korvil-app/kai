import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="fluxo-trindade",categoria="combinacao",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:combinacao:fluxo-trindade",[]);h.push(registro);salvar("kai:combinacao:fluxo-trindade",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"fluxo trindade: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:combinacao:fluxo-trindade",[])}
