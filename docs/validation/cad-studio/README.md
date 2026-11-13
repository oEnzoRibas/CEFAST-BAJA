# Revisão local do estúdio CAD — 2026-11-13

Decisão e plano: [ADR-0007](../../adr/ADR-0007-cad-studio-and-vehicle-catalog.md).
Branch: `feat/cad-studio-subsystems`. Entrega local, sem push, PR ou deploy.

## Resultado

| Item | Resultado observado |
| --- | --- |
| GLB entregue | 2.224.528 bytes; anterior 4.417.360 bytes (~50% menor) |
| Triângulos da montagem | 453.569; anterior 972.441 (~53% menos) |
| Render normal incluindo piso | 110 draw calls / 453.571 triângulos |
| Primeiro frame incluindo sombra | 219 draw calls / 907.140 triângulos; sombra calculada uma vez |
| Repouso | Contador permaneceu em 1 durante janela de 700 ms após estabilização |
| Fora da tela | Resize não incrementou contador de frames |
| Erros JavaScript capturados no cenário novo | Nenhum |
| Automatização | 6 testes passaram, incluindo modelo real, fixture sintética, seleção, hash, câmera no scroll, teclado, 320/390 px, redução de movimento, fallback de rede e perda de contexto |
| Qualidade do código | `npm run lint`, `npm run build` e checagem TypeScript passaram |

As medições foram obtidas em Chromium com SwiftShader no Windows. Não são benchmark de FPS em GPU real nem certificação de memória. A simplificação mantém nomes/índices, mas é lossy e precisa de revisão visual da equipe. O warning de chunk Three.js acima de 500 kB permanece; carregamento é separado do código inicial. Não foi acrescentado pós-processamento em múltiplos passes.

## Evidências

- [Vista inicial desktop](studio-desktop.png): estúdio, luzes, sombra, enquadramento e controles.
- [Seleção parcial de Suspensão e Direção](studio-subsystem.png): cubos e mangas visíveis através das outras peças, cores do restante atenuadas. Não é vista explodida.
- [Tela móvel](studio-mobile.png): conteúdo sem overflow horizontal; seletor pode ser rolado lateralmente.
- [Organograma](studio-organogram.png): busca sem acentos, seleção por teclado e painel.
- [Contadores brutos](studio-metrics.json).

## Auditoria dos elementos residuais

A inspeção encontrou a imagem de fallback ainda montada e animada sob o canvas, além de Lenis executando um ticker global. Não encontrou evidência de objetos duplicados na árvore glTF nem de um loop WebGL contínuo. A imagem agora sai do DOM quando o modelo fica pronto e volta em falha; removemos sua animação e o ticker Lenis. A cena mantém seus próprios observadores e descarte, sem esconder peças do CAD por CSS. Os elementos presentes na montagem permanecem preservados.

## Limites e revisão necessária

- Destaque geométrico é parcial e está disponível apenas para os cubos e mangas identificados pelos nomes oficiais. Demais grupos apresentam descrição e aviso de mapeamento em revisão. Não foi inventada associação para nós genéricos `Part`.
- Os parâmetros de superfície são editoriais e preservam cores; não certificam materiais físicos. Acabamentos por peça exigem classificação técnica.
- As fontes do organograma continuam sem titulares e fotos identificadas. A árvore foi mantida independente; perfis reais não podem ser preenchidos com segurança ainda.
- Vista explodida está desativada. Sombras devem ser recalculadas se os componentes passarem a mover-se em etapa futura.
- Validar visualmente proporções, enquadramento e legibilidade no equipamento da equipe antes do PR. Nenhum servidor de QA permanece rodando.

## Troca futura do veículo

1. Converter o CAD autorizado e otimizar o GLB offline; preservar o original privado.
2. Criar `apps/web/src/vehicle-assets/<revisao>/vehicle.glb` e `manifest.json` seguindo o contrato existente, sem inventar a safra.
3. Registrar hash da fonte, hash do derivado, autorização, orientação, câmeras e componentes com evidência. Índice e nome devem corresponder ao GLB final, depois de toda otimização.
4. Usar IDs de `shared/subsystem-config.json`; não assumir equivalência entre nomes genéricos de revisões diferentes. Deixar associações desconhecidas pendentes.
5. Adicionar a revisão ao `catalog.json`, selecionar `active`, executar build e testes e revisar capturas. A descoberta dos arquivos ocorre no build; não exige alterar o viewer.
6. Publicar somente após autorização. O transporte atual é estático pelo build; migração R2 mantém a decisão arquitetural anterior e depende da configuração do destino.
