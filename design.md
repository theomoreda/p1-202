# Design — Ravena Solar

Valores implementados em `css/styles.css` (bloco `:root`). Se mudar aqui, mude lá, e vice-versa.

## Cores (extraídas de `logo.svg`)

| Token | Valor | Papel |
|---|---|---|
| `--navy` | `#123A55` | Texto, títulos, blocos de confiança (hero, objeções, formulário final) |
| `--laranja` | `#E8721C` | **Só ação**: botões "Pedir simulação" / "Continuar", foco |
| `--ambar` | `#F2A03D` | Economia e prova: "de 75% a 90%" no hero, números sobre azul, conta "depois" |
| `--branco` | `#FFFFFF` | Fundo da página, texto sobre azul |

Tons auxiliares, só por mistura das cores acima (sem hex novo):

| Token | Receita | Uso |
|---|---|---|
| `--navy-75` | navy 78% + branco | Texto secundário (≥ 4,5:1 sobre branco) |
| `--navy-30` | navy 30% + branco | Borda de campo |
| `--navy-12` | navy 12% + branco | Linhas e divisórias |
| `--navy-06` | navy 6% + branco | Fundo de cartão claro |
| `--ambar-18` | âmbar 18% + branco | Fundo do cartão "depois" e das linhas de destaque da oferta |
| `--branco-80` | branco 82% + navy | Texto secundário sobre azul |
| `--laranja-escuro` | laranja 88% + navy | Hover do botão de ação |

## Tipografia
- Fonte única: **Lexend** (variável 100–900, `assets/fonts/lexend-latin-wght-normal.woff2`). Fallback: `system-ui`.
- Corpo: `1.1875rem` (19px), altura de linha 1,6. Pesos: 400 corpo, 600 destaque, 700 títulos.
- H1: `clamp(1.875rem, 1.2rem + 3vw, 3.25rem)` · H2: `clamp(1.625rem, 1.15rem + 2vw, 2.5rem)` · H3: `1.25rem`.
- Números em `tabular-nums`.

## Espaço e forma
- Largura máxima do conteúdo: `72rem`. Margem lateral: `1.25rem` de cada lado.
- Seções: `3.5rem` de padding vertical (`5.5rem` a partir de 60rem).
- Raios: `--raio` 12px (botão, campo) · `--raio-g` 20px (cartão) · `--foto-r` 20px (28px ≥ 60rem) para blocos azuis e placeholders.
- Margem dos blocos azuis até a borda da tela: `--m` 1rem (1,25rem ≥ 60rem).
- Botões e campos: altura mínima `3.5rem` (toque confortável).

## Hierarquia
1. H1 com a qualificação (R$ 450) e a faixa em âmbar.
2. Formulário: único elemento laranja da primeira dobra.
3. Caso real e números de prova.
4. Objeções, cada uma com o título em forma de pergunta do cliente, entre aspas.

## Breakpoints
- `< 30rem` (celular, inclui 390px): prova do hero em linhas; padding do formulário reduzido.
- `≥ 40rem`: as duas contas lado a lado; fotos em 2 colunas.
- `≥ 48rem`: 3 vídeos por linha; a barra fixa "Pedir simulação" some.
- `≥ 60rem`: hero em 2 colunas (texto | formulário); objeção do telhado e formulário final em 2 colunas.

## Componentes
- **Hero**: palco navy com a foto (2560×1439) no alto. Até 80rem o conteúdo vem abaixo da foto; a partir de 80rem, texto e formulário ficam sobre ela em cartões navy 50% com desfoque de 20px (65% sem suporte a desfoque).
- **Topo**: recorte branco que entra na foto do hero, com a logo e o botão de ação (o botão some abaixo de 36rem e a barra fixa assume).
- **Formulário sobre azul**: cartão branco 7% translúcido, borda branca 28%, campos branco 12%, botão laranja.
- **Fotos**: raio `--foto-r`, proporção 16:9 (caso real 21:9; 4:3 no celular).
- **Selo do vídeo**: navy 50% com desfoque, texto "vídeo em breve".
- **Placeholder** (`.foto__ph`, `.video__ph`), para quando uma foto precisar sair: borda tracejada, listras diagonais, texto "Aguardando o arquivo da Ravena".
