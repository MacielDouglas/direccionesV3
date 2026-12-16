---

name: Direcciones_V3
description: Plataforma mobile-first multi-tenant de gerenciamento de endereços para congregações. Mundo visual Modern UI / Metro (Lumia / Windows Phone): fundo branco puro no claro, preto puro no escuro, tiles planos de cantos retos e acento laranja #ff6828. i18n pt/es.
colors:
brand: "#ff6828"
brand-foreground: "#2a1405"
brand-muted-light: "#b84f1a"
brand-muted-dark: "#ff8f5e"
meeting: "#1c69d4"
meeting-text-dark: "#7ab5f0"
background-light: "#ffffff"
background-dark: "#000000"
surface-light: "#f2f2f2"
surface-dark: "#1a1a1a"
surface-elevated-light: "#ffffff"
surface-elevated-dark: "#242424"
border-light: "#e0e0e0"
border-dark: "rgb(255 255 255 / 0.14)"
input-light: "#8a8a8a"
input-dark: "rgb(255 255 255 / 0.4)"
text-muted-light: "#595959"
text-muted-dark: "#a6a6a6"
map-default: "#ef4444"
map-selected: "#3b82f6"
map-confirmed: "#22c55e"
map-suggested: "#eab308"
map-cancelled: "#9ca3af"
typography:
display:
fontFamily: "Open Sans, ui-sans-serif, system-ui, sans-serif"
fontSize: "3rem"
fontWeight: 300
lineHeight: 1.05
title:
fontFamily: "Open Sans, ui-sans-serif, system-ui, sans-serif"
fontSize: "1.5rem"
fontWeight: 300
lineHeight: 1.25
body:
fontFamily: "Open Sans, ui-sans-serif, system-ui, sans-serif"
fontSize: "1rem"
fontWeight: 400
lineHeight: 1.5
label:
fontFamily: "Open Sans, ui-sans-serif, system-ui, sans-serif"
fontSize: "0.875rem"
fontWeight: 600
lineHeight: 1
micro:
fontFamily: "Open Sans, ui-sans-serif, system-ui, sans-serif"
fontSize: "0.75rem"
fontWeight: 600
lineHeight: 1.333
mono:
fontFamily: "Inconsolata, ui-monospace, monospace"
fontSize: "1rem"
fontWeight: 400
lineHeight: 1.5
rounded:
none: "0px"
full: "9999px"
spacing:
sm: "8px"
md: "16px"
lg: "24px"
xl: "40px"
components:
button-primary:
backgroundColor: "{colors.brand}"
textColor: "{colors.brand-foreground}"
rounded: "{rounded.none}"
padding: "8px 16px"
button-destructive:
backgroundColor: "#d93535"
textColor: "#ffffff"
rounded: "{rounded.none}"
padding: "8px 16px"
input-default:
backgroundColor: "transparent"
textColor: "{colors.background-dark}"
borderColor: "{colors.input-light}"
rounded: "{rounded.none}"
padding: "8px 12px"
tile:
backgroundColor: "{colors.brand}"
textColor: "{colors.brand-foreground}"
rounded: "{rounded.none}"
padding: "12px"
card-surface:
backgroundColor: "{colors.surface-light}"
rounded: "{rounded.none}"
padding: "16px"
card-surface-dark:
backgroundColor: "{colors.surface-dark}"
rounded: "{rounded.none}"
padding: "16px"
---

# Design System: Direcciones_V3

> **STATUS:** mundo Modern UI / Metro em migração. Telas migradas nesta rodada: **login**, **home (`app/(protected)/page.tsx`)** e **join (`app/join/[token]`)**. Tokens globais (`app/globals.css`), fonte e primitivos (`Button`, `Input`, `InputOTP`, `Skeleton`) já valem para o app todo; os demais componentes de tela migram nas próximas rodadas.

## Overview

App **mobile-first** com estética **Modern UI / Metro** (Windows Phone / Lumia): fundos puros (`#ffffff` no claro, `#000000` no escuro), superfícies planas em cinza neutro, **cantos retos em tudo** e hierarquia feita por **tipografia** — títulos em peso leve, rótulos micro em caixa alta. O laranja `#ff6828` é a única cor de marca e carrega ação primária e estados ativos.

O mundo empresta quatro coisas e só estas: **tipografia, paleta, densidade e um movimento assinatura** (o tile). Layout, navegação e controles continuam os padrões da web.

**Key Characteristics:**

