---
version: 1
slug: "app-hub-page-tsx"
primary_target: "app/(protected)/hub/page.tsx"
related_targets: []
---

# Hub — seletor de aplicativos

**Modo:** Operate (o visitante completa uma tarefa: escolher por onde continuar). Build code-led.
**Público:** membro logado de uma congregação, em celular, uma mão, conexão lenta.
**Trabalho:** reconhecer-se na saudação, confirmar a organização, escolher Direcciones ou Meeting.
**Prova/conteúdo:** nome real do usuário, nome real da organização, dois módulos com suas cores de marca.
**Restrições:** vive dentro do shell protegido (header + tab bar); os dois tiles navegam (Direcciones → `/org/[organizationSlug]`, Meeting → `/org/[organizationSlug]/meeting`); opção de instalação só aparece quando o PWA não está instalado; pt-BR e es; safe areas; dark mode.

## Direction contract

**THESIS:** O hub é um *launcher*, não um dashboard — ele recusa a grade padrão de cards iguais com ícone + título + texto e faz os dois módulos lerem como dois aplicativos instalados de campos de cor opostos (laranja vs azul) sobre um chão neutro; a saudação é a única voz da tela e a organização é uma linha de identidade, não um cabeçalho de site.

**OWN-WORLD:** chão neutro `#FFFFFF` / `#0A0A0B`, tinta `#111113`, texto secundário `#63636B`, hairline `#E5E5E1`; dois campos de cor cometidos — Direcciones `#FF6828` com tinta `#121214` (nunca branco) e Meeting `#1C69D4` com tinta branca; raio 16px nos tiles, 12px nos controles; Geist no corpo, sans nativa 36/600 no large title; sem sombra em repouso, sombra só como resposta de pressão; um único momento de entrada orquestrado em `transform`/`opacity`.

**STORY:** o membro entra depois do login, lê "Bom dia, Jonas", reconhece a congregação na linha de identidade, entende que há exatamente dois aplicativos, toca em Direcciones e segue; Meeting lê como "Em breve" sem navegar; se o PWA não estiver instalado, o painel de instalação aparece logo abaixo dos tiles.

**FIRST VIEWPORT:** mobile 390×844 — tile da marca de 44px no topo à esquerda; large title com a saudação em palavras escalonadas; uma linha curta de sub-título em texto secundário; rótulo de grupo "Sua congregação" + linha de identidade com tile de inicial; rótulo de grupo "Aplicativos" + grade de 2 colunas com dois tiles de ~173×210 (Direcciones à esquerda, Meeting à direita); o painel de instalação fica abaixo da grade, visível sem rolagem em telas altas e a um scroll curto em telas baixas. A ação primária (tile Direcciones) está na metade superior da tela.

**FORM:** launcher de dois campos de cor cometidos sobre chão neutro — posição 1 da lista; `seed: none (pinned)`, pelas palavras do pedido: "duas opções de escolha: Primeiro Direcciones e segundo Meeting", "Essas duas opções deve ser dois cards incríveis e bonitos", "a cor de destaque do direcciones é #ff6828 e do Meeting é #1c69d4", "mensagem de saudação animada", "deve indicar a que organização (congregação) o usuário pertence".

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
