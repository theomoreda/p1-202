# CLAUDE.md — Landing page Ravena Solar

Landing de venda de energia solar residencial (Sorocaba, Votorantim, Itu, Salto; distribuidora CPFL). HTML, CSS e JS puros, sem build. Abrir `index.html` no navegador.

## Fontes da verdade
- Conteúdo: `contexto-pagina.md`. **Todo número, prazo e promessa precisa estar lá.** Se não estiver, não entra.
- Decisões e cortes: `spec.md`. Visual: `design.md`. Verificação: `verificacao.md`.

## Regras de texto (Procon regional ativo)
- Proibido: "grátis" (usar "sem custo"), "conta zero", "energia do futuro", "revolução solar", "sustentabilidade" como slogan, economia acima de 90%.
- Redução sempre como **"de 75% a 90%"**, nunca "até 90%", e sempre com o aviso de que a conta não zera (taxa mínima + custo do fio).
- Lei 14.300: explicar sem percentuais nem cronograma.
- Não oferecer: bateria (só para dizer que não precisa e que a Ravena não vende), indústria, manutenção de terceiros, sistema acima de 75 kWp, atendimento fora do raio de 80 km. Não usar "+300 clientes" nem "até 95%" (site de 2021).
- Tom: direto, números no lugar de adjetivos. Não falar mal de concorrente.

## Regras de página
- Uma ação: "Pedir simulação". Todo botão de ação leva a `#simulacao`.
- O corte de R$ 450 aparece na promessa do hero e no 1º passo do formulário (constante `LIMITE` em `js/main.js`).
- Campos obrigatórios: valor da conta, nome, WhatsApp, cidade. Anexo da conta é opcional e nunca trava o envio.
- Os campos são escritos no HTML (sem `<template>`), para existirem sem JS.
- O formulário **nunca** simula sucesso. Destino em `FORM_ENDPOINT` ou `WHATSAPP_RAVENA` (`js/main.js`).
- Imagens: o brief exige fotos próprias de obra, nunca banco de imagens. Antes de publicar, conferir a origem de cada foto (ver pendências em `spec.md`). Se uma foto precisar sair, usar `.foto__ph` / `.video__ph` com "Aguardando o arquivo da Ravena".
- Sem seção institucional (quem somos, missão, visão, valores).

## Regras de visual
- Cores só da logo, via tokens em `css/styles.css` (`--navy`, `--laranja`, `--ambar`, `--branco` e misturas). Não criar hex novo.
- Laranja só em ação (botões). Âmbar para economia e números de prova. Navy para texto e blocos de confiança.
- Uma fonte: Lexend (local, `assets/fonts`).
- Conferir em 390px e em 1440px depois de cada mudança (ver `verificacao.md`).
