import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="voltar-para-alfa",categoria="combinacao",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:combinacao:voltar-para-alfa",[]);h.push(registro);salvar("kai:combinacao:voltar-para-alfa",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"voltar para alfa: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:combinacao:voltar-para-alfa",[])}
