# Direção artística — evidências locais

[ADR-0013](../../adr/ADR-0013-serenx-art-direction.md)

- Home desktop [antes](../cinematic-refinement/home-1440.png) e [depois](home-1440.png).
- Home mobile [antes](../cinematic-refinement/home-390.png) e [depois](home-390.png).
- [Estudo da roda no mobile](wheel-390.png), [constelação organizacional](organization.png) e [vista explodida parcial](cad-exploded.png).

Sete testes Chromium passaram com SwiftShader. A suíte cobre as sete rotas em 320, 390, 768 e 1440 px, carregamento WebP, tópicos da roda por teclado, rolagem e câmera, seleção, isolamento e vista explodida parcial. Também cobre proveniência, movimento reduzido e falhas do WebGL. Após corrigir a quebra do título mobile observada na captura inicial, o teste das sete rotas passou de novo. Prettier, ESLint, TypeScript e build passaram localmente.

A foto de contexto transferida no teste de 390 px usa o WebP de 640 px, com 56.540 bytes. A variante de 1920 px tem 445.032 bytes. A Home continua sem baixar o GLB antes da ativação. FPS em hardware físico e CI Linux da revisão atual não foram medidos.
