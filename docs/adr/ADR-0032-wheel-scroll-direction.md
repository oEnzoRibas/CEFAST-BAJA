# ADR-0032 — Rolagem e controle direto da roda

- Branch: fix/cefast-wheel-scroll-direction
- Estado: revisão local

## Plano e decisão

Permitir que a rolagem controle o giro, os assuntos e a revelação da roda. Arraste horizontal, teclado e seleção de assunto atualizam a mesma animação no lugar. A próxima rolagem volta a determinar o progresso da roda. O gesto vertical no celular continua rolando a página.

Substituir o deslocamento programático da página da ADR-0020 por uma timeline local pausada, atualizada pelo ScrollTrigger ou pela interação direta. Verificar a posição da página ao operar a roda e a resposta da roda à rolagem.
