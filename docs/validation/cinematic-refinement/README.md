# Refinamento cinematográfico — evidências

O plano e as decisões estão na [ADR-0012](../../adr/ADR-0012-cinematic-stage-refinement.md).

- [Home anterior](../rebuild/home-1440.png) e [Home atual](home-1440.png).
- [Tablet 768 px](home-768.png), [mobile 390 px](home-390.png) e [mobile 320 px](home-320.png).
- [Sobre em 390 px](sobre-390.png), [organograma](organization.png) e [inspeção CAD](cad-active.png).

Seis testes Chromium/SwiftShader passaram, além de Prettier, ESLint, TypeScript e build. A suíte percorreu as sete rotas nas quatro larguras. Nas menores, também simulou a fonte de fallback mais larga. Verificou rolagem real, isolamento, troca de GLB, órbita, transparência, busca e restauração da vista, e falhas do navegador e da rede. A validação foi local no Windows. O CI anterior encontrou overflow em Sobre no Linux. Esta revisão ainda não rodou nesse CI.

A Home inicia sem WebGL ou download do modelo. O GLB leve continua com 1.017.872 bytes e o detalhado com 2.224.528 bytes. Os hashes estão no manifesto e são verificados pela suíte. Os [contadores do navegador](render-metrics.json) foram coletados em malha técnica e medem a sessão local, sem estimar FPS ou memória em hardware físico.
