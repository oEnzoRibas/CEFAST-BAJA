# ADR-0013 — Direção artística SerenX no portal CEFAST

## Plano e base

Branch feat/cefast-serenx-art-direction criada de staging e avançada até e3cd3c5. Revisar as referências, auditar a proveniência do acervo, integrar o capítulo da roda e a inspeção CAD, redesenhar o organograma e validar as sete páginas. PR depende de autorização expressa.

## Decisões

O Behance retornou 403. A inspeção no navegador usou o [case SerenX da Cosmos Studio](https://www.cosmos.studio/projects/serenx-defense-tech-website). A referência combina fotografia e produto em escalas diferentes, tipografia editorial, transição do desenho técnico ao render e cor de destaque para controles. A CEFAST adota grafite, vermelhos da marca, papel claro e imagens próprias. Lenis e GSAP foram mantidos para parallax, enquadramento e rotação vinculados à rolagem, evitando um segundo motor Anime.js.

O acervo do repositório contém renders do veículo e fontes organizacionais. As [fotos reais no CEFET-MG](https://www.ng.cefetmg.br/2025/10/09/equipe-cefast-baja-conquista-cinco-trofeus-na-18a-competicao-regional-sudeste-da-sae-brasil/) não tinham licença de republicação confirmada para este portal. A foto de contexto [Dirt road in countryside, por ian munroe](https://commons.wikimedia.org/wiki/File:Dirt_road_in_countryside.jpg), usa [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) e tem atribuição na própria Home. A fotografia sofre recorte e tratamento de cor na interface. O render oficial aparece em uma camada separada e rotulada.

As imagens recebem variantes WebP com srcset/sizes. A foto principal recebe prioridade alta. O render lateral fornece o recorte giratório da roda. Imagens abaixo da primeira viewport usam lazy loading e os renders voltam ao arquivo anterior em caso de erro de WebP. O CAD inicia sob demanda. A Home oferece controle orbital e retorno à câmera guiada.

A vista explodida move apenas cubos e mangas identificados no manifesto. A apresentação desloca cada malha em 0,24 m para fora e 0,10 m para cima no sistema global da cena. Esses valores são editoriais e não representam desmontagem, tolerância ou ordem de manutenção. Desativar restaura a posição da montagem. Nenhum arquivo GLB é alterado. A desmontagem integral depende de identificação e posições validadas para os demais conjuntos.

A constelação mantém o grafo de funções registrado na ADR-0011 e aplica esferas, arcos e revelação das conexões. O agrupamento consultivo segue tracejado. A interface conserva busca, seleção, foco, zoom, pan, restauração e expansão, respeitando movimento reduzido.
