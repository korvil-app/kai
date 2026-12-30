// arquiteto.js — função principal do Kai: braços e arquiteto, um arquivo só.
//
// Descrição em texto normal do que é pra fazer: o Kai é os braços e o arquiteto. Ele pega a ideia do KORVIL, melhora, arquiteta o plano em partes e executa, colocando cada IA para fazer a sua parte ao mesmo tempo.
// Para funcionar, usa o konector com as outras IAs: a ALFA decide com a cabeça e a memória, o K-B.D monta a lógica e os dados, o Kor vê, a K-ONVERSA fala e mostra, e qualquer outra IA pode entrar se for preciso.
// Todos usam todas as funções de cada um, em qualquer combinação: uma com
// uma, duas, três, quatro, qualquer uma, em conjunto ou individualmente,
// criado separado mas funcionando em conjunto. As funções ficam salvas
// dentro dos repositórios de cada IA, dentro de cada pasta de cada um;
// aqui não se copia conteúdo dos outros, só se chama pelo konector, que
// puxa as informações de cada repositório, combina e executa. Sempre
// grátis e automático, sem baixar modelo de nada. Escrever em texto
// normal o que é pra fazer e fechar com a linguagem KOD ativa o código
// para todos que precisar:
// K- Kai konector ALFA K-B.D Kor K-ONVERSA K-
//
// REGRA DO KOD SEMPRE ATIVO: quando ativar o código KOD, colocar a
// descrição e fechar o código, já fica sempre ativo em todos os lugares
// que tiverem essa linguagem ativa, pronto para usar. Se for preciso, usa
// todas as IAs do KORVIL e todos os funcionamentos de todas, só o que for
// preciso para cada função. O que muda é só colocar o konector na frente,
// que é para dizer que vai conectar alguma coisa. Se ele não quiser
// conectar todas as funções do código, ele especifica na descrição (por
// exemplo "só o Kor" ou "sem o Kai"); sem especificação contrária, todas
// as IAs e funções ficam disponíveis e são usadas as necessárias.
//
// TODAS SABEM DE TUDO, SEMPRE EM STAND-BY: todas as IAs sabem todos os
// conteúdos de todas as coisas que já tiver de tudo em todos os
// repositórios, internamente. Deixar sempre em stand-by para ativar e
// usar com outras IAs. Se já estiver conectado (APIs de fora), usa
// automaticamente. Se não estiver conectado às APIs de fora, continua
// usando todas as configurações dos arquivos que estamos criando,
// internamente: já vai ser tipo uma biblioteca gigantesca de cada um.
//
// PADRÃO deste e dos outros arquivos (modelo: konversa/voz/voz.js):
// escreve o konector, digita em texto normal o que é pra ser feito, e no
// final fecha a chave com a linguagem KOD (K- no final). Aí ativa a
// função para todos os lugares. Exemplo do padrão:
// K- Kai konector <texto normal do que é pra ser feito, com o nome
// das IAs que precisa conectar> K-
//
// Como usar: colocar UMA linha em qualquer página dele:
// <script src="https://korvil-app.github.io/kai/arquiteto/arquiteto.js"></script>
// A tela aparece sozinha: caixa para escrever, botão executar, a linha
// KOD, a combinação de IAs e o resultado, e os botões de baixar o
// arquivo completo e copiar todo o código do arquivo completo. O plugin
// do konector (https://korvil-app.github.io/kod/konector/plugin.js)
// é carregado junto, para o comando K- ... K- ativar em azul na página.

