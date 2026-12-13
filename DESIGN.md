---
name: Direcciones_V3
description: "PWA de trabalho de campo com aparência e comportamento de app nativo. Neutros do Meeting com um único laranja #FF6828 de ação."
colors:
  brand: "#ff6828"
  brand-foreground: "#121214"
  brand-muted: "#a1441a"
  background-light: "#ffffff"
  background-dark: "#0a0a0b"
  foreground-light: "#111113"
  foreground-dark: "#f5f5f4"
  card-light: "#ffffff"
  card-dark: "#141417"
  secondary-light: "#f3f3f1"
  secondary-dark: "#1c1c20"
  border-light: "#e5e5e1"
  border-dark: "#26262b"
  muted-foreground-light: "#63636b"
  muted-foreground-dark: "#a3a3ab"
  input-light: "#e5e5e1"
  input-dark: "#26262b"
  success-light: "#12805c"
  success-dark: "#3ddc97"
  warning-light: "#9a6200"
  warning-dark: "#ffb224"
  destructive-light: "#d92d20"
  destructive-dark: "#f97066"
  meeting-light: "#1660c7"
  meeting-dark: "#7aa7f8"
  focus-light: "#a1441a"
  focus-dark: "#ff8a52"
  scrim: "rgba(10,10,11,0.42)"
  skeleton-light: "#ededea"
  skeleton-dark: "#1f1f24"
  map-default: "#ef4444"
  map-selected: "#3b82f6"
  map-confirmed: "#22c55e"
  map-suggested: "#eab308"
  map-cancelled: "#9ca3af"
typography:
  large-title:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, Arial, Helvetica, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  action:
    fontFamily: "Geist, Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
  compact-title:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Geist, Arial, Helvetica, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
  meta:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "14px"
  xl: "16px"
  sheet: "24px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  tabbar: "83px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-foreground}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "50px"
  button-secondary:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.foreground-light}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "50px"
  list-cell:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.foreground-light}"
    rounded: "0"
    padding: "0 16px"
    height: "56px"
  sheet:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.foreground-light}"
    rounded: "{rounded.sheet}"
    padding: "0 16px 24px"
  segmented-control:
    backgroundColor: "{colors.secondary-light}"
    rounded: "{rounded.sm}"
    padding: "2px"
    height: "32px"
  input-field:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.foreground-light}"
    rounded: "{rounded.md}"
    height: "50px"
  tab-bar:
    backgroundColor: "{colors.background-light}"
    rounded: "0"
    height: "49px"
  header-mark:
    rounded: "{rounded.md}"
    size: "44px"
---

# Design System: Direcciones_V3

## Overview

**North Star: "App instalado, não página web"**

O Direcciones herda a linguagem visual do **Meeting** — neutros, tipografia precisa, contenção e um único acento funcional — mas troca a gramática de documento por uma de **aplicativo nativo**. Nada na tela deve lembrar um site: não há moldura, não há breadcrumb, não há card flutuando no vazio. Existem telas empilhadas, títulos grandes que colapsam, listas agrupadas, sheets que sobem do rodapé, tab bar fixa e resposta imediata ao toque.

O assunto é trabalho de campo: onde ir, o que registrar. O chão é branco ou quase preto; a hierarquia vem de camadas tonais e hairlines. O **laranja `#ff6828`** é a única cor de ação — nunca decoração, nunca fundo de seção.

**Key Characteristics:**
- Silhueta de app iOS/Android: large title, lista agrupada, tab bar, sheet, FAB.
- Neutro primeiro: superfícies sem cor; cor carrega significado.
- Um laranja funcional, com texto sempre em tinta escura sobre ele.
- Tipografia sans nativa em caixa normal; corpo direto, números tabulares.
- Movimento de mola, interrompível, só em `transform`/`opacity`.
- 98% do uso com uma mão, conexão ruim e sol na tela.

## Foundation — gramática de app nativo

### Primitivas (tradução React Native → web)

