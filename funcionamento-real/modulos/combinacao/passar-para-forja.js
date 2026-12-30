import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="passar-para-forja",categoria="combinacao",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:combinacao:passar-para-forja",[]);h.push(registro);salvar("kai:combinacao:passar-para-forja",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"passar para forja: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:combinacao:passar-para-forja",[])}
