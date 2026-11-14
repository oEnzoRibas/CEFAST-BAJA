# ADR-0015 — Capítulo de terreno antes da exploração do Baja

- Data: 2026-11-14
- Branch: feat/cefast-terrain-story
- Estado: revisão local

## Plano e decisão

A reapresentação do briefing SerenX tem o mesmo conteúdo da versão registrada na ADR-0013. A ADR-0014 continua a reger o visor 3D, com rotação por arraste, toque ou teclado. Esta camada completa a passagem do contexto off-road para o estudo da roda e a montagem. A branch parte de staging e incorpora a revisão eeb85f0.

A abertura mantém o render oficial em tela cheia. O novo capítulo usa a fotografia de terreno de ian munroe sob CC BY 2.0 como contexto separado do protótipo. A atribuição e a indicação do recorte aparecem na página. O carregamento usa WebP responsivo e é adiado até a aproximação da viewport. ScrollTrigger aplica deslocamento vertical apenas à fotografia de contexto e respeita a preferência de movimento reduzido. O visualizador segue independente da rolagem e recebe uma instrução curta fora do canvas e um link para Carros depois da cena.

Fotografias reais da equipe ainda dependem de autorização de republicação. Os controles de seleção de conjuntos e vista explodida estão fora da experiência vigente conforme a ADR-0014. A validação cobre a foto carregada, a atribuição, a ordem dos capítulos e o carregamento diferido do CAD.