| Primitiva nativa | No Direcciones | Regra |
| --- | --- | --- |
| `Screen` / `View` | shell de `100dvh`, sem scroll no `body` | um scroller por tela |
| `ScrollView` | main com `overscroll-behavior: contain` | inércia nativa, nunca momentum manual |
| `FlatList` agrupada | lista com hairlines (`.inset-list` a criar) | cabeçalho de grupo em 13px secundário |
| `LargeTitle` | header grande que colapsa | título 36px → barra de 56px no scroll |
| `Stack` navigation | rotas do App Router, push/back do navegador | sem animação que atrase o toque |
| `TabBar` | tab bar fixa, 49px + safe area | nunca se esconde no scroll comum |
| `Modal` / `Sheet` | bottomsheet com snap points | handle visível, arraste para fechar |
| `ActionSheet` | sheet de confirmação | substitui `window.confirm` |
| `SegmentedControl` | trilho com opção ativa elevada | mesma gramática para abas e filtros |
| `Pressable` | classe `.press` + `:active` | resposta em `pointerdown`, nunca no `click` |
| `ActivityIndicator` | spinner só em ação pontual | tela inteira usa skeleton |
| `Haptics` | `navigator.vibrate` + fallback visual | leve/médio/aviso, nunca em scroll |

### Regras de comportamento

1. **Toque primeiro, ponteiro depois.** `:hover` só dentro de `@media (hover: hover) and (pointer: fine)`. Nenhuma ação pode depender de hover.
2. **Resposta no encosto do dedo.** Todo controle tem estado de pressão (`scale(0.97)` + mudança tonal) em 100–160ms. Feedback apenas no `click` é proibido.
3. **Alvo de 44×44px.** Célula de lista inteira é tocável, não só o texto. Espaçamento impede erro no vizinho.
4. **Navegação de sistema.** Voltar é o gesto/botão do aparelho, não um botão "Voltar ao início". Nada de breadcrumb.
5. **Sem chrome de site.** Nenhum header de navegador, banner fixo promocional, ou sidebar no mobile. Em telas largas, a tab bar vira navegação lateral do mesmo shell.
6. **Estado do aparelho é design.** Safe area, teclado, offline, tema e `prefers-reduced-motion` fazem parte do componente, não são polimento.

## Colors

Branco e tinta no claro; preto profundo no escuro. Um único laranja carrega ação, seleção e marca.

### Ação
- **Laranja Direcciones** `#FF6828` — CTA, seleção ativa, marca, foco de ênfase, FAB.
- **Tinta sobre laranja** `#121214` — único texto permitido sobre o acento. Branco sobre laranja reprova (≈2.9:1) e é proibido, inclusive em ícones.
- **Laranja de texto** `#A1441A` (claro) / `#FF8A52` (escuro) — quando o laranja precisa ser palavra pequena ou ícone sobre o chão; é também a cor do anel de foco.

### Neutros (do Meeting)
| Papel | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| Chão | `#FFFFFF` | `#0A0A0B` | fundo do shell e dos grupos |
| Tinta | `#111113` | `#F5F5F4` | texto principal, títulos |
| Card | `#FFFFFF` | `#141417` | células, cartões, sheets |
| Secundário | `#F3F3F1` | `#1C1C20` | campos, trilhos, ícones ativos, skeleton |
| Hairline | `#E5E5E1` | `#26262B` | separadores e bordas de 1px |
| Texto secundário | `#63636B` | `#A3A3AB` | metadados, descrições, rótulo de grupo |
| Scrim | `rgba(10,10,11,0.42)` | `rgba(0,0,0,0.55)` | fundo atrás de sheet e drawer |

### Semáforos
- **Êxito** `#12805C` / `#3DDC97` — confirmado, salvo, sincronizado.
- **Aviso** `#9A6200` / `#FFB224` — pendente de revisão, atenção.
- **Perigo** `#D92D20` / `#F97066` — erro e ação destrutiva.
- **Cor de texto sobre suave:** `#0F6E4F`, `#8A5800`, `#C0271B` no claro; no escuro valem os próprios semáforos. Nunca use o tom base como texto sobre a caixa suave.

