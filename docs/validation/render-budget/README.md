# Orçamento de renderização — 2026-11-13

Decisão: [ADR-0009](../../adr/ADR-0009-render-budget.md).

| Medida | Antes (4b39a57) | Depois |
| --- | --- | --- |
| WebGL na abertura | 1 canvas | nenhum |
| CAD padrão | 2.224.528 bytes | 1.017.872 bytes, somente após ativação |
| Triângulos por frame incluindo piso | 453.571 | 175.115 |
| Draw calls por frame | 110 | 110 |
| Maior dimensão do canvas | até 1600 px | até 1100 px |
| Intervalo RAF p50 durante scroll | 16,9 ms | 16,4 ms |
| Intervalo RAF p95 durante scroll | 987 ms | 54,4 ms |
| Maior intervalo RAF | 1736,3 ms | 57,7 ms |
| Maior long task na janela inicial | 1882 ms | 65 ms |

Uma execução isolada por revisão, Chromium/SwiftShader, janela 1440×1000, Vite de desenvolvimento, 30 amostras RAF e scroll programático. O script `apps/web/scripts/performance-audit.mjs` aceita `CEFAST_PERF_BASELINE=4b39a57` e `CEFAST_PERF_FILE=<caminho-json>`; sem baseline testa o checkout atual. Fontes antigas são carregadas do Git sem alterar o checkout; assets e dependências são compartilhados. Isso não é Lighthouse, benchmark estatístico nem medição em GPU física. O p95 de RAF inclui bloqueios da pipeline do navegador; CPU de renderer não mede GPU. Repetir no equipamento alvo antes de afirmar fluidez universal.

[Dados antes](before.json), [dados depois](after.json), [desktop otimizado](optimized-desktop.png), [mobile](optimized-mobile.png). A primeira tentativa de baseline foi descartada por HMR/concorrência. URLs `.glb?import&url` são módulos pequenos do Vite; o teste de entrada verifica que os binários GLB não são requisitados antes da ativação.

Oito testes passaram: entrada sem canvas/download de CAD, ativação, alternância para detalhe completo, fechamento e fallback, junto da suíte existente. Build/TypeScript e lint passaram. A troca de URL remonta o viewer para reinicializar o estado de carregamento e os controles. Nomes dos nós foram preservados e os hashes são testados. Não há certificação de tolerância dimensional: o novo nível é para navegação visual, o anterior fica disponível por escolha explícita.

Tradeoffs: resolução menor e ausência de MSAA deixam contornos mais serrilhados; simplificação reduz detalhes finos. O botão de detalhe completo aumenta geometria e download, mantendo o orçamento de pixels. Preservar desempenho foi priorizado após o relato de travamentos. Nenhum original foi removido. Não houve merge/deploy. Servidores de testes foram encerrados.
