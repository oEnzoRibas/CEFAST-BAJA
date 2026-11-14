# ADR-0018 — Fotografias panorâmicas e iluminação das cenas 3D

- Data: 2026-11-14
- Branch: feat/cefast-panorama-lighting
- Estado: revisão local

## Plano e decisão

Usar a foto do UFVbaja Pererecas na abertura, a imagem anexada da SAE BRASIL no terreno e a da Univates no capítulo “Da oficina à pista”. As três fotos preenchem a largura da Home, com recortes responsivos e créditos nas respectivas seções. A galeria continua a exibir as vistas oficiais do CEFAST. [UFV](https://www2.dti.ufv.br/noticias/scripts/exibeNoticiaMulti.php?codNot=41377) · [SAE BRASIL](https://saebrasil.org.br/eventos/baja-sul/) · [Univates](https://www.univates.br/noticia/34491-baja-univates-team-participa-da-20a-competicao-baja-sae-brasil-etapa-sul-2023)

Manter a roda genérica e o percurso da ADR-0016. Reforçar a indicação do assunto ativo com numeração, contraste e um título visível. Dar relevo à borracha e suavizar arestas no modelo da roda. Usar iluminação indireta pré-calculada para refletir no metal das duas cenas, combinada com luzes direcionais.

Adicionar ao visor do Baja uma malha de terreno com relevo e sombras de contato. A cor e o relevo fino vêm da fotografia CC0 reaproveitada da ADR-0016. O modelo mantém a rotação direta com carregamento diferido e renderização sob demanda.

## Ambiente de desenvolvimento

Fixar a porta 5180 no Vite, no Dockerfile e no Docker Compose, inclusive no healthcheck. O Compose publica apenas na interface local. A porta 5173 já está em uso nesta máquina. A porta fixa impede que o Vite passe silenciosamente para outra porta.
