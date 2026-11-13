# ADR-0009 — Orçamento de renderização e entrada leve

- Data: 2026-11-13
- Status: implementação em validação

## Contexto e plano

O responsável reportou travamentos após a Home cinematográfica. Priorizar desempenho antes de adicionar experiências pesadas. Branch `perf/interactive-render-budget` criada de `origin/staging`, incorporando a camada cinematográfica por fast-forward. Publicar a correção como próxima camada da stack nativa, sem merge/deploy.

Auditar abertura, scroll, animações, geometria e descarte; separar entrada leve de WebGL; limitar resolução/frequência; criar nível de detalhe para navegação mantendo o anterior; testar regressões, medir e registrar limitações. Organograma gráfico e demais páginas permanecem no roadmap, mas não justificam agravar o gargalo atual.

## Decisões e alterações

A Home começa pelo render oficial sem importar o viewer, baixar o GLB ou criar contexto WebGL. `Ativar experiência 3D` inicia a experiência e `Voltar à versão leve` desmonta o viewer, aborta carregamento e libera seus recursos. A identificação da mídia agora depende de o CAD estar pronto, corrigindo também o rótulo durante fallback.

Navegação 3D usa novo derivado de apresentação de 175.113 triângulos e 1.017.872 bytes. O derivado anterior de 453.569 triângulos/2.224.528 bytes permanece acessível por `Carregar detalhe completo`. Mantidos fonte STEP, escala, hierarquia e nomes dos 107 nós. Novo derivado: glTF Transform 4.2.1 `simplify --ratio 0.2 --error 0.003 --lock-border true`, depois `meshopt --level medium`. A simplificação é lossy; erro relativo não certifica tolerância dimensional para engenharia. O manifesto registra hashes dos dois derivados e seleciona o nível leve por padrão.

Canvas limitado a DPR 1 e maior dimensão de 1100 pixels, antes DPR 1,5/1600 pixels. Antialias multisample desativado. Renderizações são agrupadas em RAF e agendadas com espaçamento mínimo de 32 ms, ajustado pelo tempo CPU observado até 100 ms; isso é limite de trabalho, não promessa de FPS. A pose mais recente é consumida quando chega o frame. Documento oculto, saída de visibilidade e desmontagem cancelam timer e RAF. Matrizes locais da montagem rígida ficam congeladas. Não há alteração de posições de peças.

Animação de letter-spacing removida para evitar layout por frame; recorte clip-path substituído por deslocamento de texto. PMREM e sombra estática ficam restritos à experiência ativada. Os controles e a navegação textual continuam acessíveis independentemente do WebGL.

## Validação e limites

Ver `docs/validation/render-budget/README.md`. Comparação automatizada usa Chromium/SwiftShader; não equivale a GPU real. Tempo CPU de renderer não representa tempo GPU. A primeira tentativa de baseline foi invalidada por HMR e concorrência; somente execuções isoladas da revisão fixada e da nova versão servem para comparação. Não afirmar que todos os dispositivos estão fluidos com base em lint/build ou no ambiente de teste.
