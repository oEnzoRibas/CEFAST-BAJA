# Rotação direta do Baja

- [Abertura anterior](../serenx/home-1440.png) e [abertura atual](home-1440.png).
- [Abertura mobile](home-390.png).
- [Cena 3D desktop](baja-rotation-desktop.png) e [mobile](baja-rotation-mobile.png).

Sete testes Chromium no Windows com SwiftShader verificaram as sete rotas, responsividade, rotação por mouse, toque e teclado, rolagem sem alterar a câmera, fallback e proveniência. Prettier, ESLint, TypeScript e build passaram. A suavidade em GPU física e dispositivos móveis reais ainda não foi medida. O renderer continua carregando sob demanda e gera frames apenas quando necessário.
