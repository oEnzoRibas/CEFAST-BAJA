# Reconstrução CEFAST Baja — validação

O [PR auditado](previous-prs.json) registra as sete alterações encerradas antes do reset. A [ADR-0011](../../adr/ADR-0011-rebuild-experience.md) descreve arquitetura, plano e decisões.

- Home desktop [antes](../cinematic-home/home-1440.png) e [depois](home-1440.png).
- Home mobile [antes](../cinematic-home/home-390.png) e [depois](home-390.png).
- [Organograma com todos os ramos](organization.png) e [CAD em malha técnica com destaque](cad-active.png).
- As sete páginas têm capturas de 1440 e 390 px nesta pasta.

A composição mobile foi revista após inspeção no Chromium. A imagem ocupa uma faixa central para evitar que o corte do hero esconda o veículo. O fallback inicial carrega os renders oficiais. A ativação do CAD baixa o derivado de 1.017.872 bytes e cria um canvas limitado a 1100 px e DPR 1. O GLB detalhado de 2.224.528 bytes e o derivado anterior seguem preservados. O build observado gerou 71 kB gzip no pacote principal, 53 kB no módulo Home e 170 kB no renderer sob demanda. O aviso Vite de tamanho do chunk do renderer permanece. O [registro da sessão](render-metrics.json) inclui canvas, custo CPU e draw calls em malha técnica. O orçamento de memória e FPS em GPU física segue sem medição.

Seis testes Chromium/SwiftShader passaram. Cobrem as sete rotas, overflow em desktop e mobile, menu, busca e ramificação no organograma, zoom e pan, wheel com Lenis e mudança de câmera, ausência de render no repouso, seleção e isolamento, órbita e transparência em Carros, estado reduzido, fallback de rede e contexto WebGL e os hashes e nomes de nós dos dois derivados. Prettier, ESLint e build TypeScript executados localmente.

A montagem é a revisão oficial ASSEMBLY_3 v3, sem inferência de geração ou categoria a partir de nomes de arquivo. A vista explodida e a comparação entre gerações aguardam mapeamento validado e outro modelo real. O acervo atual não inclui fotos ou vídeos de competição/equipe aprovados nem registros históricos e patrocínios verificados. As páginas mostram os estados de conteúdo disponíveis.
