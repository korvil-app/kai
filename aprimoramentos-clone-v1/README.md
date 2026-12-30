# KAI — Estúdio de prompt e raciocínio (aprimoramentos-clone-v1)

Pacote local de staging, versão 1. Nada aqui foi postado em repositório.

## De onde veio
Parte de texto/raciocínio das plataformas conferidas nas páginas oficiais em `fontes.json`: **Gemini** (pesquisa aprofundada, aprendizado guiado, instruções reutilizáveis), **ChatGPT** (modo de estudo por perguntas, pesquisa com fontes), **Meta AI / Muse Spark** (raciocínio com vários agentes e modo de contemplação), **Groq** (inferência rápida para conectar) e **Grok** (só a página oficial de voz foi confirmada nesta pesquisa; a parte de texto dele não foi inventada). Tudo recriado com código nosso.

## O que faz
- **Modos** pensar, resumir, criar e estudar, cada um com a inspiração registrada.
- **Biblioteca de modelos de prompt** (análise, resumo executivo, ideias, plano de estudo, resposta em JSON, pesquisa a fundo) com campos preenchíveis.
- **Prompt final copiável**, montado com modo + modelo + tema + contexto + formato.
- **Saída estruturada**: esquema JSON nosso e **validador local** (função pura) que aponta campo faltando, tipo errado e valor fora do limite.
- **Ajudas locais honestas**: resumo extrativo das frases do próprio texto e perguntas de estudo.
- **Pronto para conectar**: campo de endereço + chave da própria pessoa para chamar um serviço compatível com chat. A chave fica só na página, nunca é salva.

## Regra do dono
Texto, prompt e raciocínio moram só aqui, no KAI. Este pacote não tem fala nem imagem de câmera. Emite `korvil:texto-prompt` para a Forja/K-ONVERSA/K-LONE usarem o prompt montado.

## Limites honestos
- **Nenhuma chamada de modelo é fingida.** Sem endereço e chave conectados, o botão de enviar avisa em vez de inventar resposta. Com conexão, a resposta é do serviço da conta da pessoa, e pode custar conforme o plano dela.
- Resumo local é extrativo (escolhe frases do texto), não reescreve como um modelo faria.
- O validador cobre o nosso esquema simples (tipos, obrigatórios, mínimos/máximos, listas, enum), não o JSON Schema completo.

## Arquivos
- `index.html` — demo dark neon funcionando.
- `modulo.js` — modos, modelos, montador, validador e conexão; exportável para teste em Node.
- `fontes.json` — fontes oficiais conferidas.
- `interligacao.json` — as 16 IAs, donas por nicho, eventos e evolução compartilhada.