- **The Pure Ground Rule.** Fundo de página é branco puro (claro) ou preto puro (escuro) — nunca off-white, nunca cinza de página.
- **The Tile Rule.** Blocos de navegação e ação são **tiles planos de canto reto**: um laranja (ação principal), um invertido (`bg-foreground text-background`) e neutros (`bg-card`). Sem sombra em repouso.
- **Contraste primeiro.** Texto `#000`/`#fff`, secundário `#595959`/`#a6a6a6` (≥7:1). Laranja **nunca** em texto pequeno: links usam `text-brand-muted` (`#b84f1a` claro / `#ff8f5e` escuro).
- **Tipografia Open Sans** (humana tipo Segoe UI): display e títulos de seção em `font-light` (300), ênfases em 600, rótulos micro em `uppercase tracking-widest`.
- **Listas com divisórias**, não caixas: `border-y border-border` + `divide-y`, hover em `bg-accent`.
- Bottom tab bar fixa no mobile (`md:hidden`) com 5 rotas + i18n (a navegação ainda migra visualmente).
- Fonte de inputs `16px` (anti-zoom iOS); safe-area-insets respeitados em elementos fixos.
- Semântica de mapa preservada: vermelho padrão/pendente, azul seleção, verde confirmado, amarelo sugerido, cinza cancelado.

## Colors

### Primary

- **Laranja Direcciones** (`#ff6828`): marca + ação primária — botões default, tile de ação, tab ativa, foco (`--ring`). **Foreground** em laranja é sempre `#2a1405` (≈6:1) — nunca `text-white`.
- **Laranja de texto** (`--brand-muted`): `#b84f1a` no claro (≈5:1) e `#ff8f5e` no escuro (≈9:1) para links e ações em texto.

### Meeting (Reuniões)

- **Azul Meeting** (`#1c69d4`): módulo Reuniões — bloco tint `bg-meeting/10` com borda `border-meeting/25`, botão sólido `bg-meeting text-white` (≈5.2:1), aba Reuniões da tab bar. **Texto azul** usa `--color-meeting-text`: `#1c69d4` no claro e `#7ab5f0` no escuro.
- Cores de seção do programa vêm do domínio (`meetingSectionMetaOf`) e não mudam.

### Neutral

- **Branco puro** (`#ffffff`): fundo claro de página (`--background`); **preto puro** (`#000000`): fundo escuro.
- **Tile / card** (`#f2f2f2` claro / `#1a1a1a` escuro): superfícies planas.
- **Elevado (popovers/modais)**: `#ffffff` / `#242424`.
- **Borda**: `#e0e0e0` (claro) / `rgb(255 255 255 / 0.14)` (escuro). **Borda de input**: `#8a8a8a` / `rgb(255 255 255 / 0.4)`.
- **Muted**: `#f2f2f2` / `#1f1f1f`; texto `--muted-foreground` `#595959` / `#a6a6a6`.
- **Destrutivo**: `#d93535` (claro) / `#f05b5b` (escuro).

### Named Rules

**The Orange Action Rule.** `#ff6828` é reservado para ações, tiles de ação e estados ativos. Texto sobre laranja usa `--color-brand-foreground` (`#2a1405`); `text-white` sobre laranja é proibido por baixo contraste. Em texto/link, usar `text-brand-muted`.

**The Flat Rule.** Superfícies são planas: sem gradiente, sem blur decorativo, sem sombra em repouso. Profundidade vem do contraste entre fundo e tile.

## Typography

**UI Font:** Open Sans (eixo variável 300–800; fallback: ui-sans-serif, system-ui).
**Mono Font:** Inconsolata (fallback: ui-monospace) — apenas dados técnicos (tokens, código).

**Character:** sans humanista com aperturas abertas (espírito do Segoe UI do Windows Phone). Contraste de peso é a ferramenta principal: leve (300) para display/títulos, semibold (600) para ênfase e ação, regular (400) para corpo.

### Hierarchy

- **Display** (300, 3rem, 1.05, `tracking-tight`): título do login. A home não tem título visível — o `h1` é `sr-only` e o mosaico de tiles é o protagonista.
- **Section** (300, 1.5rem): cabeçalhos de seção (`text-xl font-light`) — sem ícone, sem kicker.
- **Body** (400, 1rem, 1.5): texto principal.
- **Label** (600, 0.875rem): rótulos de campo e botões.
- **Micro** (600, 0.75rem, caixa alta, `tracking-widest`): kickers de seção e rótulos de campo (ex.: código de convite). Rótulos de tile usam `text-xs font-medium`, sem caixa alta.
- **Data** (600, `tabular-nums`): números de tile, horários de agenda.
- **Mono** (400, 1rem): dados técnicos.

## Layout

Mobile-first e **alinhado à esquerda** (colunas, não cartões centralizados): `max-w-md` para telas de ação (login, join, convite), `max-w-3xl` para painéis (home, admin), padding lateral `px-4`/`px-6`. Mosaico de tiles: `grid grid-cols-3 gap-2 gap-y-3` de altura fixa (`h-[600px] md:h-[700px]`, linhas `grid-auto-rows-[1fr]`) com tile largo em `col-span-2`. Respeita `safe-area-insets` em elementos fixos.

Espaçamento: `gap-8`/`space-y-8` entre blocos; `p-4`/`p-5` dentro de tiles; mais espaço acima de um título do que abaixo dele.

## Elevation & Depth

Sistema **totalmente plano**.

### Shadow Vocabulary

- **Repouso:** nenhuma sombra (nem `shadow-xs` em cards, inputs ou botões).
- **Drawer / Modal:** `shadow-2xl` (camadas flutuantes).
- **Marker:** `box-shadow: 0 2px 6px rgba(0,0,0,0.3)` — pins do mapa.

