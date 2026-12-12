# Spec — Landing page Ravena Solar

Fonte única de conteúdo: `contexto-pagina.md` (o brief). Nenhum número, prazo ou promessa fora dele.

## Objetivo
Uma ação só: **pedir simulação**. Meta do cliente: 25 pedidos por mês **e menos pedidos de quem tem conta abaixo de R$ 450**. Por isso a página qualifica em três lugares:
1. **Na promessa do hero**: "Conta de luz acima de R$ 450? Ela pode cair de 75% a 90%." Mais a frase "abaixo de R$ 450 … a gente mesmo desaconselha".
2. **No formulário**: o primeiro passo é o valor da conta. Abaixo de R$ 450 aparece na hora "a gente desaconselha".
3. **No envio**: cada pedido leva o campo `faixa` ("a partir de 450" ou "abaixo de 450"), para a equipe priorizar.

## Decisões (com motivo)

| Decisão | Motivo |
|---|---|
| Formulário já aberto no hero, ao lado do texto (no celular, logo abaixo) | O brief proíbe esconder o formulário. Antes ele só abria com um clique e, sem JS, nem aparecia. |
| Formulário em 2 passos no hero: 1º o valor da conta, 2º nome, WhatsApp, cidade e anexo | O valor é o filtro. Quem paga pouco lê o aviso antes de preencher os dados. |
| Caso real (R$ 780 → R$ 118) no subtítulo do hero e de novo numa seção própria logo depois | É a prova mais forte e responde "funciona?". Fica na primeira dobra e é detalhada logo abaixo. |
| A ordem das seções segue a das objeções: sumir → telhado → Lei 14.300 → mudar de casa, nublado, bateria | O brief manda responder nessa ordem de prioridade. "Vocês vão sumir?" é o medo nº 1. |
| Cada prova fica junto da dúvida que responde: 412 e equipe própria em "vão sumir?", garantia contra infiltração em "telhado", 4,8 no Google junto dos depoimentos | Prova colada à dúvida convence mais que uma fileira de números no fim da página. |
| "Taxaram o sol" virou bloco visível, fora do accordion | É a 3ª objeção e a dúvida de quem está comparando orçamentos. Explicada sem percentual nem cronograma da lei, como o brief exige. |
| Redução sempre como "de 75% a 90%", nunca "até 90%" | "Até X%" puxa para o teto e repete o formato da promessa antiga de 2021. A faixa é o que o brief dá. |
| Hero com foto no alto (celular) ou com o texto e o formulário em cartões navy sobre ela (≥ 80rem), dentro de um palco azul | A foto dá contexto imediato; o navy garante contraste do texto branco sobre o céu. |
| Fotos de obra (casa do caso, equipe, inversor, telhado) e capas dos 3 depoimentos com selo "vídeo em breve" | O brief pede fotos próprias de obra e depoimentos de clientes. Antes de publicar, confirmar que cada imagem é da Ravena (ver pendências). |
| Opção "Outra cidade" mantida, com aviso das 4 cidades atendidas | Não bloqueia quem mora perto, mas deixa claro onde a Ravena atende. |
| Envio: endpoint (POST) ou WhatsApp da Ravena; sem nenhum dos dois, o formulário mostra erro | Antes o formulário simulava sucesso e o pedido se perdia. Prometer resposta no mesmo dia sem enviar nada é pior que mostrar erro. |
| Botão secundário "Mandar este resumo pelo WhatsApp" | O público decide em família. Ele é visualmente secundário e não compete com "Pedir simulação". |
| Animação: só no caso real, nas etapas e na troca de passo do formulário. Sem rolagem suave por biblioteca | Público de 35 a 60 anos no celular: a velocidade vale mais que o efeito. O hero não espera o JS para aparecer. |

## Cortes (com motivo)

| Cortado | Motivo |
|---|---|
| "Quem somos", missão, visão e valores | O brief pede página de venda, não institucional. |
| Perguntas frequentes que repetiam as seções (equipe própria, infiltração, assistência, acompanhamento, prazo, "quanto a conta cai") | Já estavam respondidas na seção da objeção. Repetir alonga a página e esconde as objeções 4 a 6. |
| "Desconfie de quem disser o contrário" | Ataque implícito à concorrência, com Procon regional ativo. |
| Passo a passo detalhado da homologação na CPFL | Não depende da Ravena e não muda a decisão. Basta dizer que é a maior parte do prazo. |
| Biblioteca Lenis (rolagem suave) e animação de entrada do hero | Peso e atraso sem ganho para o público. |
| Bateria, indústria, manutenção de terceiros, "economize até 95%", "+300 clientes", "energia do futuro" | Não existem no brief atual ou contradizem o brief (herança do site de 2021). |

## Pendências antes de publicar
- Preencher `FORM_ENDPOINT` ou `WHATSAPP_RAVENA` em `js/main.js`. Sem isso, o formulário avisa que não enviou.
- Confirmar com a Ravena a origem de cada imagem. O brief proíbe banco de imagens: a foto do hero tem EXIF de banco (descrição em inglês, Sony, 2019) e precisa ser trocada por foto própria se for mesmo de banco. A casa do caso, a equipe, o inversor, o telhado e as capas dos depoimentos têm de ser da Ravena e dos clientes citados (comentários "Conferir antes de publicar" no HTML). O fundo do formulário final (`assets/paineis-ceu-1920.*`, painéis sob céu) tem cara de banco de imagens: confirmar a origem ou trocar por foto própria.
- Colocar os 3 vídeos de depoimento.
- Hospedar a página e publicar o repositório.