### Módulo Reuniões
`#1660C7` (texto no claro) / `#7AA7F8` (no escuro), preenchimento `#1C69D4`. É a única exceção ao laranja e existe porque o módulo Meeting tem identidade própria; não se espalha para o resto do app.

### Map
Pendente `#EF4444`, selecionado `#3B82F6`, confirmado `#22C55E`, sugerido `#EAB308`, cancelado `#9CA3AF`. São cores semânticas de dado, fora do sistema de marca.

### Named Rules
**The One Orange Rule.** Laranja só em ação, seleção, marca e FAB. Nunca como fundo de seção, título, borda decorativa ou gradiente.
**The Neutro Primeiro Rule.** O chão é neutro. Se uma superfície precisa de cor para se distinguir, o problema é a hierarquia tonal.
**The Tinta sobre Laranja Rule.** Texto e ícone sobre `#FF6828` são `#121214`. Sem exceção.

## Typography

**Body/UI:** Geist (400/500/600/700; fallback Arial, Helvetica, sans-serif).
**Large title:** pilha nativa (`ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto…`), sem webfont de display.
**Mono:** Geist Mono, exclusivamente para tokens, coordenadas e valores tabulares.

**Character:** sans precisa em caixa normal. Título é peso e tamanho, nunca caixa alta. Corpo curto e direto para operar com uma mão no sol.

### Hierarchy
- **Large title** (600, 2.25rem / 36px, 1.1, tracking −0.02em): título do topo da tela, um por tela; colapsa para 17px/600 na barra compacta.
- **Headline** (600, 1.25rem / 20px, 1.3, tracking −0.01em): título de sheet, cartão e diálogo.
- **Body** (400, 0.9375rem / 15px, 1.5): texto corrido, descrição, valor de célula. Mínimo de 16px em campos de digitação.
- **Label** (500–600, 0.75rem / 12px, 1.4): tab bar, badges, micro-rótulos e cabeçalho de grupo.
- **Meta** (500, 0.8125rem / 13px, `tabular-nums`): datas, contagens, coordenadas e distâncias.

### Regras
- Nada abaixo de 11px.
- Todo número que muda usa `tabular-nums` (`.tabular`).
- Título e nome longo truncam com reticências; nunca estouram a tab bar nem a célula.
- Texto em pt-BR e es via dicionários; não misture idiomas na mesma tela.
- Caixa alta não é voz do sistema; ênfase vem de peso e tamanho.

## Layout

### Shell
- Coluna única, gutter de 16px, `max-w-md` no celular; amplia para `max-w-2xl` (tablet) e dois painéis em `lg`.
- `100dvh` no shell, sem scroll no `body`; o conteúdo rola em um único container com `overscroll-behavior: contain`.
- Respiro inferior igual à altura da tab bar (49px) + safe area + 16px, para a última célula nunca ficar sob a barra.

### Safe area e alturas
| Chrome | Altura | Insets |
| --- | --- | --- |
| Barra compacta | 56px | `env(safe-area-inset-top)` |
| Header com large title | 96px + inset | título desce até a hairline |
| Tab bar | 49px + home indicator | `env(safe-area-inset-bottom)` |
| Sheet | conteúdo + 24px | `env(safe-area-inset-bottom)` |
| Toast | auto | topo e base com inset |

### Listas
Lista agrupada é a unidade estrutural: grupo com cabeçalho de 13px em texto secundário, células de 56px (mínimo 48px), hairline de 1px entre células — nunca entre célula e borda do grupo. Célula de múltiplas linhas cresce em 8px por linha adicional. Cartões só quando o conteúdo é realmente um objeto (endereço, registro, reunião), com `p-4` e `rounded-xl`.

### Desktop
Desktop é ampliação do mesmo shell, não outro produto: a tab bar vira navegação lateral persistente, a coluna centraliza em 42–56rem e os sheets passam a popover ancorado. Nunca reconstrua a navegação nem reintroduza header de site.

