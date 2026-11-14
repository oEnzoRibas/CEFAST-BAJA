# ADR-0031 — Organograma único com animações

- Branch: feat/cefast-unified-organization
- Estado: revisão local

## Plano e decisão

Unificar o grafo da ADR-0030 e o detalhamento da ADR-0028 no estilo do segundo organograma. Integrar as linhas das oito frentes e de seus níveis aos elementos expansíveis. Manter a leitura na página Sobre e preservar os endereços das frentes.

Usar GSAP e ScrollTrigger para a entrada dos ramos e GSAP para a abertura dos detalhes. Reusar Lenis na rolagem da página Sobre. O toque mantém a rolagem nativa. Com movimento reduzido, a página usa rolagem nativa e os detalhes aparecem sem animação.
