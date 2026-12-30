import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="desambiguar",categoria="intencao",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:intencao:desambiguar",[]);h.push(registro);salvar("kai:intencao:desambiguar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"desambiguar: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:intencao:desambiguar",[])}
