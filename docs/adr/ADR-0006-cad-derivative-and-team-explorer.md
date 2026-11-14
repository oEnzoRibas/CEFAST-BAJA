# ADR-0006 — Derivado CAD na Home e organograma navegável

- **Status:** Proposto para revisão
- **Data:** 2026-11-13

## Decisão

A autorização do responsável no chat do projeto permite publicar o derivado visual de ASSEMBLY_3 v3. O GLB é entregue pelo build do portal e revisado no PR desta camada. O repositório não contém um destino R2 configurado. O STEP original continua fora do frontend. A migração para R2 pode trocar a URL do manifesto após a configuração do bucket e das regras de cache e CORS.

O manifesto associa o GLB ao SHA-256 da fonte, registra a autorização e define três posições de câmera. O portal mantém a imagem de fallback para carregamento ou falha de WebGL. A Home usa transições de posição coordenadas com o scroll e painéis de leitura sobrepostos ao palco. As transições respeitam a preferência de movimento reduzido.

Sobre Nós usa uma árvore de listas e botões nativos, com busca, expansão, seleção e painel de detalhes. A árvore usa os grupos documentados. O modelo de perfil aceita nome, função, unidade e retrato. Os materiais recebidos ainda não incluem nomes confirmados e fotos identificadas. Os perfis serão preenchidos quando o material estiver disponível.

## Conversão

- Fonte: `Assets/Car 01/ASSEMBLY_3 v3.step` · SHA-256 `d71abe6d36ac13509045603228f32ac5117037cee782d1f7585675ba2c5c4edf`.
- Cascadio 0.1.1 / Open CASCADE 8.0. Deflexão linear 0,65 nas unidades internas de importação, deflexão angular 0,35 rad, sem BREP nem dados físicos de materiais em extras. O cabeçalho do STEP declara AP214 no esquema e menciona AP242 na descrição.
- A exportação preserva a hierarquia disponível, as posições relativas e os materiais visuais. O GLB usa metros. A inspeção local mostrou que o eixo longitudinal da montagem exportada ficou na vertical. A cena aplica rotação global de −90° em X para orientar o veículo em Y para cima, preservando as posições relativas das peças. Não houve remoção deliberada de subconjuntos. Nenhuma relação peça–subsistema foi atribuída sem documentação.
- glTF Transform 4.2.1, comando `meshopt --level medium`. A exportação caiu de 15.827.460 para 4.417.360 bytes. A malha bruta possui 972.441 triângulos, com 107 nós no derivado.
- Comparação dos dois GLBs decodificados no Three.js: caixas de 1,43944 × 2,07462 × 1,70305 m antes e 1,43941 × 2,07462 × 1,70309 m depois. A maior diferença entre as dimensões das caixas é de 0,04 mm. Esta comparação mede o efeito da compressão, sem certificar tolerâncias contra o CAD.
- SHA-256 do GLB: `23af60732a3681ea0434a436a38ca7ffb14d50e7c964769baaa7f20eb0355eb9`.

Ainda faltam orçamento medido em dispositivos reais, exploração por componentes e mapeamento de subsistemas, além de retratos autorizados. A fase 1.3 permanece em andamento.
