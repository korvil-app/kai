import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="passar-para-omega",categoria="combinacao",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:combinacao:passar-para-omega",[]);h.push(registro);salvar("kai:combinacao:passar-para-omega",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"passar para omega: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:combinacao:passar-para-omega",[])}