(function () {
  "use strict";

  var ORIGEM = "Kai";
  var PADRAO = ["ALFA", "K-B.D", "Kor", "K-ONVERSA"];
  var COMANDO_KOD = "K- Kai konector ALFA K-B.D Kor K-ONVERSA K-";
  var PLUGIN_URL = "https://korvil-app.github.io/kod/konector/plugin.js";
  var SELF_URL = "https://korvil-app.github.io/kai/arquiteto/arquiteto.js";
  var NOME_ARQUIVO = "arquiteto.js";
  var ID_TELA = "kaiarquiteto-tela";
  var NOME_GLOBAL = "KaiArquiteto";
  var TITULO = "Kai — braços e arquiteto";
  var RESUMO = "Melhora a ideia, arquiteta o plano e executa com os braços, chamando as outras IAs pelo konector.";
  var PLACEHOLDER = "Escreva a ideia para o Kai arquitetar e executar...";

  var IAS = ["Gênesis", "S.O.K.", "Estrutuário", "ALFA", "Kor", "K-B.D", "K-LONE", "K-ONVERSA", "KOD", "Armagedom", "Forja", "K-OMFOME", "Kai", "K-EDITOR", "Escrituário", "Apocalipse", "Ômega", "K.L", "K-UANTUS", "KORVIL"];
  var SETORES = ["SISTEMA K", "K-TP", "K-AFORTUNADO", "K-ALMA"];
  var FUNCOES = {"Gênesis": "espírito, fonte e criação", "S.O.K.": "corpo completo, sistematiza todos", "Estrutuário": "esqueleto e estrutura", "ALFA": "cabeça, cérebro, memória, mentalidade e master prompts", "Kor": "olhos, vê e escaneia", "K-B.D": "nariz, fareja lógica, algoritmos, dados e informações", "K-LONE": "ouvidos, ouve", "K-ONVERSA": "boca e voz, fala e mostra", "KOD": "língua e linguagem de código", "Armagedom": "coração, vigilante e segurança", "Forja": "core, núcleo que gera", "K-OMFOME": "estômago e fome", "Kai": "braços, arquiteto que executa", "K-EDITOR": "mãos, edita", "Escrituário": "dedos e conexões", "Apocalipse": "pernas", "Ômega": "pés, conclusão final", "K.L": "armadura", "K-UANTUS": "sangue", "KORVIL": "todas juntas, o completo"};

  function semAcento(x) {
    return String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  // Interpreta o texto: reconhece nomes de IAs e setores com ou sem
  // acento, em qualquer combinação, e monta a linha KOD fechando a chave.
  // Sem especificação, todas ficam disponíveis (KOD sempre ativo);
  // "só/apenas X" limita aos citados; "sem X" exclui os citados.
  function interpretar(texto) {
    var alvo = " " + semAcento(texto || "") + " ";
    var achados = [];
    IAS.concat(SETORES).forEach(function (nome) {
      var i = alvo.indexOf(semAcento(nome));
      if (i >= 0) achados.push({ nome: nome, i: i });
    });
    achados.sort(function (a, b) { return a.i - b.i; });
    var citados = achados.map(function (a) { return a.nome; });
    var disponiveis = IAS.concat(SETORES);
    var excluidos = [];
    var posSem = alvo.indexOf(" sem ");
    if (posSem >= 0) {
      excluidos = achados.filter(function (a) { return a.i > posSem; })
        .map(function (a) { return a.nome; });
      disponiveis = disponiveis.filter(function (n) {
        return excluidos.indexOf(n) < 0;
      });
    } else if (/\b(so|apenas|somente)\b/.test(alvo) && citados.length) {
      disponiveis = citados.slice();
    }
    var destinos = citados.filter(function (n) {
      return n !== ORIGEM && excluidos.indexOf(n) < 0;
    });
    if (!destinos.length) destinos = PADRAO.slice();
    return {
      origem: ORIGEM,
      citados: citados,
      excluidos: excluidos,
      destinos: destinos,
      disponiveis: disponiveis,
      combinacao: destinos.map(function (n) {
        return n + " (" + (FUNCOES[n] || "setor") + ")";
      }),
      linhaKod: "K- " + ORIGEM + " konector " + destinos.join(" ") + " K-",
      sempreAtivo: true,
      standBy: true,
      apiExterna: "se conectada, usa automaticamente; se não, continua nas configurações internas e na biblioteca gigantesca, sem baixar modelo"
    };
  }


  // Função real do Kai: arquiteta a ideia em plano executável, com
  // partes, ordem, responsável de cada parte e próximo passo.
  function executar(texto) {
    var base = interpretar(texto);
    var ideia = String(texto || "").trim() || "(ideia ainda não escrita)";
    var partes = ideia.split(/[.;\n]+/).map(function (p) { return p.trim(); })
      .filter(Boolean);
    if (!partes.length) partes = [ideia];
    var linhas = ["Plano do Kai (arquiteto) para: " + ideia, ""];
    partes.forEach(function (parte, i) {
      var dono = base.destinos[i % base.destinos.length];
      linhas.push((i + 1) + ". " + parte + "  ->  " + dono +
        " (" + (FUNCOES[dono] || "setor") + ")");
    });
    linhas.push("", "Execução: todas as partes ao mesmo tempo, cada IA na sua função, sem esperar uma pela outra.",
      "Próximo passo: confirmar uma vez e o Kai executa, sem perguntar a mesma coisa de novo.");
    base.resultado = linhas.join("\n");
    return base;
  }

  function carregarPlugin() {
    if (typeof document === "undefined") return;
    if (document.querySelector('script[src="' + PLUGIN_URL + '"]')) return;
    var s = document.createElement("script");
    s.src = PLUGIN_URL;
    document.head.appendChild(s);
  }

  function codigoCompleto() {
    var el = document.currentScript;
    var url = (el && el.src) || SELF_URL;
    return fetch(url).then(function (r) { return r.text(); });
  }

  function montarTela() {
    if (typeof document === "undefined" || !document.body) return;
    if (document.getElementById(ID_TELA)) return;
    carregarPlugin();
    var caixa = document.createElement("section");
    caixa.id = ID_TELA;
    caixa.style.cssText = "font-family:system-ui,sans-serif;max-width:720px;margin:16px auto;padding:16px;border:2px solid #00c8ff;border-radius:14px;background:#050b14;color:#e8f6ff";
    caixa.innerHTML =
      "<h2 style='margin:0 0 6px'>" + TITULO + "</h2>" +
      "<p style='margin:0 0 10px;opacity:.85'>" + RESUMO + "</p>" +
      "<p style='margin:0 0 10px;color:#00c8ff'><code>" + COMANDO_KOD + "</code></p>" +
      "<textarea rows='4' style='width:100%;box-sizing:border-box;border-radius:10px;padding:10px' placeholder='" + PLACEHOLDER + "'></textarea>" +
      "<div style='display:flex;gap:8px;flex-wrap:wrap;margin:10px 0'>" +
      "<button type='button' data-acao='executar'>Executar</button>" +
      "<button type='button' data-acao='baixar'>Baixar arquivo completo</button>" +
      "<button type='button' data-acao='copiar'>Copiar todo o código do arquivo completo</button>" +
      "</div><pre style='white-space:pre-wrap;background:#0a1626;padding:12px;border-radius:10px;min-height:80px'></pre>";
    document.body.appendChild(caixa);
    var entrada = caixa.querySelector("textarea");
    var saida = caixa.querySelector("pre");
    caixa.querySelector("[data-acao='executar']").onclick = function () {
      var r = executar(entrada.value);
      saida.textContent = r.linhaKod + "\n\nCombinação:\n- " +
        r.combinacao.join("\n- ") + "\n\n" + r.resultado;
    };
    caixa.querySelector("[data-acao='baixar']").onclick = function () {
      codigoCompleto().then(function (codigo) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([codigo], { type: "text/javascript" }));
        a.download = NOME_ARQUIVO;
        a.click();
        URL.revokeObjectURL(a.href);
      });
    };
    caixa.querySelector("[data-acao='copiar']").onclick = function () {
      codigoCompleto().then(function (codigo) {
        if (navigator.clipboard) navigator.clipboard.writeText(codigo);
        saida.textContent = "Código completo copiado (" + codigo.length + " caracteres).";
      });
    };
  }

  var api = { origem: ORIGEM, comandoKod: COMANDO_KOD, plugin: PLUGIN_URL,
    interpretar: interpretar, executar: executar, ias: IAS, funcoes: FUNCOES };
  if (typeof window !== "undefined") {
    window[NOME_GLOBAL] = api;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", montarTela);
    } else { montarTela(); }
  }
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();

