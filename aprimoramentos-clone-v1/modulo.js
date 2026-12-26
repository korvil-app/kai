/* KAI — Estúdio de prompt e raciocínio (aprimoramentos-clone-v1)
   Dona do nicho: texto, prompt e raciocínio. Biblioteca de modelos de
   prompt, modos pensar/resumir/criar/estudar, saída estruturada com
   validador de esquema local e prompt final copiável.
   Sem fala e sem imagem de câmera aqui. Nenhuma chamada de modelo é
   fingida: sem chave/endereço conectados, tudo roda local e avisa.
   Código nosso, recriado a partir das ideias das plataformas citadas. */
(function (global) {
  'use strict';

  var MODOS = {
    pensar: {
      nome: 'Pensar', inspiracao: 'modos de raciocínio estendido vistos em Gemini, ChatGPT e Muse Spark',
      instrucao: 'Pense passo a passo, separe fatos de suposições, compare pelo menos duas saídas e termine com a recomendação e o porquê.'
    },
    resumir: {
      nome: 'Resumir', inspiracao: 'resumos e pesquisa aprofundada vistos em Gemini e ChatGPT',
      instrucao: 'Resuma mantendo números, nomes e decisões. Estruture em: ideia central, pontos-chave e o que ficou de fora.'
    },
    criar: {
      nome: 'Criar', inspiracao: 'criação de texto e ideias vista em Meta AI, Gemini e Grok',
      instrucao: 'Crie com originalidade, ofereça 3 variações de tom e marque qual você recomenda para o objetivo.'
    },
    estudar: {
      nome: 'Estudar', inspiracao: 'modo de estudo e aprendizado guiado vistos em ChatGPT e Gemini',
      instrucao: 'Ensine por perguntas, uma de cada vez, do simples ao difícil. Não entregue a resposta pronta antes da tentativa.'
    }
  };

  var MODELOS_PROMPT = [
    { id: 'analise-completa', nome: 'Análise completa', modo: 'pensar',
      modelo: 'Analise {tema}. Contexto: {contexto}. Entregue: 1) o que está acontecendo, 2) causas prováveis, 3) riscos, 4) próximos passos em ordem.' },
    { id: 'resumo-executivo', nome: 'Resumo executivo', modo: 'resumir',
      modelo: 'Resuma {tema} para quem tem 2 minutos. Contexto: {contexto}. Comece pela conclusão, depois os 5 pontos que sustentam a conclusão.' },
    { id: 'ideias-criativas', nome: 'Chuva de ideias', modo: 'criar',
      modelo: 'Gere 10 ideias sobre {tema} para {publico}. Contexto: {contexto}. Varie do seguro ao ousado e marque as 3 com melhor custo-benefício.' },
    { id: 'plano-estudo', nome: 'Plano de estudo', modo: 'estudar',
      modelo: 'Monte um plano para eu aprender {tema} em {prazo}. Meu nível: {contexto}. Inclua prática diária curta e um teste no fim de cada semana.' },
    { id: 'resposta-json', nome: 'Resposta em JSON', modo: 'pensar',
      modelo: 'Responda sobre {tema} SOMENTE com JSON válido neste formato: {"titulo":"...","resumo":"...","pontos":["..."],"confianca":0.0}. Contexto: {contexto}.' },
    { id: 'pesquisa-fundo', nome: 'Pesquisa a fundo', modo: 'pensar',
      modelo: 'Pesquise a fundo {tema}. Contexto: {contexto}. Separe o que é fato confirmado, o que é opinião e o que ninguém sabe ainda. Cite as fontes.' }
  ];

  function preencher(modelo, valores) {
    return modelo.replace(/\{(\w+)\}/g, function (_, chave) {
      return valores && valores[chave] ? String(valores[chave]) : '{' + chave + '}';
    });
  }

  // Monta o prompt final copiável. Função pura.
  function montarPrompt(opcoes) {
    opcoes = opcoes || {};
    var modo = MODOS[opcoes.modo] || MODOS.pensar;
    var base = opcoes.modeloId
      ? (MODELOS_PROMPT.filter(function (m) { return m.id === opcoes.modeloId; })[0] || {}).modelo
      : null;
    var corpo = base
      ? preencher(base, { tema: opcoes.tema, contexto: opcoes.contexto, publico: opcoes.publico, prazo: opcoes.prazo })
      : String(opcoes.tema || '').trim();
    if (!corpo) throw new Error('escreva o tema/pedido antes de montar');
    var partes = ['[Modo: ' + modo.nome + ']', modo.instrucao, '', corpo];
    if (opcoes.formato === 'json') {
      partes.push('', 'Responda SOMENTE com JSON válido: {"titulo":"...","resumo":"...","pontos":["..."],"confianca":0.0}');
    }
    if (opcoes.tom) partes.push('Tom: ' + opcoes.tom + '.');
    return partes.join('\n');
  }

  /* ---------- validador de esquema (função pura, testável) ----------
     Esquema simples nosso: {tipo:'objeto', obrigatorios:[...],
     propriedades:{campo:{tipo:'texto'|'numero'|'lista'|'booleano'|'objeto',
     minimo, maximo, itens:{tipo}, enum:[...]}}} */
  function tipoDe(valor) {
    if (Array.isArray(valor)) return 'lista';
    if (valor === null) return 'nulo';
    return { string: 'texto', number: 'numero', boolean: 'booleano', object: 'objeto' }[typeof valor] || typeof valor;
  }

  function validarEsquema(valor, esquema, caminho) {
    caminho = caminho || 'raiz';
    var erros = [];
    if (!esquema || !esquema.tipo) return { valido: true, erros: [] };
    var tipo = tipoDe(valor);
    if (tipo !== esquema.tipo) {
      erros.push(caminho + ': esperado ' + esquema.tipo + ', veio ' + tipo);
      return { valido: false, erros: erros };
    }
    if (esquema.enum && esquema.enum.indexOf(valor) < 0) {
      erros.push(caminho + ': valor fora da lista permitida (' + esquema.enum.join(', ') + ')');
    }
    if (esquema.tipo === 'numero') {
      if (esquema.minimo !== undefined && valor < esquema.minimo) erros.push(caminho + ': abaixo do mínimo ' + esquema.minimo);
      if (esquema.maximo !== undefined && valor > esquema.maximo) erros.push(caminho + ': acima do máximo ' + esquema.maximo);
    }
    if (esquema.tipo === 'texto' && esquema.minimo !== undefined && valor.length < esquema.minimo) {
      erros.push(caminho + ': texto curto demais (mínimo ' + esquema.minimo + ' caracteres)');
    }
    if (esquema.tipo === 'lista') {
      if (esquema.minimo !== undefined && valor.length < esquema.minimo) erros.push(caminho + ': lista com poucos itens (mínimo ' + esquema.minimo + ')');
      if (esquema.itens) valor.forEach(function (item, i) {
        erros = erros.concat(validarEsquema(item, esquema.itens, caminho + '[' + i + ']').erros);
      });
    }
    if (esquema.tipo === 'objeto') {
      (esquema.obrigatorios || []).forEach(function (campo) {
        if (!(campo in valor)) erros.push(caminho + '.' + campo + ': campo obrigatório faltando');
      });
      var props = esquema.propriedades || {};
      Object.keys(props).forEach(function (campo) {
        if (campo in valor) erros = erros.concat(validarEsquema(valor[campo], props[campo], caminho + '.' + campo).erros);
      });
    }
    return { valido: erros.length === 0, erros: erros };
  }

  var ESQUEMA_SAIDA = {
    tipo: 'objeto',
    obrigatorios: ['titulo', 'resumo', 'pontos', 'confianca'],
    propriedades: {
      titulo: { tipo: 'texto', minimo: 3 },
      resumo: { tipo: 'texto', minimo: 10 },
      pontos: { tipo: 'lista', minimo: 1, itens: { tipo: 'texto' } },
      confianca: { tipo: 'numero', minimo: 0, maximo: 1 }
    }
  };

  function validarSaidaJSON(texto, esquema) {
    var valor;
    try { valor = JSON.parse(texto); }
    catch (e) { return { valido: false, erros: ['não é JSON válido: ' + e.message], valor: null }; }
    var resultado = validarEsquema(valor, esquema || ESQUEMA_SAIDA);
    resultado.valor = valor;
    return resultado;
  }

  /* ---------- ajuda local honesta (sem fingir modelo) ---------- */

  // Resumo extrativo local: escolhe as frases com as palavras mais repetidas.
  function resumirLocal(texto, maxFrases) {
    var frases = String(texto || '').replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+/g) || [];
    if (!frases.length) return '';
    maxFrases = maxFrases || 3;
    if (frases.length <= maxFrases) return frases.join(' ').trim();
    var freq = {};
    String(texto).toLowerCase().replace(/[^a-zà-ÿ0-9 ]/gi, ' ').split(/\s+/).forEach(function (p) {
      if (p.length > 3) freq[p] = (freq[p] || 0) + 1;
    });
    return frases
      .map(function (frase, i) {
        var pontos = frase.toLowerCase().split(/\s+/).reduce(function (s, p) { return s + (freq[p] || 0); }, 0);
        return { frase: frase.trim(), i: i, pontos: pontos };
      })
      .sort(function (a, b) { return b.pontos - a.pontos; })
      .slice(0, maxFrases)
      .sort(function (a, b) { return a.i - b.i; })
      .map(function (f) { return f.frase; })
      .join(' ');
  }

  function perguntasDeEstudo(tema) {
    var t = String(tema || 'o tema').trim();
    return [
      'O que você já sabe sobre ' + t + '?',
      'Qual parte de ' + t + ' parece mais difícil, e por quê?',
      'Consegue explicar ' + t + ' com um exemplo da sua vida?',
      'Se tivesse que ensinar ' + t + ' em 1 minuto, o que diria primeiro?'
    ];
  }

  /* ---------- conexão com modelo: pronta, sem fingir ----------
     Só chama de verdade se a pessoa preencher endereço + chave dela.
     A chave fica só na memória da página, nunca é salva aqui. */
  var conexao = { endereco: '', chave: '', modelo: '' };
  function configurarConexao(cfg) {
    conexao = { endereco: (cfg && cfg.endereco) || '', chave: (cfg && cfg.chave) || '', modelo: (cfg && cfg.modelo) || '' };
    return conexaoPronta();
  }
  function conexaoPronta() { return Boolean(conexao.endereco && conexao.chave); }

  async function chamarModeloConectado(prompt) {
    if (!conexaoPronta()) {
      throw new Error('Nenhum modelo conectado. Preencha endereço e chave da sua conta para conectar — sem isso, use o prompt copiável e as ajudas locais.');
    }
    var resposta = await fetch(conexao.endereco, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + conexao.chave },
      body: JSON.stringify({ model: conexao.modelo || undefined, messages: [{ role: 'user', content: prompt }] })
    });
    if (!resposta.ok) throw new Error('O serviço conectado respondeu ' + resposta.status);
    var dados = await resposta.json();
    var texto = dados && dados.choices && dados.choices[0] && dados.choices[0].message && dados.choices[0].message.content;
    if (!texto) throw new Error('Resposta do serviço em formato não reconhecido');
    return texto;
  }

  function emitir(nome, detalhe) {
    if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent(nome, { detail: detalhe }));
    return { evento: nome, detalhe: detalhe };
  }

  var api = {
    MODOS: MODOS, MODELOS_PROMPT: MODELOS_PROMPT, ESQUEMA_SAIDA: ESQUEMA_SAIDA,
    montarPrompt: montarPrompt, validarEsquema: validarEsquema, validarSaidaJSON: validarSaidaJSON,
    resumirLocal: resumirLocal, perguntasDeEstudo: perguntasDeEstudo,
    configurarConexao: configurarConexao, conexaoPronta: conexaoPronta,
    chamarModeloConectado: chamarModeloConectado, emitir: emitir
  };
  global.KaiEstudio = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
