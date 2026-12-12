# Verificação — 11/12/2026

O que foi conferido, como, e o resultado. Os prints estão em `verificacao/`.

## 1. Fidelidade ao brief (busca no texto da página e do JS)

Comando: remover as tags de `index.html`, juntar as strings de `js/main.js` e buscar.

**Termos proibidos ou herdados de 2021** (`grátis`, `conta zero`, `energia do futuro`, `revolução solar`, `sustentabilidade`, `95%`, `+300`, `indústria`, `manutenção`, `bateria`):
- Nenhuma ocorrência, exceto "bateria" em "Preciso de bateria? … A Ravena não vende bateria.", que é a resposta à objeção 6 do brief. ✅

**Todos os números citados na página, conferidos com `contexto-pagina.md`:**

| Número | Onde está no brief | ✅ |
|---|---|---|
| R$ 450 | Corte de qualificação | ✅ |
| 75% a 90% | Redução da conta | ✅ |
| R$ 780 → R$ 118, 6,4 kWp, março de 2025, 12 meses | Caso real | ✅ |
| 412 sistemas · 4,8 · 137 avaliações · 6 anos | Provas e objeção 1 | ✅ |
| 5 a 8 kWp · 12 a 20 painéis · R$ 14 mil a R$ 19 mil | Oferta | ✅ |
| 3 a 4 anos · 25 anos | Retorno e vida útil / garantia do painel | ✅ |
| 45 a 60 dias · 2 dias | Prazo e instalação | ✅ |
| 25 / 10 / 5 anos | Garantias | ✅ |
| 2 bancos | Financiamento | ✅ |

Nenhum número sem origem no brief. "Até 90%" não aparece mais: a redução sempre vem como "de 75% a 90%".

**Imagens:** as fotos voltaram (hero, casa do caso, equipe, inversor, telhado e 3 capas de depoimento). ⚠️ **Não verificado:** se são fotos próprias da Ravena. O EXIF da foto do hero indica banco de imagens (descrição "An image of some solar panels on the roof of a private house", Sony DSC-RX100M4, 2019), o que o brief proíbe. Pendente de confirmação com o cliente.

## 2. Lógica do formulário (teste com Node, funções extraídas de `js/main.js`)

```
"300"        -> 300 desaconselha
"449,99"     -> 449.99 desaconselha
"450"        -> 450 compensa: fica entre R$ 45 e R$ 113
"780"        -> 780 compensa: fica entre R$ 78 e R$ 195
"1.200"      -> 1200 compensa: fica entre R$ 120 e R$ 300
"1.200,50"   -> 1200.5 compensa: fica entre R$ 120 e R$ 300
"R$ 600"     -> 600 compensa: fica entre R$ 60 e R$ 150
(15) 99999-8888 | (15) 3333-4444
sem destino -> fingir sucesso? não
```

- Corte em R$ 450 correto nos dois lados. ✅
- Faixa estimada = 10% a 25% da conta (redução de 75% a 90%). ✅
- O envio simulado (`setTimeout(ok, 500)`) foi removido: sem `FORM_ENDPOINT` nem `WHATSAPP_RAVENA`, o formulário mostra "O envio ainda não está disponível". ✅
- `node --check` em `js/main.js` e `js/motion.js`: sem erro de sintaxe. ✅

## 3. Visual (Chrome headless, prints em `verificacao/`)

**`pagina-1440.png`** (desktop, 1440px). Compara com `design.md`:
- Hero com a foto de fundo, topo branco recortado com a logo e o botão laranja; texto e formulário em cartões navy translúcidos sobre a foto. ✅
- H1 "Conta de luz acima de R$ 450? Ela pode cair de 75% a 90%." com a faixa em âmbar. ✅
- Aviso "abaixo de R$ 450 … desaconselha" com fio âmbar. Prova 412 / 4,8 / 6 anos em 3 colunas. ✅
- Formulário aberto à direita, passo 1 (valor da conta), com o único botão laranja da dobra. ✅
- Abaixo: caso real e foto da casa. ✅
- Observação: o cartão "depois" aparece com um valor intermediário porque o print pegou a contagem animada no meio (ela termina em R$ 118).

**`pagina-390.png`** (celular, janela de 390px):
- Foto do hero no alto, com o topo branco recortado; abaixo, no palco navy: H1 em 3 linhas, subtítulo, aviso dos R$ 450, prova em linhas (não espremida), formulário logo abaixo. ✅
- O início do caso real aparece sem corte: título em 3 linhas e o cartão "Antes do sistema" na largura da tela. ✅
- **Não conclusivo:** num print anterior, a seção do caso real saiu cortada à direita, porque a seção fixada pelo ScrollTrigger foi medida com 485px de largura (o Chrome headless monta a página mais larga que 390px antes de reduzir a janela). Nem todo print mostra isso. **Pendente:** conferir a rolagem completa em 390px no modo dispositivo do DevTools ou num celular real.

## 4. Pendente (não verificado)
- Envio real do formulário: depende de o cliente informar endpoint ou WhatsApp.
- Rolagem completa em 390px num navegador com emulação de dispositivo (ver acima).
- Teclado e leitor de tela no formulário de 2 passos.
