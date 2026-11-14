# ADR-0016 — Terreno visto de cima e capítulo interativo da roda

- Data: 2026-11-14
- Branch: feat/cefast-overhead-soil
- Estado: revisão local

## Plano e decisão

Atualizar o capítulo de terreno da ADR-0015 com uma fotografia genérica de terra vista de cima. Usar a imagem de Paul The Writer sob CC0 em dois tamanhos WebP. A página exibe o crédito e carrega a versão adequada à viewport. [Wet Soil with Small Stones](https://commons.wikimedia.org/wiki/File:Wet_Soil_with_Small_Stones.jpg)

Usar uma roda off-road 3D genérica como elemento central do estudo de suspensão, freio e estrutura. Durante a rolagem do capítulo, o centro da roda permanece na borda inferior da tela. Os três assuntos aparecem em sequência ao redor do pneu, em posições de relógio, enquanto a rotação e o texto acompanham a rolagem. Após o último assunto, os rótulos e o texto desaparecem e apenas a roda sobe até aparecer inteira. O CAD oficial do Baja permanece em sua seção própria e segue a interação por rotação da ADR-0014.

## Implementação e validação

A roda usa Three.js com geometria e materiais gerados em código, carregamento sob demanda e renderização quando há mudança de quadro ou de tamanho. Sem WebGL, o estudo apresenta um recorte de uma roda do render oficial. Para movimento reduzido e telas de pouca altura, o estudo usa um layout estático com assuntos selecionáveis por teclado.

A validação em Chromium verifica o carregamento da foto, o acesso aos assuntos por teclado, o enquadramento de meia roda, a ordem dos rótulos e a revelação final em viewports de desktop e celular.
