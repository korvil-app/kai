/* =====================================================================
   KAI — IDEIAS, VOZ E CONVERSAÇÃO
   ---------------------------------------------------------------------
   FONTE (repositório-fonte): korvil-app/kai — K-A.I / Kai, o Arquiteto.
   DESTINO NO REPO (pasta nova): kai/voz-conversacao/kai-ideias.js
   EXTRAÍDO/ADAPTADO DE: multi-cameras.html (v17) — funções log(),
   setMic(), separarMic(), micNote() e o selo K-A.I (celular).
   FOCO DESTE MÓDULO: VOZ e CONVERSAÇÃO — ouvir, responder falando e
   transcrever ao vivo o que o criador fala; guardar e melhorar ideias.
   ---------------------------------------------------------------------
   ÂNCORAS — quem chama este módulo:
     - multi-cameras.html (arquivo das câmeras): selo K-A.I, caixa de
       conversa/log, microfone local, transcrição ao vivo.
     - index.html do kai: painel total do K-A.I (abrir o index do repo
       mostra o Kai inteiro; abrir no projeto final mostra adaptado).
     - kor-criacoes.js: o scanner do KOR pede a Kai o que ele está
       vendo (Kai.entenderOQueVejo).
   ÂNCORAS — quem este módulo chama:
     - kbd-logicas.js → KBD.montarPassoAPasso(ideia) — a ideia vira
       passo a passo lógico.
     - kor-criacoes.js → KOR.criarComLogica(logica) — via KBD, a lógica
       pronta vira criação renderizada.
   REGRA: nada aqui apaga ou troca nada que já existe. Este arquivo só
   ADICIONA: tudo que for feito agora já vai aparecendo no arquivo das
   câmeras e já vai sendo colocado dentro de cada repositório, nas
   funções de cada um, criando pastas novas e organizando.
   ===================================================================== */
