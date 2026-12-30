import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="testar-prompt",categoria="prompts",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:prompts:testar-prompt",[]);h.push(registro);salvar("kai:prompts:testar-prompt",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"testar prompt: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:prompts:testar-prompt",[])}
