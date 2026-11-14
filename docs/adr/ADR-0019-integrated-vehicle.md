# ADR-0019 — Protótipo integrado à página

- Data: 2026-11-14
- Branch: feat/cefast-integrated-vehicle
- Estado: revisão local

## Plano e decisão

Integrar o Baja à composição da Home. Em telas largas, colocar o título e a instrução ao lado do modelo. Em telas estreitas, posicioná-los acima. Usar um canvas transparente sobre o fundo da página, inclusive na rota Carros, e um recorte transparente do render oficial enquanto o 3D carrega ou está indisponível.

Substituir a extensão de terra da ADR-0018 por uma malha curta ao redor do veículo. A terra tem relevo, recebe a sombra do Baja e perde opacidade em direção ao fundo da página. A referência do jogo do dinossauro orienta a escala do trecho de solo. O Baja fica parado nesta etapa. A interação por rotação direta da ADR-0014 continua por arraste, toque e teclado.

Conferir o enquadramento, a borda do solo e a rotação no desktop e no celular. Preservar o carregamento diferido, a renderização sob demanda e a substituição pelo render quando houver perda do contexto WebGL.
