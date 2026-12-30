import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="entender-pedido",categoria="pensamento",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:pensamento:entender-pedido",[]);h.push(registro);salvar("kai:pensamento:entender-pedido",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"entender pedido: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:pensamento:entender-pedido",[])}