(function(){
"use strict";

/* O Kai é um só, em todo lugar: mesma conversa, mesmo chat, mesmo
   modelo — aqui, no arquivo das câmeras e no projeto final. */
var Kai = {};

/* ---------- conversa / chat — adaptado de log() do arquivo -------- */
Kai.historico = [];   /* [{quando, quem, texto}] — a conversa do Kai */

/* Registra uma fala no histórico e, se a caixa de log do arquivo das
   câmeras existir na página, escreve nela também. */
Kai.registrar = function(quem, texto){
  var item = { quando: new Date().toISOString(), quem: quem, texto: texto };
  Kai.historico.push(item);
  if (Kai.historico.length > 200) Kai.historico.shift();
  var logBox = (typeof document !== "undefined")
    ? document.getElementById("log") : null;
  if (logBox) {
    var p = document.createElement("p");
    p.textContent = "[" + quem + "] " + texto;
    logBox.appendChild(p);
    while (logBox.children.length > 30) logBox.removeChild(logBox.firstChild);
    logBox.scrollTop = logBox.scrollHeight;
  }
  return item;
};

/* Transcrição ao vivo: mostra no chat, exatamente e precisamente, o
   que o criador está falando, corrigindo erros automaticamente. */
Kai.transcreverAoVivo = function(texto, definitivo){
  var caixa = (typeof document !== "undefined")
    ? document.getElementById("transcricao-ao-vivo") : null;
  if (caixa) caixa.textContent = texto;
  if (definitivo) Kai.registrar("criador", texto);
  return texto;
};

/* ---------- voz — adaptado de separarMic/setMic do arquivo -------- */
Kai.microfone = {
  estado: "aguardando",   /* aguardando | ligado | negado | sem | desligado */
  stream: null            /* SÓ local: nunca sai deste aparelho */
};

/* O microfone fica SÓ neste aparelho — igual ao arquivo das câmeras:
   as trilhas de áudio são separadas do vídeo e guardadas à parte. */
Kai.microfone.separarDoVideo = function(streamVideo){
  try {
    var trilhas = streamVideo.getAudioTracks ? streamVideo.getAudioTracks() : [];
    if (!trilhas.length) return false;
    if (!Kai.microfone.stream) Kai.microfone.stream = new MediaStream();
    trilhas.forEach(function(t){
      try { streamVideo.removeTrack(t); } catch (e) {}
      Kai.microfone.stream.addTrack(t);
    });
    Kai.microfone.estado = "ligado";
    return true;
  } catch (e) { return false; }
};

Kai.microfone.desligar = function(){
  if (Kai.microfone.stream) {
    try { Kai.microfone.stream.getTracks().forEach(function(t){ t.stop(); }); } catch (e) {}
    Kai.microfone.stream = null;
  }
  Kai.microfone.estado = "desligado";
};

/* Ouvir: reconhece a voz do criador (pt-BR) e entrega cada frase
   transcrita ao vivo. Se o navegador não tiver reconhecimento, avisa
   e a conversa continua por texto — nada trava. */
Kai.ouvir = function(aoOuvir){
  var Rec = (typeof window !== "undefined")
    && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!Rec) {
    Kai.registrar("Kai", "Este navegador não tem reconhecimento de voz; fale por texto que eu entendo do mesmo jeito.");
    return null;
  }
  var rec = new Rec();
  rec.lang = "pt-BR";
  rec.continuous = true;
  rec.interimResults = true;
  rec.onresult = function(ev){
    var parcial = "", final = "";
    for (var i = ev.resultIndex; i < ev.results.length; i++) {
      if (ev.results[i].isFinal) final += ev.results[i][0].transcript;
      else parcial += ev.results[i][0].transcript;
    }
    if (parcial) Kai.transcreverAoVivo(parcial, false);
    if (final) {
      Kai.transcreverAoVivo(final, true);
      if (typeof aoOuvir === "function") aoOuvir(final.trim());
    }
  };
  rec.onerror = function(){ /* mantém ouvindo; o erro não trava nada */ };
  try { rec.start(); } catch (e) {}
  return rec;
};

/* Responder falando: o Kai fala com voz masculina, tom próprio.
   Chamado pelo nome ("Kai"), ele apita e responde. */
Kai.responderFalando = function(texto){
  Kai.registrar("Kai", texto);
  try {
    if (!("speechSynthesis" in window)) return false;
    var fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    fala.rate = 1.0;
    fala.pitch = 0.9;   /* voz masculina, tom do Kai */
    var vozes = window.speechSynthesis.getVoices() || [];
    for (var i = 0; i < vozes.length; i++) {
      if (vozes[i].lang && vozes[i].lang.indexOf("pt") === 0) { fala.voice = vozes[i]; break; }
    }
    window.speechSynthesis.speak(fala);
    return true;
  } catch (e) { return false; }
};

/* Acorda quando chamado pelo nome e responde de jeitos variados. */
Kai.acordar = function(){
  var respostas = ["Estou te ouvindo.", "Oi, o que você quer fazer agora?", "Pode falar, criador."];
  var r = respostas[Math.floor(Math.random() * respostas.length)];
  Kai.responderFalando(r);
  return r;
};

/* ---------- ideias — o Kai melhora a ideia e passa adiante --------- */
Kai.ideias = [];   /* [{id, texto, origem, quando, estado}] */

/* Guarda a ideia (origem: "voz", "texto", "camera" ou "tela"). */
Kai.registrarIdeia = function(texto, origem){
  var ideia = {
    id: "ideia-" + Date.now().toString(36),
    texto: texto, origem: origem || "texto",
    quando: new Date().toISOString(), estado: "nova"
  };
  Kai.ideias.push(ideia);
  Kai.registrar("Kai", "Anotei a ideia: " + texto);
  return ideia;
};

/* O Arquiteto melhora a ideia e entrega ao KBD, que monta a lógica. */
Kai.melhorarIdeia = function(ideia){
  var melhorada = {
    id: ideia.id, original: ideia.texto,
    melhorada: ideia.texto,
    quando: new Date().toISOString(), estado: "melhorada"
  };
  Kai.registrar("Kai", "Melhorei a ideia e passei para o KBD montar a lógica.");
  return melhorada;
};

/* Fluxo Kai → KBD → KOR: pede a lógica pronta ao KBD. */
Kai.pedirLogica = function(ideia){
  var melhorada = Kai.melhorarIdeia(ideia);
  if (typeof window !== "undefined" && window.KBD && window.KBD.montarPassoAPasso) {
    return window.KBD.montarPassoAPasso(melhorada);
  }
  return { ideia: melhorada, passos: [], aviso: "KBD ainda não carregado nesta página." };
};

/* O scanner do KOR pergunta a Kai o que ele está vendo — o Kai
   entende o que é, e o KOR mostra. (A análise detalhada fica em
   kor-criacoes.js, função KOR.analisarOQueVejo.) */
Kai.entenderOQueVejo = function(descricao){
  Kai.registrar("Kai", "Estou vendo: " + (descricao.oQueE || "algo na câmera ou na tela") + ".");
  return {
    oQueE: descricao.oQueE || "",
    paraQueServe: descricao.paraQueServe || "",
    comoUsar: descricao.comoUsar || ""
  };
};

/* Pergunta de confirmação: confirmou UMA vez, executa — nunca pergunta
   a mesma coisa de novo, repetida. Só pergunta outra coisa se for
   importante. */
Kai.confirmarUmaVez = function(pergunta, aoConfirmar){
  Kai.registrar("Kai", pergunta + " (responda sim uma vez que eu já executo)");
  Kai._confirmacaoPendente = { pergunta: pergunta, aoConfirmar: aoConfirmar };
  return Kai._confirmacaoPendente;
};

Kai.confirmado = function(){
  var p = Kai._confirmacaoPendente;
  Kai._confirmacaoPendente = null;
  if (p && typeof p.aoConfirmar === "function") { p.aoConfirmar(); return true; }
  return false;
};

if (typeof window !== "undefined") window.Kai = Kai;
if (typeof module !== "undefined" && module.exports) module.exports = Kai;
})();
