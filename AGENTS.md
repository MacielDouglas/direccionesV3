# AGENTS.md — Direcciones_V3

Diretrizes obrigatórias para qualquer agente que ler, criar ou modificar código neste repositório.

> **Regra zero:** este produto é um **PWA com aparência de app nativo**, não um site responsivo. Toda decisão de UI começa pelo comportamento de aplicativo instalado — toque, navegação, sheets, safe areas e resposta imediata — e só depois considera o desktop.

## Stack e Ferramentas

- **Runtime**: [Bun](https://bun.sh) — substitui o npm em 100% dos fluxos.
  - NUNCA use `npm`, `npx` ou `node` para instalar/rodar/gerenciar o projeto. Use `bun` e `bunx`.
  - Exemplos: `bun install`, `bun run dev`, `bunx prisma`, `bunx biome check`.
  - **Nunca gere, gaste ou comite `package-lock.json`**. O lockfile oficial é `bun.lock`.
- **Qualidade de código**: [Biome](https://biomejs.dev) — faz o papel de ESLint + Prettier.
  - NUNCA adicione ESLint, Prettier ou `eslint.config.*` no projeto.
  - Lint, formatação e organização de imports são feitos via Biome: `bunx biome check` e `bunx biome check --write`.
  - Todo código novo DEVE passar no Biome sem erros antes de ser considerado pronto.
- **Framework**: Next.js 16 (App Router, Turbopack, Server Actions).
- **UI**: Tailwind CSS 4, Radix UI, Shadcn UI. Não adicione libs de UI, de animação ou de gestos sem necessidade comprovada e aprovação do usuário.

## Arquitetura — Domain-Driven Design (DDD)

Layout oficial orientado a bounded contexts. Cada feature é um contexto autossuficiente com camadas:

```
features/<feature>/
  ├─ domain/        # Entidades, regras de negócio, schemas Zod, constantes, tipos de domínio
  ├─ application/   # Use cases, Server Actions, serviços de aplicação (orquestração)
  ├─ infrastructure/# Persistência, integrações externas da feature
  ├─ ui/            # Componentes e telas React (presentation)
  ├─ hooks/         # Hooks de cliente da feature
  ├─ utils/         # Funções puras auxiliares
  └─ types/         # Tipos TypeScript de fronteira (DTOs)
```

- `features/` → contexts por modulo (addresses, agenda, cards, map, surveys, invitations, user, navigation).
- `domains/` → lógica transversal compartilhada (auth, member, organization).
- `infrastructure/` → integrações externas globais (auth, storage R2).
- `server/` → queries e actions exclusivas do servidor.
- `lib/` → singletons compartilhados (Prisma, auth, utilitários).
- `prisma/` → schema e migrações.

Regras:
- Fluxo de dados unidirecional: **UI → Server Action → Application → Domain/Infrastructure → Prisma → PostgreSQL**.
- Dependências apontam para dentro: `ui` → `application` → `domain`. `domain` não depende de mais nada.
- Regra de negócio vive em `domain/`, nunca no componente.
- Nenhuma rota de API para mutações internas — tudo via Server Actions tipadas.
- Nunca importe diretamente `lib/prisma` fora das camadas `application`/`infrastructure`/`server`.

## App Shell e Navegação

O shell é a base da sensação nativa. Ele é único, persistente e nunca recarrega entre rotas.

- **Root shell**: `min-h-dvh` (`100dvh`), sem scroll no `body` quando houver scroller interno; conteúdo principal em um container com `overscroll-behavior: contain`.
- **Tab bar**: fixa na base, 5 rotas de topo, sempre visível nas rotas principais. Não esconder no scroll comum — apenas em telas imersivas (mapa em tela cheia, câmera, leitor). Alvo mínimo de 44px e `padding-bottom: env(safe-area-inset-bottom)`.
- **Header**: título grande (`large title`) que colapsa em barra compacta no scroll; material/blur atrás do conteúdo. Nunca uma moldura escura fixa envolvendo a página.
- **Navegação em pilha**: tocar em um item empurra uma tela filha; voltar usa o histórico do navegador (inclusive gesto/botão do sistema). Não use breadcrumbs nem barras de navegação web.
- **Sheets** para criar, editar, filtrar e confirmar. Use bottomsheet com snap points, handle visível, arraste para fechar e fundo escurecido. Não use `window.confirm`, `alert` ou diálogo central como padrão.
- **Tela cheia** apenas para câmera, mapa e captura de mídia.
- **Menu hambúrguer não é navegação principal no mobile.** Perfil, idioma, tema e itens administrativos ficam no menu secundário; o trabalho diário vive na tab bar.
- Toda rota deve restaurar posição de scroll ao voltar na pilha.

## Toque e Feedback

Toque não é mouse. A interface deve responder no instante em que o dedo encosta, não quando ele sai.

- Feedback de pressão em `:active`/`pointerdown`, com `transform: scale(0.97)` e transição de **100–160ms ease-out**. Nunca feedback apenas no `click`.
- `:hover` só existe dentro de `@media (hover: hover) and (pointer: fine)`. Nenhuma ação pode depender de hover para ser descoberta ou executada.
- `-webkit-tap-highlight-color: transparent` no `html`; cada controle compensa com seu próprio estado de pressão.
- `touch-action: manipulation` em botões, links e controles — remove o atraso de 300ms sem bloquear zoom.
- `user-select: none` e `-webkit-touch-callout: none` em **controles** (botões, tabs, chips, handles). Nunca no `body` nem em conteúdo que o usuário possa copiar.
- Alvos de toque de pelo menos **44×44px**, com espaçamento suficiente para não errar o vizinho.
- Haptics: `light` em troca de tab e seleção; `medium` em confirmação; `warning` em ação destrutiva. Nunca vibrar em scroll ou em cada caractere digitado.
- Ações destrutivas pedem confirmação em sheet, com o verbo explícito — nunca um "OK/Cancelar" genérico.

## Viewport, Safe Area e Teclado

- `viewport: { width: "device-width", initialScale: 1, viewportFit: "cover" }` — sem `maximumScale` nem `userScalable: false`.
- `env(safe-area-inset-*)` em tab bar, header fixo, sheets, toasts e footers. Sem `viewport-fit=cover`, o `env()` vale `0` e o layout quebra no iPhone.
- Altura: **`100dvh`** para shell, sheets e telas cheias; **`100svh`** para hero/login. Nunca `100vh` em shell ou elemento fixo no rodapé.
- Inputs com **fonte ≥16px** para o iOS não dar zoom. Corrija a causa; nunca desabilite o zoom.
- Teclado: use `inputmode` correto (`numeric`, `decimal`, `tel`, `email`), `enterkeyhint` (`send`, `search`, `done`, `next`) e `autocomplete` semântico.
- `interactive-widget=resizes-content` para o teclado redimensionar o layout no Android e o campo focado continuar visível.
- `theme-color` separado por `prefers-color-scheme`; atualize também ao alternar tema manualmente.

## Scroll e Gestos

- `overscroll-behavior: none` no `html`/`body`; `overscroll-behavior: contain` em scrollers internos (sheets, listas, chat).
- Nunca use `touchmove` + `preventDefault()` para travar scroll — quebra a rolagem e custa frames. Use `overscroll-behavior`.
- Carrossel horizontal: `touch-action: pan-y` e `scroll-snap-type: x mandatory`; prefira o scroll nativo da plataforma a um spring manual.
- Gestos customizados (drag-to-dismiss, slider, mapa) usam `touch-action: none` apenas na superfície que realmente controla todos os eixos.
- Scroll deve ter inércia nativa; não reimplemente momentum.
- O mapa não pode roubar o scroll da página fora da área do mapa.

## Movimento

- Movimento existe para orientar, não para decorar. A duração padrão é **150–250ms** para transições de estado e **250–350ms** para sheets e troca de tela.
- Use `ease-out` para entrada e `ease-in` para saída; sheets e bottomsheets usam mola/spring com interrupção em qualquer ponto.
- Animações de 60fps animam apenas `transform` e `opacity`. Nunca `height`, `width`, `top`, `left` ou `box-shadow` em loop.
- `prefers-reduced-motion: reduce` remove ou encurta animações não essenciais.
- Não anime ações de alta frequência (scroll, teclado, troca de caractere) nem transições de rota que atrasem a navegação.
- Toda transição deve ser interrompível pelo toque do usuário.

## Superfícies e Hierarquia

- Padrão iOS: fundo agrupado (`grouped background`) e listas com separadores `hairline`, não uma grade de cards web por toda parte.
- Materiais/blur no header e na tab bar; profundidade por camada e contraste, não por sombra pesada.
- Raio consistente por família (controles, células, sheets, pills). Não invente raios por tela.
- Sombras são resposta de estado (pressão, elevação flutuante) ou camadas temporárias. Nunca decoração permanente.
- Os tokens de cor, tipografia, raio e espaçamento vivem em `DESIGN.md` e em `app/globals.css`. Não crie valores locais paralelos.

## Tipografia e Números

- Escala tipográfica nativa, com hierarquia clara entre título grande, título de seção, corpo e legenda. Não use texto abaixo de 11px.
- Números que mudam (contadores, valores, datas) usam `font-variant-numeric: tabular-nums` para não deslocar o layout.
- Títulos e nomes longos truncam com `text-overflow: ellipsis`; nunca estouram o container nem quebram a tab bar.
- Conteúdo bilíngue (pt-BR/es) sempre via dicionários em `lib/i18n`. Nunca misture os dois idiomas na mesma tela.

## Estados

Toda tela precisa dos quatro estados, desenhados — não improvisados:

1. **Carregando**: skeleton com a mesma geometria do conteúdo final. Spinner só para ações pontuais, nunca para a tela inteira.
2. **Vazio**: ícone, uma frase que explica o valor e uma ação primária clara.
3. **Erro**: mensagem inline no contexto, com ação de tentar de novo. Toast para erro global.
4. **Offline**: banner persistente e discreto, com indicação do que está em cache; a UI continua navegável.

- Mutações otimistas têm rollback visível quando falham.
- Nunca bloqueie a tela inteira com um overlay de loading sem necessidade.

## PWA e Instalação

- O app deve funcionar em modo `standalone`, sem depender de chrome do navegador.
- `manifest.webmanifest` e metadados (`apple-mobile-web-app-*`, `theme-color`, `color-scheme`) fazem parte da entrega de qualquer tela.
- Teste a tela instalada, não só a aba do navegador: safe areas, status bar, splash e altura mudam.
- Conteúdo crítico do campo deve abrir offline a partir do cache; o mapa é progressivo e pode falhar sem derrubar a tela.
- Instalação e atualização do service worker não podem interromper uma tarefa em andamento.

## Acessibilidade

- Foco visível em todos os controles (`focus-visible` com ring da marca); nunca remova o outline sem substituto.
- Todo ícone-botão tem `aria-label`. Toda imagem tem `alt` significativo ou `alt=""` se decorativa.
- Estrutura semântica: `nav`, `main`, `header`, `dialog`, `aria-current="page"` na navegação ativa.
- Contraste mínimo AA no claro e no escuro, inclusive sobre o laranja da marca.
- Toque, teclado e leitor de tela são todos caminhos de primeira classe.
- `prefers-reduced-motion` e `prefers-contrast` são respeitados.

## Desempenho

- **Público de 98% mobile** (iPhone, Motorola Moto G, Samsung Galaxy S), densidade média **~420 dpi**, conexões frequentemente lentas. Lógica de listagem e carregamento deve ser assumida como lenta.
- Otimizar para **mobile-first**:
  - Lazy-load de código pesado (ex.: bundle do Mapbox só quando necessário).
  - Cache agressivo de imagens R2 e tiles Mapbox (via PWA/Workbox configurado em `next.config.ts`).
  - Compressão automática de uploads de imagem (R2) e conversão HEIC→JPEG.
  - Preferir componentes do servidor; hidratar apenas o necessário.
  - Evitar re-renders e bundles grandes; monitorar tamanho.
- Animações e gestos rodam na composição (`transform`/`opacity`) e não podem bloquear a thread principal.
- Nunca introduza uma dependência pesada para um efeito que CSS resolve.

## Responsividade até Desktop

- A base é o mobile; desktop é aprimoramento progressivo do **mesmo shell**, não um layout web diferente.
- Use breakpoints `md`/`lg`/`xl` do Tailwind para ampliar conteúdo, não para reconstruir a navegação.
- Em telas largas, o shell mantém largura confortável (coluna centrada ou dois painéis), com a tab bar convertida em navegação lateral persistente.
- A UI precisa ser agradável de 320px a 1920px+.

## Segurança (prioridade crítica)

- **`.env` é proibido**: nunca leia, abra, imprima ou inclua variáveis de ambiente em resposta, log ou commit.
- Nunca exponha secrets em código, logs, console ou resposta ao usuário.
- Toda Server Action DEVE validar sessão e permissão (via `lib/autorize.ts`). Validação no servidor é a barreira definitiva — o `RoleGuard` no cliente é só UX.
- Valide TODA entrada com Zod antes de persistir.
- Nunca confie em dados vindos do cliente (IDs, slugs, role) sem revalidar no servidor.
- `NEXT_PUBLIC_*` é público por definição; demais variáveis ficam exclusivamente no servidor.
- Use URLs pré-assinadas para upload (R2) — nunca receba upload direto.

## Comandos Padrão

| Comando                          | Descrição                              |
| -------------------------------- | -------------------------------------- |
| `bun install`                    | Instala dependências (gera `bun.lock`) |
| `bun run dev`                    | Dev server (Turbopack)                 |
| `bun run build`                  | Build de produção                      |
| `bun run start`                  | Servidor de produção                   |
| `bun run lint`                   | Biome check (lint + format)            |
| `bun run lint:fix`               | Biome check --write (auto-fix)         |
| `bunx prisma generate`           | Regenera o cliente Prisma              |
| `bunx prisma migrate dev`        | Cria e aplica migração                 |
| `bunx prisma migrate deploy`     | Aplica migrações em ambiente novo      |
| `bunx prisma studio`             | Interface do banco                     |
| `bun run typecheck`              | `tsc --noEmit`                         |

## Checklist de PR — sensação nativa

Antes de considerar uma tela pronta, confirme:

- [ ] Abre em `standalone` sem chrome do navegador e respeita notch, home indicator e status bar.
- [ ] Tab bar e header fixos usam `env(safe-area-inset-*)`; nenhum `100vh` no shell.
- [ ] Todo controle responde no `:active`/`pointerdown`, com alvo ≥44px.
- [ ] Nenhum `:hover` fora de `@media (hover: hover) and (pointer: fine)`.
- [ ] Nenhum flash cinza/azul no toque; `touch-action: manipulation` nos controles.
- [ ] Inputs com 16px, `inputmode` e `enterkeyhint` corretos; teclado não cobre o campo.
- [ ] Sheet substitui diálogo web; confirmar/editar não abre modal central.
- [ ] Carregando, vazio, erro e offline existem e foram vistos.
- [ ] Scroll sem pull-to-refresh acidental e sem scroll chaining entre camadas.
- [ ] Animação só com `transform`/`opacity`, interrompível, e `prefers-reduced-motion` respeitado.
- [ ] pt-BR e es testados; nada quebra com texto longo.
- [ ] Testado em hardware real (iPhone e Android), não só no emulador.

## Restrições de Ambiente

- **Nunca acessar a unidade `C:`** do sistema.
- **Nunca ler `.env`**.
- Qualquer decisão não coberta por este documento deve ser perguntada ao usuário antes de executar.
