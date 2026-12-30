import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="confirmar-entendimento",categoria="intencao",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:intencao:confirmar-entendimento",[]);h.push(registro);salvar("kai:intencao:confirmar-entendimento",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"confirmar entendimento: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:intencao:confirmar-entendimento",[])}
