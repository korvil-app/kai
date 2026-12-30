import {REPOS} from "./nucleo.js";
export const dona="K-A.I";
export function conectarTudo(){return REPOS.map(r=>({repo:"korvil-app/"+r,url:"https://korvil-app.github.io/"+r+"/funcionamento-real/"}))}
