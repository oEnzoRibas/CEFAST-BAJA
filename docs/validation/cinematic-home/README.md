# Home cinematográfica — revisão de 2026-11-13

Escopo: primeira etapa do briefing, hero e Home. Decisões/plano: [ADR-0008](../../adr/ADR-0008-cinematic-home.md). O organograma gráfico e o redesign das demais páginas permanecem etapas futuras. As sete rotas são preservadas.

## Antes e depois

- [Antes: estúdio com texto lateral](../cad-studio/studio-desktop.png).
- [Depois: hero central e cabeçalho integrado](home-1440.png).
- [Tablet](home-768.png), [mobile 390 px](home-390.png), [mobile 320 px](home-320.png).
- [Capítulo terreno](home-terrain.png) e [capítulo equipe](home-team.png).

Inspeção visual levou à correção do cabeçalho branco herdado, redução da contribuição de luz do piso e ajuste de câmera mobile para não coincidir com o título. O render off-road é oficial e explicitamente rotulado; não é foto de pista nem cenário 3D interativo. A resolução dos renders disponíveis limita o detalhe em tela grande. Não foram acrescentadas imagens fictícias de oficina ou integrantes.

## Implementado

Hero central em grafite, tipografia editorial, navegação de ambientes Estúdio/Técnica/Terreno e console contextual de subsistemas. PMREM de RoomEnvironment gera iluminação/reflexos sem HDR externo. ACES/sRGB explícitos. Modo técnico wireframe. ScrollTrigger coordena câmera e recorte lateral de conteúdo; aproximação final destaca peças de suspensão já identificadas. Terreno usa paralaxe e equipe usa deslocamento editorial, ambos com cleanup e preferência de movimento reduzido. Fluxo termina em parcerias, recrutamento, apoio e blog.

## Validação

Sete testes Chromium/SwiftShader passaram. Cobrem manifesto e hash, modelo real, scroll de câmera, fallback de rede e perda de WebGL, navegação por teclado, organograma existente, redução de movimento, render parado/fora da tela, modos técnicos, console e larguras 320/390/768/1440. `npm run lint` e `npm run build` passaram; TypeScript exigiu narrowing explícito dos materiais para o novo realce automático, corrigido antes do build final.

GLB permanece 2.224.528 bytes, sem edição de geometria nesta etapa. JavaScript inicial ~125,23 kB gzip; chunk CAD ~25,49 kB gzip; Three.js ~142,40 kB gzip carregado separadamente. Warning de chunk Three.js acima de 500 kB sem gzip permanece. [Contadores](studio-metrics.json) verificam o cenário automatizado, não FPS em hardware real.

Não houve merge nem deploy. Os servidores temporários dos testes encerram em `after`. O resultado é proposto para revisão estética humana, não declarado aprovado por passar lint/build. Não foi possível inspecionar a referência externa pelo navegador interativo, indisponível; seu conteúdo foi lido pelo conector web. Screenshot HyperGarage não estava anexado.
