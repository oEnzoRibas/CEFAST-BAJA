# Integração dos materiais institucionais

O [inventário](../Design/asset-inventory.md) classifica os originais. A [estrutura organizacional](../Organogram/organizational-structure.md) registra fontes e divergências. A [ADR-0003](../adr/ADR-0003-master-development-roadmap.md) define a sequência. Esta auditoria recomenda usos e critérios de aceite para trabalhos futuros.

## Publicação e versionamento

| Material | Destino proposto | Regra de versionamento |
| --- | --- | --- |
| Logos e imagens institucionais aprovados e otimizados | `apps/web/src/assets/institutional/` por marca, veículo e equipe. Usar `apps/web/public/` apenas para URLs estáveis, como favicon. | Versionar derivados pequenos com texto alternativo, créditos, origem e aprovação. Preservar o original em acervo privado. |
| Conteúdo estático e documentação revisada | Conteúdo da feature institucional e documentos de integração em `docs/`. | Versionar conteúdo destinado à publicação e documentação sem anexos sensíveis. |
| Fotos, renders e organogramas originais | Acervo privado da equipe com acesso por função, histórico e backup. | Manter fora deste PR. Se houver motivo para versionar uma fonte interna, avaliar acesso ao repositório, direitos, tamanho e política de retenção separadamente. |
| STEP e binários de engenharia | Armazenamento privado de engenharia com controle de acesso, versionamento, integridade e backup. | Não adicionar ao Git ou ao Git LFS sem autorização e justificativa. Git LFS organiza binários, mas não torna uma fonte pública confidencial. |
| Modelos públicos otimizados e mídia pesada aprovada | Cloudflare R2 público/CDN com chaves versionadas, tipos MIME corretos, cache e CORS limitado às origens necessárias. Cloudflare Pages serve o frontend. | Versionar manifesto e referências dos derivados. Reservar armazenamento e credenciais separados para conteúdo privado. |

O `.gitignore` atual não cobre as três pastas de origem. Usar adição explícita de caminhos para esta auditoria. Para o fluxo futuro, discutir uma regra específica para fontes CAD e a organização dos originais privados antes de editar o ignore. Evitar ignorar `docs/Design/` e `docs/Organogram/` inteiras, pois também contêm documentação versionável.

Preparar cópias para publicação a partir das fontes autorizadas. Verificar créditos, rostos, marcas de terceiros, metadados e informações técnicas visíveis. Escolher recortes responsivos, dimensões pelo uso e tamanhos de arquivo medidos. Preferir SVG sanitizado para marca e WebP/AVIF com fallback conforme necessário para PNGs pesados. Manter JPEGs já leves quando entregarem qualidade suficiente. Definir largura e altura no markup, usar `srcset`/`sizes` quando houver variantes e carregar sob demanda as imagens abaixo da dobra. O hero deve ter carregamento prioritário apenas quando identificado como o elemento principal. A prévia de galeria deve identificar renders como renders.

## Pipeline CAD para GLB

1. Identificar com a equipe qual revisão do veículo pode ser representada, quais subconjuntos podem ser divulgados e se o STEP disponível corresponde aos renders. Registrar aprovador e revisão em manifesto interno.
2. Em ambiente privado e offline, trabalhar em cópia. Validar unidade, escala, origem e compatibilidade do importador com o cabeçalho AP242/AP214. Selecionar somente superfícies e peças autorizadas. Suprimir internos, tolerâncias, detalhes de fabricação, nomes sensíveis e metadados.
3. Tesselar as superfícies em malhas com qualidade definida para o tamanho em tela. Simplificar geometria e materiais, consolidar meshes quando apropriado e preservar nós estáveis para os subsistemas autorizados. Corrigir eixos, normais, UVs e materiais. Exportar glTF 2.0, preferindo GLB autocontido para distribuição.
4. Otimizar o derivado conforme orçamento medido de download, triângulos, texturas e memória. Avaliar compressão de malha e texturas só se o ganho justificar o custo de decodificação. Validar o glTF e conferir visual, escala e desempenho em dispositivos representativos.
5. Revisar conteúdo e metadados do GLB como dados públicos extraíveis. Publicar apenas o derivado aprovado em R2. Consumir sob demanda no Three.js/React Three Fiber na fase 1.3, com imagem estática como fallback, estados de carregamento e erro e navegação acessível. Fontes originais permanecem privadas e fora do browser, dos artefatos de build e dos buckets públicos.

## Próximas entregas recomendadas

1. **Aprovação editorial.** Confirmar variante de marca, cores por fundo, direito de uso das imagens, revisão do veículo e nomenclatura organizacional. Obter canal oficial, histórico verificável, fotos autorizadas, resultados e material de patrocinadores.
2. **Integração institucional estática.** Preparar os derivados de marca, hero e galeria. Na homepage, testar o render panorâmico WA0024 e o isométrico como alternativa para fundo claro. Em Veículo, combinar vista isométrica, frontal e lateral com legendas revisadas. Em Sobre, publicar a estrutura resumida com nomenclatura confirmada. Em Patrocinadores, aguardar nomes e marcas aprovados e usar renders apenas como apoio editorial.
3. **Fase 1.3.** Aprovar modelo, orçamento e direitos de distribuição, executar o pipeline offline e validar a entrega pelo R2. Vistas explodidas e detalhes de montagem exigem revisão de engenharia antes de eventual publicação.
4. **Fase 2.** Preservar identificadores da estrutura estática ao introduzir membros e designações no módulo `team`. O CMS poderá gerenciar textos e referências a derivados, com rascunho, revisão e publicação explícita. A API pública expõe apenas projeções autorizadas. Originais e dados internos ficam em armazenamento separado e com autorização do backend. O frontend institucional mantém sua capacidade de entrega independente.

O lote resolve a disponibilidade de referências de marca, veículo e estrutura. Homologação, direitos de publicação e implementação permanecem etapas próprias do roadmap.

## Registro local dos originais

A equipe autorizou um commit local dos 21 arquivos catalogados, incluindo o STEP de 34.127.815 bytes como fonte de referência da montagem. A extensão `.step` tem normalização de texto desativada no Git para preservar os bytes do original. O commit é local, fora do PR remoto e da distribuição pública. Qualquer envio de fontes de engenharia para armazenamento remoto exige autorização específica.