## Elevation & Depth

Profundidade é tonal e material, não sombra difusa.
- **Nível 0 — chão:** neutro puro, sem sombra. Grupos e células.
- **Nível 1 — cartão:** `rounded-xl border border-border bg-card`, sombra só quando flutua sobre o chão.
- **Nível 2 — chrome:** header e tab bar translúcidos (`bg-background/90` + `backdrop-blur-xl`) com hairline de 1px.
- **Nível 3 — sheet/drawer:** `shadow-2xl` sobre scrim; é a única sombra alta do sistema.
- **Pressão:** sombra interna/tonal sutil como resposta ao toque, 100–160ms.

**The Sombra É Estado Rule.** Sombra sinaliza elevação real ou pressão. Em repouso, tudo é plano ou tonal.

### Named Rules
**The Hairline Rule.** Separação dentro de grupo é 1px de `border`; separação entre grupos é espaço em branco. Nunca os dois juntos.

## Shapes

- **6px** micro-superfícies, indicadores e badges pequenos.
- **8px** chips e trilho segmentado.
- **12px** controles: botões, tiles de header, inputs, linhas de menu.
- **16px** células agrupadas, cartões e popovers.
- **24px** sheet e drawer (cantos superiores).
- **999px** apenas pílulas funcionais de estado e avatar.

Bordas de 1px na cor de linha; sem clipes decorativos, sem cantos diferentes para o mesmo papel.

## Components

### Screen & Large Title
Toda tela abre com um large title (36px/600) e, no máximo, uma linha de meta de 13px tabular. Ao rolar, o título colapsa em barra compacta de 56px com o nome em 17px/600 e blur atrás — sem pular, sem duplicar título visível. A ação de topo (ícone de 44px) nunca sai da barra. Voltar é um chevron de 44px alinhado à esquerda.

### Header
Barra de 56px acima do título; `bg-background/90` + `backdrop-blur-xl`, `border-b` hairline. Esquerda: tile da marca (44px, raio 12) ou chevron de volta; centro: nome curto da tela na barra compacta; direita: pill offline (quando aplicável), tema e menu (44px cada). Nunca uma moldura escura envolvendo a página.

### Tab bar
Fixa na base, `49px + safe area`, `bg-background/95` com blur e hairline superior. Ícone de 22px e rótulo de 11px/500; item ativo em laranja com halo tonal discreto, inativo em texto secundário. Cinco rotas de topo, sempre visíveis no scroll comum; some apenas em tela imersiva (mapa cheio, câmera, leitor). Alvo de cada item ocupa a largura da coluna, mínimo 44px.

### Lista agrupada (Cell)
Célula de 56px, fundo `card`, `px-4`, hairline inferior. Esquerda: ícone de 24px em tile de 8px (opcional); centro: rótulo 15px e descrição 13px secundária; direita: valor em 15px, badge ou chevron de 16px em texto secundário. Toque em qualquer ponto da linha dá feedback de pressão e abre o destino. Linhas destrutivas usam perigo como cor do texto, nunca fundo vermelho permanente.

### Action Button
50px de altura, raio 12, fundo `#FF6828`, texto 16px/600 em `#121214`, ícone de 18px. Pressão `scale(0.97)` em 140ms; ao soltar, retorna com mola. Foco visível com anel `#A1441A` (claro) / `#FF8A52` (escuro). Full-width dentro de sheet e formulário; nunca duas ações primárias lado a lado.

### Botões secundários
- **Secundário:** fundo `secondary`, texto em `foreground`, mesma altura do primário.
- **Ghost:** só texto em `foreground` ou laranja, 44px de alvo, sem borda.
- **Destrutivo:** fundo `destructive` com texto branco, usado somente dentro de sheet de confirmação.
- **FAB:** 56px, circular, laranja, sombra de elevação real, ícone de 24px. Só existe quando a ação principal é criar; não convive com CTA primário na mesma tela.

