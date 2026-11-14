# ADR-0012 — Refinamento da narrativa e inspeção CAD

- Base de integração: staging
- Branch: feat/refine-cefast-cinematic-stage
- Estado: revisão local

## Plano

Aplicar os dois briefings à reconstrução da ADR-0011. Corrigir o overflow observado no Chromium Linux, revisar a entrada da Home e tornar a inspeção de peças mais clara. Verificar os dois níveis do CAD e as sete rotas em quatro larguras. A branch nasceu de staging e incorporou a base de reconstrução por fast-forward. Os PRs #17 e #18 permanecem fechados. Qualquer PR depende de autorização explícita.

## Decisões

A Home mantém Engineered for the Extreme, a identidade indicada no briefing de reset. A entrada do título usa GSAP e a preferência de movimento reduzido desativa esse movimento. O acesso Terreno leva ao capítulo com render oficial. O painel Inspeção técnica agrupa malha, realce e isolamento. Carros também dá acesso à transparência e à alternância entre os derivados já registrados no manifesto. A troca remonta a cena e volta ao pôster durante o carregamento. O visor informa porcentagem quando o servidor informa o tamanho da resposta sem compressão, e mantém feedback textual nos demais casos.

O organograma ganhou uma ação de restaurar a vista inicial. O pan usa a escala efetiva do SVG para respeitar a proporção do viewport. Títulos e controles acomodam telas estreitas e fontes de fallback de maior largura.

Continuam pendentes offsets de desmontagem validados, outros protótipos verificados, retratos, mídia de pista e dados institucionais confirmados. O orçamento vigente de canvas e carregamento sob demanda permanece. A validação local usa Chromium/SwiftShader e uma fonte mais larga para cobrir a regressão observada no CI anterior. A execução em Linux com a nova revisão ainda precisa ser confirmada.