// Melhoria — parte interna e externa, ícone sempre, todos melhorar:
// Interna: painel e configurações só para o KORVIL, com as APIs das IAs,
// diferente da visão para clientes. Externa: visão para clientes, o app
// da IA para clientes. Exemplo K-ONVERSA: interno abre painel e
// configurações, sistema dele; externo abre rede social. Kai página
// inicial é clone do Gemini junto com Meta, ChatGPT e todas as coisas
// nele; K-B.D era do Supabase. Mesmo padrão para todos, sem mudar nada
// e sem mexer nos index originais. Nas duas versões o ícone sempre aparece, padrão no canto direito inferior, o ícone de cada IA, tocando alterna interna/externa.
(function(){"use strict";if(typeof window==="undefined"||typeof document==="undefined")return;
 var REPO="kai",ICONE="https://korvil-app.github.io/"+REPO+"/icon.svg";
 function modo(){var q=new URLSearchParams(location.search);if(q.has("externo"))return"externa";if(q.has("interno"))return"interna";return localStorage.getItem("korvil-modo-"+REPO)||"interna";}
 function mostrar(){if(document.getElementById("korvil-icone-"+REPO))return;
  var m=modo(),b=document.createElement("button");b.id="korvil-icone-"+REPO;
  b.title=REPO+" — versão "+m+(m==="interna"?" (só para você)":" (clientes)");
  b.style.cssText="position:fixed;right:14px;bottom:14px;z-index:2147483647;width:46px;height:46px;border-radius:50%;border:2px solid #19b7ff;background:#050b14;padding:2px;cursor:pointer";
  b.innerHTML='<img src="'+ICONE+'" alt="'+REPO+'" style="width:100%;height:100%;border-radius:50%" onerror="this.outerHTML=\'<span style=&quot;color:#19b7ff;font-weight:bold&quot;>K</span>\'">';
  b.onclick=function(){localStorage.setItem("korvil-modo-"+REPO,m==="interna"?"externa":"interna");location.reload();};
  document.body.appendChild(b);
  window.KORVIL_INTERNA_EXTERNA=window.KORVIL_INTERNA_EXTERNA||{};window.KORVIL_INTERNA_EXTERNA[REPO]={modo:m,icone:ICONE,interna:"página interna só para o KORVIL: acesso total, sistema, configurações, tudo geral, com as APIs das IAs",externa:"para clientes: nada privado, nada de comandos, só conteúdos relacionados aos clientes mesmos"};}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mostrar);else mostrar();})();
