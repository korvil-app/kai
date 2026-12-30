import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="guardar-prompt",categoria="prompts",dona="K-A.I";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kai:prompts:guardar-prompt",[]);h.push(registro);salvar("kai:prompts:guardar-prompt",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"guardar prompt: "+(texto||"pronto"),registro}}
export function historico(){return ler("kai:prompts:guardar-prompt",[])}