### Segmented Control
Trilho de 32px em `secondary`, raio 8, padding de 2px. Opção ativa em `card` com sombra mínima e texto 500→600; inativa em texto secundário. A transição do indicador é mola de 220ms e pode ser interrompida. Mesma gramática para abas, filtros e ordenações — nunca misture com pills.

### Sheet / Bottom Sheet
Sobe do rodapé, raio 24 nos cantos superiores, fundo `card`, scrim `rgba(10,10,11,0.42)`. Handle de 36×5px em `border` no topo; snap points em 50% e 90%; arraste contínuo com o dedo e dispensa por velocidade. Título em 20px/600, ações no rodapé com o primário em 50px. Usado para criar, editar, filtrar e confirmar — nunca `window.confirm`/`alert` nem diálogo central no mobile. Ao abrir: 14px de subida + fade em 360ms, interrompível a qualquer momento.

### Action Sheet (confirmação)
Ação destrutiva pede confirmação em sheet com o verbo explícito ("Excluir endereço"), botão de perigo em 50px e "Cancelar" em ghost abaixo. Nunca "OK/Cancelar" genérico; a vibração de aviso acompanha apenas a confirmação da ação destrutiva.

### Input / Field
50px, raio 12, fundo `secondary` no formulário (ou `card` com hairline quando em célula), texto `foreground`, placeholder `muted-foreground`. Fonte de 16px em `text`, `search`, `date`, `time`, `number`, `tel` e `textarea` para o iOS não dar zoom. Foco: borda/anel migra para o laranja de foco, sem brilho decorativo. Erro: caixa em perigo suave com borda de perigo e mensagem inline de 13px. `inputmode`, `enterkeyhint` e `autocomplete` sempre corretos.

### Card
`rounded-2xl border border-border bg-card p-4`, sem sombra em repouso. É unidade de objeto (endereço, reunião, registro), não de formulário nem de lista. Nunca use card como célula: lista agrupada é o padrão.

### Badge / Pill
8px de raio, altura 20–24px, texto 12px/500, padding 2×8. Default em laranja com tinta, neutro em `secondary`, outline com hairline, semáforos em suave + tom de texto aprovado. Estado nunca é comunicado só por cor: sempre acompanha rótulo curto.

### Avatar
34px em lista, 44px em perfil, circular. Iniciais em `secondary` com tinta; foto com ring hairline. Convenções de domínio (rosa/céu) permanecem como dado, não como acento do sistema.

### Toast
No topo, abaixo da safe area, largura do conteúdo (máx. 22rem), raio 12, fundo `card` com hairline e sombra de elevação. Ícone semafórico + texto de 14px + ação opcional. Auto-dismiss em 4s; erro global não desaparece antes de o usuário ler.

### Ícone / marca
Tile escuro (`#0A0A0B` com gradiente sutil) de raio 12 (≈24% relativo), glifo laranja em relevo (extrusão + bisel claro + sombra interna). Arquivo único: `public/Logo.svg`. PNGs, `favicon.ico`, ícones de PWA e splash derivam do mesmo vetor; `maskable` e `apple-touch` usam variante full-bleed. Nunca redesenhe a marca por tela.

## Motion

Movimento orienta, não decora. Toda animação usa mola e é interrompível pelo toque.

| Contexto | Duração | Curva |
| --- | --- | --- |
| Pressão / estado | 120–160ms | ease-out |
| Troca de aba e seleção | 200ms | mola suave |
| Empurrar tela (push) | 280ms | mola |
| Sheet abrir/fechar | 320–360ms | `cubic-bezier(0.32, 0.72, 0, 1)` |
| Colapso do large title | vinculado ao scroll | sem animação própria |
| Skeleton | 1.2s loop | ease-in-out em opacidade |

Regras:
- Só `transform` e `opacity`. Nunca animar `height`, `width`, `top`, `left` ou `box-shadow` em loop.
- Nada de animação em scroll, digitação ou abertura de rota que atrase a navegação.
- `prefers-reduced-motion: reduce` remove deslocamentos e mantém só fade curto.
- Movimento nunca é a única confirmação de uma ação.

