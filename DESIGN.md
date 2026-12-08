---
name: Direcciones_V3
description: PWA de trabalho de campo para congregações. Papel menta, painel de tinta e um único laranja de ação; o tema escuro inverte os dois materiais e mantém o laranja.
colors:
  brand: "#ff6828"
  brand-foreground: "#121214"
  brand-muted: "#a1441a"
  paper-light: "#e2f1ee"
  paper-dark: "#121214"
  ink: "#121214"
  mint: "#e2f1ee"
  card-light: "#ffffff"
  card-dark: "#1c1c1f"
  secondary-light: "#d8e9e5"
  secondary-dark: "#232327"
  border-light: "#cfe0db"
  border-dark: "#2f3132"
  input-light: "#c2d6d0"
  muted-foreground-light: "#57655f"
  muted-foreground-dark: "#96a8a2"
  destructive-light: "#b9372c"
  destructive-dark: "#f06a5e"
  warning-light: "#a55a07"
  warning-dark: "#e9b062"
  meeting-light: "#1660c7"
  meeting-dark: "#7fb8f2"
  focus-light: "#a1441a"
  focus-dark: "#ff8a52"
  map-default: "#ef4444"
  map-selected: "#3b82f6"
  map-confirmed: "#22c55e"
  map-suggested: "#eab308"
  map-cancelled: "#9ca3af"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.625rem"
    fontWeight: 800
    lineHeight: 1.02
  title:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.12
  heading:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.3
  caption:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.5
  micro:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  md: "0.625rem"
  lg: "0.875rem"
  xl: "1rem"
  2xl: "1.25rem"
  3xl: "1.75rem"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "14px"
  lg: "22px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-foreground}"
    rounded: "{rounded.full}"
    padding: "6px 20px 6px 8px"
    height: "60px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.mint}"
    rounded: "{rounded.full}"
    height: "50px"
  panel-material:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.mint}"
    rounded: "{rounded.3xl}"
    padding: "22px"
  segmented-control:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "50px"
  input-default:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "12px 14px"
  surface-card:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "16px"
---

# Design System: Direcciones_V3

> **STATUS:** em refatoração tela a tela. Este documento descreve o mundo **Menta** e a tela de Login, que é a primeira superfície aprovada. As demais telas ainda rodam com o sistema antigo e serão migradas uma por uma; nada aqui deve ser lido como concluído onde o status não diz concluído.

## Overview

O app é uma ferramenta de campo: o membro abre no celular, com sol na tela e conexão ruim, para saber onde ir e o que registrar. A linguagem visual responde a isso com **dois materiais e um sinal**: papel menta, painel de tinta e laranja de ação.

A referência é o conforto de um app doméstico nativo — superfícies claras, cantos macios, tipografia grande e amigável, uma única ação evidente por tela — traduzida para PWA com toque real, sheet, safe area e offline.

**A direção se chama Menta.** Não é "site com tema claro": é um app em que o chão e o painel trocam de lugar quando o sistema está no escuro, mantendo a mesma hierarquia.

**Key Characteristics:**
- **60/30/10**: 60% papel menta, 30% tinta, 10% laranja no claro; no escuro, os dois materiais se invertem e o laranja permanece.
- Um único laranja por viewport, sempre como ação ou seleção.
- Painéis grandes de canto macio (28px) em vez de pilha de cartõezinhos com sombra.
- Plus Jakarta Sans, uma família só; números com `tabular-nums`.
- Sem gradiente decorativo, sem glassmorphism, sem sombra em repouso além do painel.
- Shell nativo: header compacto, tab bar fixa, bottom sheet, safe area e alvo de 44px.

## Colors

### 60 / 30 / 10

| Papel | Claro | Escuro |
| --- | --- | --- |
| 60% — chão | `#E2F1EE` papel menta | `#121214` tinta |
| 30% — material | `#121214` tinta (painel, texto) | `#E2F1EE` menta (painel, texto) |
| 10% — ação | `#FF6828` | `#FF6828` |

O branco `#FFFFFF` e o preto `#000000` existem apenas como **pontos de contraste**: disco do glifo Google no CTA, card claro sobre o papel menta, borda branca de pin no mapa. Não são um terceiro material.

### Action
- **Laranja Direcciones** (`#FF6828`): ação primária, seleção ativa, marca. Texto sobre laranja é sempre `#121214` (6.5:1).
- **Laranja de texto** (`#A1441A`): quando o laranja precisa virar palavra (link, ícone de texto) sobre o papel menta, usa-se o tom escurecido — 5.4:1. `#FF6828` como texto falha.
- **Foco**: `#A1441A` no claro e `#FF8A52` no escuro.

