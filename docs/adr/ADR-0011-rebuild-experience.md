# ADR-0011 — Reconstrução da experiência CEFAST Baja

- Data 2026-11-13
- Estado: implementado para revisão
- Base: staging em 7fa3d28

## Contexto e plano

A Operação Reset Total rejeitou o frontend anterior e autorizou uma reconstrução. A auditoria registrou sete PRs em aberto: #9 e #11 a #16. Cada um recebeu um comentário e foi fechado. O #8 já estava integrado, e o conteúdo do #9 consta em staging. A ferramenta desassociou a stack #10 e informou que alguns PRs históricos permanecem associados. Números, títulos, branches e dependências constam no [inventário](../validation/rebuild/previous-prs.json). Nenhuma branch remota foi apagada.

Sequência adotada: preservar dados e materiais, reconstruir composição e navegação, implementar a narrativa de oito capítulos, integrar a montagem real, modelar o organograma, completar as sete rotas e validar em navegador. Duas camadas revisáveis agrupam a implementação funcional e suas verificações. Dividir o reset em sete PRs deixaria versões intermediárias com páginas sem composição ou navegação incompleta.

## Decisões

A referência [The Amplification Machine](https://theamplificationmachine.com/3d) foi consultada por seu encadeamento entre apresentação, inspeção e retorno ao produto. A composição da CEFAST usa imagens próprias, paleta institucional, tipografia condensada e blocos editoriais. O screenshot HyperGarage não estava disponível para inspeção.

React/Vite carrega rotas sob demanda. O CSS, a navegação, a narrativa GSAP, o conteúdo, a cena e o organograma têm módulos distintos. Lenis é restrito à Home com ponteiro preciso. O wheel acorda um RAF que alimenta Lenis, e eventos de scroll atualizam ScrollTrigger. O RAF para quando a rolagem estabiliza. Touch, âncoras e movimento reduzido conservam navegação nativa.

O CAD é ativado explicitamente e usa o nível leve da ADR-0009. Home dirige a câmera com scroll. Carros oferece órbita, poses predefinidas e ajuste por teclado. Wireframe, realce, transparência e isolamento usam os índices e nomes verificados do GLB. A montagem e os derivados anteriores permanecem preservados. A vista explodida aguarda offsets e agrupamentos validados pela equipe. O manifesto já admite offsets por componente. Ano ou geração não são deduzidos dos nomes dos arquivos. R2 continua dependente da infraestrutura.

O mapa SVG usa a estrutura operacional O3 e distingue apoio consultivo de liderança. O1/O4 complementam os vínculos de orientação e conselho. Divergências de gerências transversais ficam descritas sem estabelecer subordinação. Perfis, fotografias, vídeos, patrocinadores, resultados e fases históricas dependem de fontes oficiais.

A qualidade usa Prettier, ESLint, hook e CI da ADR-0010. Testes e capturas descrevem o resultado verificado em [validação](../validation/rebuild/README.md). Sem merge, deploy ou exposição do STEP.
