# ADR-0033 — Giro livre e contínuo da roda

- Branch: fix/cefast-free-wheel
- Estado: revisão local

## Plano e decisão

Manter o ângulo acumulado da roda independente do progresso da seção. O arraste soma voltas sem limite em ambas as direções. Cada novo arraste parte do ângulo atual. A rolagem soma giro a esse ângulo e controla a apresentação dos assuntos e a revelação final. A interação direta só gira a roda e troca o assunto ativo.

Substituir o fundo do terreno e da roda pela fotografia panorâmica de Matthew Dillon, com versões locais WebP de 640, 1280 e 1920 pixels. A atribuição, a licença e a indicação do recorte aparecem no capítulo do terreno. [Valley of the Gods, CC BY 2.0](https://commons.wikimedia.org/wiki/File:Valley_of_the_Gods,_UT.JPG)

Verificar arrastes repetidos além de três voltas, posição e enquadramento fixos durante a interação e continuidade da resposta à rolagem.