### Neutral
- **Menta** `#E2F1EE` — papel no claro e texto/painel no escuro.
- **Tinta** `#121214` — painel e texto no claro; chão no escuro.
- **Card** `#FFFFFF` no claro, `#1C1C1F` no escuro; **secondary** `#D8E9E5` / `#232327` para segmentados e chips.
- **Hairline** `#CFE0DB` no claro, `rgb(226 241 238 / 0.14)` no escuro.
- **Texto secundário** `#57655F` no claro (5.1:1 sobre menta) e `#96A8A2` no escuro (6.7:1 sobre tinta).
- **Destrutivo** `#B9372C` / `#F06A5E`; **aviso** `#A55A07` / `#E9B062`.

### Meeting
- **Azul Meeting**: `#1660C7` para texto no claro e `#7FB8F2` no escuro; a cor de preenchimento do módulo continua `#1C69D4`. Não usar o azul cru como texto sobre menta.

### Map
Cores semânticas do mapa permanecem: padrão/pendente `#EF4444`, selecionado `#3B82F6`, confirmado `#22C55E`, sugerido `#EAB308`, cancelado `#9CA3AF`.

### Named Rules
**The 60/30/10 Rule.** Em cada tela, o chão ocupa a maior área, o material de tinta/menta sustenta os blocos decisivos e o laranja fica abaixo de 10%. Se o laranja virou fundo de seção, a tela está errada.

**The Inversion Rule.** O escuro não é o claro com outro fundo: os dois materiais trocam de papel. Chão claro → tinta; painel de tinta → menta. O laranja não muda.

**The One Orange Rule.** Laranja só em ação e seleção. Nunca em título, borda decorativa, ícone de lista ou gradiente.

**The White-on-Orange Ban.** Texto sobre `#FF6828` é `#121214`. Branco sobre laranja (2.9:1) é proibido para texto; só sobrevive como disco gráfico do glifo Google.

**The Contrast Point Rule.** `#FFFFFF` e `#000000` entram apenas onde o par menta/tinta não separa com clareza (disco de glifo, pin no mapa, card sobre papel). Nunca como terceiro tema.

## Typography

**UI Font:** Plus Jakarta Sans (400/500/600/700/800; fallback ui-sans-serif, system-ui). Uma família só.
**Monospace:** mono do sistema, apenas para códigos técnicos (token de convite, URL de conexão). Não é voz de interface.

**Character:** geométrica com terminações macias, generosa no peso 800 dos títulos e neutra no corpo. O título grande é a principal peça de identidade — não há foto nem ilustração no login.

### Hierarchy

| Papel | Tamanho | Peso | Uso |
| --- | --- | --- | --- |
| Display | 42px / 1.02 / −0.045em | 800 | Nome da marca e títulos de tela |
| Title | 30px / 1.12 / −0.025em | 500 | Linha de abertura em tom secundário |
| Heading | 22px / 1.2 | 700 | Cabeçalho de seção |
| Body | 16px / 1.5 | 400 | Texto corrido e inputs |
| Label | 14px / 1.3 | 600 | Ação secundária, rótulos |
| Caption | 12px / 1.5 | 600 | Nota de rodapé, metadados |
| Micro | 11px / 1 / +0.16em | 700 | Caixa alta: "ACESSO", "TRABALHO DE CAMPO" |

Regras:
- Nada abaixo de 11px.
- Números que mudam (contadores, datas, valores) usam `tabular-nums` (`.tabular`).
- Títulos longos truncam com `truncate`; nunca estouram o container.
- Inputs com 16px para o iOS não dar zoom.

## Layout

- **Base mobile**: gutter lateral de 20px; coluna de conteúdo com no máximo 430px, centralizada no desktop.
- **Safe area**: `env(safe-area-inset-*)` no topo e na base de toda tela; `100dvh` no shell.
- **Login**: coluna única — header (logo + idioma), herói, painel de acesso, nota de rodapé. O painel usa `mt-auto`/`mb-auto` para ficar opticamente centrado e o rodapé sempre toca a base.
- **Shell (próxima etapa)**: header compacto de 48px com blur, tab bar de 64px + home indicator, conteúdo em scroller próprio com `overscroll-behavior: contain`.
- Desktop é ampliação do mesmo shell: a coluna não vira layout web de duas colunas.

## Elevation & Depth

Profundidade vem de **material**, não de sombra. O painel de tinta sobre menta já é a camada.

### Shadow Vocabulary
- **Panel** (`0 24px 60px -38px rgba(18,18,20,0.55)`): única sombra de repouso, no painel de acesso; no escuro fica mais fechada (`-40px`).
- **Glyph disc** (`0 10px 22px -16px rgba(0,0,0,0.5)`): sombra curta do logo no login.
- **Floating** (`0 -16px 44px -18px rgba(0,0,0,0.45)`): bottom sheets.