**The Flat-By-Default Rule.** Sombra só em camadas flutuantes; nunca como decoração de superfície em repouso.

## Shapes

**Cantos retos em todo o app:** `--radius: 0px` e escala `--radius-*` zerada em `app/globals.css` — cards, botões, inputs, modais e tiles são retangulares (`rounded-md/lg/2xl` resolvem para 0). `rounded-full` permanece apenas onde a forma é o significado: avatares e pins do mapa.

## Components

### Buttons

- **Shape:** retangular, altura `h-9` (padrão); CTAs de tela cheia `min-h-12 w-full` com `text-sm font-semibold`.
- **Primary (default):** `bg-primary text-primary-foreground` — laranja `#ff6828` com texto `#2a1405` (`hover:bg-primary/90`).
- **Outline:** `border border-input bg-background` — retângulo com borda visível, sem sombra.
- **Destructive:** vermelho `--destructive`, texto branco.
- **Focus:** `focus-visible:ring-[3px] focus-visible:ring-ring/50`.

### Tiles (movimento assinatura)

- **Ação principal:** `bg-brand text-brand-foreground p-3`; número `text-4xl font-semibold tabular-nums` (Meus cartões) ou `text-3xl` (tile admin), rótulo `text-xs font-medium` no rodapé do tile, ícone `size-6`/`size-8` no topo.
- **Invertido:** `bg-foreground text-background` — usado para ação secundária (novo endereço) e estados de sucesso.
- **Neutro:** `bg-card text-foreground` com ícone `text-brand` — navegação (administração).
- **Estado:** bloco `size-14 place-items-center` (laranja = ação, invertido = sucesso, `bg-destructive` = erro).
- Sem sombra, sem raio; pressão tátil `active:scale-[0.99]` com `transition-[color,background-color,transform] duration-100` (hover: `bg-accent` nos neutros, `bg-brand/90`/`bg-foreground/90` nos coloridos).
- Grid de altura fixa (ver Layout): as linhas encolhem quando o admin abre a quinta linha — por isso os números são `text-4xl` e não `text-6xl`, e não há `min-h-32` por tile.

### Lists

- **Divisórias:** `border-y border-border` na lista + `divide-y divide-border`; linhas `px-2 py-3`, hover `bg-accent`.
- **Coluna de dado:** `w-14 shrink-0 text-sm font-semibold tabular-nums`.

### Inputs / Fields

- **Style:** `h-9 rounded-md border border-input bg-transparent px-3 py-1` (raio resolve para 0), **sem sombra**; fonte `16px` (anti-zoom iOS).
- **Focus:** `focus-visible:border-brand focus-visible:ring-brand/30 focus-visible:ring-[3px]`.
- **OTP:** slots retangulares `border-input`, ativo com `border-ring` + ring.
- **Error / Disabled:** `aria-invalid:border-destructive`; disabled com `opacity-50`.

### Footer

- **Mobile (`< md`):** linha compacta — copyright + link Termos (`/condition` não existe no drawer, então o link não pode sumir do celular).
- **`md+`:** bloco completo (marca, navegação, copyright); `bg-card` + borda via `.footer-fixed` (`app/globals.css`), sem sombra. Hover dos links é `--brand-muted`, gated em `@media (hover: hover)`.

### Navigation (pendente de migração)

- **Desktop header:** `bg-background/80 backdrop-blur-md`, LanguageSelector segmentado retangulado (migrado), toggle de tema + menu.
- **Mobile:** drawer com itens; rodapé fixo com LanguageSelector e Sair.
- **Bottom tab bar (mobile):** fixa na base, 5 itens; ativo usa `text-brand` + `aria-current` (migrar para `text-brand-muted` na rodada de navegação).

## Do's and Don'ts

### Do:

- **Do** manter fundo `#ffffff`/`#000000` puros em páginas.
- **Do** usar tiles planos de canto reto para ação e navegação.
- **Do** usar `#ff6828` como ação primária e `text-brand-muted` para texto/link laranja.
- **Do** usar `text-brand-foreground` (`#2a1405`) sobre laranja — nunca `text-white`.
- **Do** usar `font-light` em display/títulos de seção e caixa alta em rótulos micro.
- **Do** aplicar `font-size: 16px` em inputs para evitar zoom no iOS.
- **Do** respeitar safe-area-insets em elementos fixos.

### Don't:

- **Don't** usar `text-white` sobre fundo laranja (contraste insuficiente).
- **Don't** usar `text-brand` para texto pequeno (2.9:1 no branco) — usar `text-brand-muted`.
- **Don't** reintroduzir cantos arredondados (`rounded-2xl`, `rounded-full`) em superfícies e controles.
- **Don't** usar sombras em repouso, gradientes ou blur decorativo.
- **Don't** usar neutros quentes (off-white `#faf8f5`, marrom `#161310`) em novos componentes.
- **Don't** remover o ring de foco (`ring-[3px]`) dos controles.
- **Don't** misturar texto espanhol e português na mesma UI — sempre via dicionários i18n.
