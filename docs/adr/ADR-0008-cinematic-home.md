# ADR-0008 — Home cinematográfica e narrativa de engenharia

- Status: implementado para revisão em PR; sem merge/deploy.
- Data: 2026-11-13.

## Plano e escopo

O briefing Cinematic Redesign pede transformação incremental, começando por hero e Home com código, testes, evidências e PR. Essa instrução substitui, para esta entrega, a restrição de PR da ADR-0007. A branch `feat/cinematic-home` nasceu de `origin/staging` e incorporou por fast-forward `feat/cad-studio-subsystems`. A stack deve ganhar primeiro a camada de estúdio/catálogo e depois esta Home, mantendo as dependências anteriores.

Sequência: revisar referência e estado dos PRs; reconstruir hero; sincronizar câmera e conteúdo; revisar luz/materialidade; integrar terreno/equipe/participação; verificar desktop/tablet/mobile, teclado e fallbacks; abrir PRs na stack nativa. Organograma gráfico com zoom/pan e redesign das outras seis páginas são entregas posteriores do briefing, não implementados nesta fatia.

## Direção e decisões

Referência consultada: https://theamplificationmachine.com/3d. Sua estrutura textual apresenta produto 3D, narrativa por peças, scroll reversível e fallback. O navegador interativo local estava indisponível para inspecionar visualmente a referência; não afirmar comparação visual direta com ela. O screenshot HyperGarage citado não foi anexado a esta solicitação. Nenhum asset de terceiros foi copiado.

A Home adota grafite, branco quente, vermelho de energia e azul do próprio protótipo. Hero central com título editorial e veículo sob iluminação de estúdio. Cabeçalho escuro apenas na Home. Os controles deixam de ser uma coleção permanente de botões sobre o carro: uma console contextual recolhível dá acesso aos conjuntos identificados.

Estúdio usa PMREM gerado a partir do RoomEnvironment incluído no Three.js, sem download de HDR de terceiros. É ambiente sintético de iluminação, não ambiente físico capturado. PBR, ACES e saída sRGB explícita; sem novos passes AO/bloom. O piso reduz contribuição do environment para manter contraste. Os valores de material são editoriais; não inferimos materiais físicos das peças genéricas. Geometria, escala, orientação e GLB da ADR-0007 são preservados.

Estúdio e Técnica alternam apresentação sólida e wireframe, sem alterar geometria. Terreno navega para um render oficial rotulado, não para cenário 3D fictício. A vista explodida continua desativada. Não há OrbitControls competindo com a timeline.

ScrollTrigger dirige as três poses de câmera via ref e transições recortadas dos textos. Sticky mantém o palco durante os capítulos, sem scroll hijacking. A aproximação final realça cubos e mangas de Suspensão e Direção já mapeados; seleção manual tem prioridade. O fluxo continua com render de terreno, equipe e links para parceria, recrutamento, apoio e blog. Não inventa imagens de oficina/equipe ausentes, patrocinadores ou inscrições abertas.

Render continua sob demanda, agrupado em RAF, suspenso fora da tela e com aba oculta. PMREM e recursos do estúdio são descartados. Preferência de movimento reduzido desativa o vínculo de scroll e remove sticky; seleção explícita permanece disponível. Não reintroduzimos Lenis nem novas dependências.

## Validação e limites

Relatório em `docs/validation/cinematic-home/README.md`. Capturas anteriores em `docs/validation/cad-studio/`. Passar testes não equivale a aprovação estética. A revisão humana da composição e o perfil em GPU/mobile real permanecem necessários; testes Chromium usam SwiftShader. A simplificação da ADR-0007 não certifica tolerância de fabricação.