**The Flat-By-Default Rule.** Cards e listas não têm sombra. Sombra é resposta de estado (pressão, camada flutuante) ou o painel material, nunca decoração.

## Shapes

- **16px**: controle (logo, botões quadrados, inputs).
- **20px**: célula e card.
- **28px**: painel material e topo de sheet.
- **999px**: pílula de ação, seletor de idioma, chips.

Nada de raio inventado por tela; a família é só essa.

## Components

### Action Button (primária)
Pílula laranja de 60px, texto de 16px/700 em tinta, disco branco de 48px à esquerda com o glifo (Google) e seta discreta à direita. `press` (0.97 em 150ms). Foco: contorno de 2px na cor do material do painel (`outline-background`), nunca laranja sobre laranja.

### Ghost Action
Pílula transparente de 50px, texto de 14px/600 na cor do painel; hover só em ponteiro fino (`hover:bg-background/8`), pressão com escala.

### Material Panel
Bloco de 28px de raio e 22px de padding, fundo `foreground` e texto `background` — automaticamente invertido no escuro. Contém o rótulo micro, a ação primária, a ação secundária e a linha de produto. É a única superfície com sombra.

### Segmented Control (idioma)
Pílula de 50px com trilho `card`, borda hairline e dois botões de 44px. Ativo = `foreground`/`background`; inativo = `muted-foreground`. Sem indicador deslizante artificial: o estado é a cor.

### Input
Altura mínima 48px, raio 16px, borda hairline, fundo transparente, 16px de texto, foco com anel de 2px em `ring`.

### Surface Card
Raio 20px, fundo `card`, borda hairline, 16px de padding. Sem sombra. É a unidade de lista e de formulário, não de "dashboard".

### App Header (shell)
48px, fundo `background/80` com `backdrop-blur`, nome da organização truncado, logo em tile de 32px e menu circular de 40px. Sem moldura escura.

### Tab Bar (shell)
64px + safe area, 5 rotas de topo, ativo em `foreground` com ponto laranja de 4px acima do ícone, `aria-current="page"`, alvo de 44px.

### Bottom Sheet
Topo de 28px, handle visível, scrim, `max-h-[88dvh]`, `overscroll-contain`, fecha por scrim e Escape, foco preso. Ações destrutivas confirmam aqui, com verbo explícito.

## Motion

- **Estado** (cor, opacidade): 150–200ms ease-out.
- **Pressão**: `scale(0.97)` em 150ms.
- **Entrada do painel**: 14px de subida + fade, 360ms `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Sheet**: 300ms, interrompível.
- Só `transform` e `opacity`.
- `prefers-reduced-motion: reduce` desliga animação e transição.

## States

Toda tela entrega quatro estados desenhados, não improvisados:

1. **Carregando** — skeleton com a geometria final. No login: logo, idioma, três linhas de herói, painel de tinta com pílula de 60px e rodapé.
2. **Vazio** — ícone, frase de valor e ação primária.
3. **Erro** — inline no contexto, com "tentar de novo"; toast só para erro global.
4. **Offline** — banner discreto e leitura a partir do cache; a navegação continua possível.

## Screen: Login

**Promessa:** em três segundos o membro entende que é o app da organização, escolhe o idioma e entra com Google — ou entra na demonstração sem conta.

Composição (390×844):
1. **Header** — logo real em tile de 52px com hairline; à direita, seletor PT/ES de 50px.
2. **Herói** — micro "TRABALHO DE CAMPO" com ponto laranja; `Bem-vindo ao` em 30px/500 secundário e `Direcciones` em 42px/800 na tinta; subtítulo de 15px limitado a 27ch.
3. **Painel** — tinta no claro, menta no escuro; rótulo "ACESSO" e "Seguro" em micro; CTA de 60px; demonstração em ghost; régua hairline; linha "Cartões, endereços e levantamento — o trabalho da sua organização em um só lugar."
4. **Rodapé** — "Instale e use em campo, mesmo offline" em 12px com ícone de aparelho.

Regras da tela:
- O painel é o único bloco escuro (ou claro) e concentra todas as decisões.
- Não há foto, gradiente ou vidro. O peso vem do tipo e do contraste dos materiais.
- O logo é o ativo de marca e não é redesenhado.
- Demonstração e idioma nunca competem com o CTA: mesma altura de toque, peso menor.

## Pending Surfaces

As telas abaixo ainda usam o sistema anterior (neutros quentes, Outfit) e serão refeitas na ordem definida com o usuário. Não copie esses padrões para código novo.

- Shell do app (header, tab bar, sheet) — tokens já migrados, componentes não.
- Meus Cartões, Endereços, Agenda, Reuniões, Levantamento, Administração, Perfil.