## Gestures & Haptics

- **Arraste de sheet:** 1:1 com o dedo, resistência decrescente, dispensa por velocidade ou distância; pode ser pego no meio da animação.
- **Carrossel horizontal:** scroll nativo com `scroll-snap-type: x mandatory` e `touch-action: pan-y`; nunca spring manual.
- **Mapa:** `touch-action: none` só na superfície do mapa; fora dele o scroll da página funciona. Nunca reimplemente inércia.
- **Pull-to-refresh:** desligado por padrão (`overscroll-behavior: none`); quando existir, é intencional e com indicador próprio.
- **Haptics:** `light` em troca de aba e seleção; `medium` em salvar/confirmar; `warning` em ação destrutiva. Nunca em scroll, teclado ou cada caractere. Onde a API não existir, a confirmação é apenas visual — o layout não depende da vibração.

## States

Toda tela entrega os estados desenhados, não improvisados:

1. **Carregando** — skeleton com a geometria final (large title, cabeçalho de grupo, células de 56px). Spinner só em ação pontual; a tela inteira nunca fica bloqueada por overlay.
2. **Vazio** — ícone de 32px em tile neutro, uma frase que explica o valor, uma ação primária. Sem ilustração decorativa.
3. **Erro** — mensagem inline no contexto com "Tentar de novo"; toast só para falha global. Nunca tela branca.
4. **Offline** — pill persistente no header e faixa fina sob a barra indicando o que está em cache; a UI continua navegável e as leituras continuam abrindo.
5. **Otimista** — mutação aparece na hora e faz rollback visível (voltando o valor e mostrando toast) se o servidor recusar.

## Accessibility

- Foco visível em todo controle: anel de 2px com `outline-offset: 2px` na cor de foco; nunca remova o outline sem substituto.
- Todo ícone-botão tem `aria-label`; toda imagem tem `alt` significativo ou `alt=""`.
- Semântica: `header`, `nav`, `main`, `dialog`, `aria-current="page"` no item ativo.
- Contraste AA em claro e escuro, inclusive sobre o laranja (`#121214`).
- Toque, teclado e leitor de tela são caminhos de primeira classe; o sheet prende o foco e devolve ao elemento de origem ao fechar.
- `prefers-reduced-motion` e `prefers-contrast` respeitados.

## Do's and Don'ts

### Do
- **Do** abrir toda tela com um large title único e uma linha de meta curta.
- **Do** usar lista agrupada + hairline como estrutura padrão; card só para objeto.
- **Do** reservar o laranja para ação, seleção, marca e FAB.
- **Do** usar sheet com snap points para criar, editar, filtrar e confirmar.
- **Do** dar feedback de pressão no `:active` e manter alvos de 44px.
- **Do** respeitar `env(safe-area-inset-*)` e `100dvh` em todo chrome fixo.
- **Do** animar apenas `transform`/`opacity`, com mola interrompível.
- **Do** testar na tela instalada, em iPhone e Android reais, com conexão lenta.
- **Do** gerar qualquer ícone novo a partir de `public/Logo.svg`.

### Don't
- **Don't** usar caixa alta como voz de interface.
- **Don't** usar menta, gradiente de texto, brilho colorido ou sombra decorativa.
- **Don't** criar acentos fora do laranja e dos semáforos; o azul só existe no módulo Reuniões.
- **Don't** colocar texto branco sobre o laranja.
- **Don't** usar `100vh`, posicionamento fixo sem safe area ou moldura de header escura.
- **Don't** esconder a tab bar no scroll comum nem usar hambúrguer como navegação principal no mobile.
- **Don't** abrir `window.confirm`, `alert` ou diálogo central como padrão.
- **Don't** depender de hover para descobrir ou executar uma ação.
- **Don't** bloquear a tela inteira com overlay de loading.
- **Don't** reimplementar momentum, spring de scroll ou feedback tátil em cada caractere.
- **Don't** redesenhar o ícone por tela: a marca é um ativo único.
