# Inventário de materiais institucionais

O inventário cobre os 21 originais recebidos: 12 imagens de veículo, um STEP, quatro SVGs e quatro fontes de organograma. Os caminhos são relativos à raiz. Os originais foram incluídos em um commit local por solicitação da equipe. A classificação de publicação de cada arquivo permanece indicada nas tabelas. Os [documentos de estrutura](../Organogram/organizational-structure.md) e o [plano de integração](../architecture/official-materials-integration.md) complementam o catálogo.

**Classificação:** P = pronto tecnicamente para o uso indicado. O = requer otimização ou conversão. C = requer confirmação editorial ou técnica da equipe. I = original ou conteúdo para circulação interna. P e O não substituem a confirmação de publicação quando marcada C.

## Veículo

Todos os arquivos abaixo estão em `Assets/Car 01/`. As 12 imagens foram visualizadas. As proporções são as da imagem completa, e o DPI é o valor reportado pelo decodificador do Windows (96 pode ser padrão quando não há DPI explícito). Para a web, use dimensões em pixels. Não foram identificadas fotografias verificáveis de equipe, veículo físico, oficina ou competição neste lote. As imagens em cenário externo aparentam ser renders.

| Arquivo | Formato · bytes | Pixels · proporção · DPI | Conteúdo e uso recomendado | Classe |
| --- | --- | --- | --- | --- |
| `battery swap.png` | PNG · 330771 | 1920×1080 · 16:9 · 96 | Render frontal azul/laranja com elemento retangular destacado. Material técnico. Confirmar se representa troca de bateria e o que pode ser divulgado. | I/C |
| `front ASSM 2024.png` | PNG · 569089 | 1920×1080 · 16:9 · ≈72 | Vista frontal do conjunto cinza/azul, com suspensão visível. Galeria do veículo. | O/C |
| `front t.png` | PNG · 807358 | 1920×1080 · 16:9 · 96 | Vista explodida frontal, roda e peças junto à carroceria. Referência interna de subsistema. | I/C |
| `IMG-20250810-WA0012.jpg` | JPEG · 46614 | 620×465 · 4:3 · 96 | Render explodido de roda, cubo/freio e suspensão junto à carroceria. Resolução suficiente para miniatura técnica interna. | I/C |
| `IMG-20250810-WA0013.jpg` | JPEG · 49782 | 585×383 · ≈1,53:1 · 96 | Render explodido de roda, componentes do cubo/freio e suspensão exposta. Referência técnica em tamanho pequeno. | I/C |
| `IMG-20251220-WA0024.jpg` | JPEG · 120043 | 1280×586 · ≈2,18:1 · 96 | Render de três quartos do veículo azul/laranja em terreno seco. Primeira opção de hero panorâmico e material de apresentação, com corte móvel revisado. | P/C |
| `IMG-20251220-WA0025.jpg` | JPEG · 91834 | 1280×586 · ≈2,18:1 · 96 | Render frontal em terreno seco. Galeria ou imagem secundária. | P/C |
| `IMG-20251220-WA0027.jpg` | JPEG · 121583 | 1079×607 · ≈16:9 · 96 | Render em três quartos traseiros do veículo cinza/azul em pista pavimentada, com cockpit visível. Galeria. | P/C |
| `IMG-20251220-WA0030.jpg` | JPEG · 86294 | 1018×573 · ≈16:9 · 96 | Render frontal em três quartos do veículo cinza/azul em pista pavimentada. Destaque secundário e comunicação institucional. | P/C |
| `ISO ASSM 2024.png` | PNG · 787834 | 1920×1080 · 16:9 · ≈72 | Render isométrico em fundo branco do veículo cinza/azul. Primeira opção para a ficha do veículo ou hero claro. | O/C |
| `rear .png` | PNG · 892977 | 1920×1080 · 16:9 · 96 | Render explodido traseiro, roda e peças junto à carroceria. Referência interna de engenharia. | I/C |
| `side ASSM 2024.png` | PNG · 616779 | 1920×1080 · 16:9 · ≈72 | Perfil lateral do conjunto cinza/azul. Galeria e base para ilustração de subsistemas após liberação. | O/C |
| `ASSEMBLY_3 v3.step` | STEP · 34127815 (~32,55 MiB) | — | Fonte CAD de montagem. Inspeção somente de metadados. | I |

O cabeçalho STEP usa `ISO-10303-21`, declara `STEP AP242` em `FILE_DESCRIPTION` e `AUTOMOTIVE_DESIGN { 1 0 10303 214 3 1 1 }` em `FILE_SCHEMA` (AP214). Confirme a compatibilidade com a ferramenta de importação quando houver autorização para processar uma cópia. O cabeçalho registra `2026-06-07T18:10:24+05:30`, ST-DEVELOPER v20.1 e Autodesk Translation Framework v15.8.0.0. Autor, organização e autorização estão vazios. Data de exportação, nomes dos arquivos e diferenças de cores entre as montagens não estabelecem temporada, versão oficial nem especificações. O [plano de integração](../architecture/official-materials-integration.md#pipeline-cad-para-glb) descreve o fluxo futuro.

## Logos

Todos estão em `docs/Design/Logo_CEFAST_BAJA/`. Os quatro foram lidos como XML e renderizados localmente. Compartilham vermelho `#ed1c24`, vinho `#63080b` e variações `#b00d14`/`#af0e15`, azul `#00386a`, preto e branco. Nenhum tem elemento de imagem raster, script ou referência externa explícita detectada. Todos têm três elementos de texto no XML, inclusive os exportados visualmente sem texto. No arquivo com assinatura, conferir a fonte e a composição em navegadores ou exportar texto em curvas a partir do arquivo aprovado. Em todos, limpar camadas e definições inutilizadas numa cópia, mantendo o viewBox e revisando transparência e renderização em tamanho real.

| Arquivo SVG | Bytes | Largura × altura (mm) | viewBox | L:H | Fundo e uso |
| --- | ---: | --- | --- | --- | --- |
| `Logo com borda branca.svg` | 104490 | 213.04091 × 191.15359 | `0 0 213.04091 191.15359` | 1,11:1 | Contraste no escuro ou sobre fotografia. Footer escuro e avatar. O contorno se perde sobre branco. P/C. |
| `Logo com detalhamenot e texto.svg` | 104488 | 167.56667 × 188.30304 | `0 0 167.56667 188.30304` | 0,89:1 | Assinatura vertical com nome e slogan, para fundo claro e peças maiores. Confirmar tipografia, legibilidade e contorno antes da publicação. O/C. |
| `Logo com detalhamento sem texto.svg` | 104488 | 199.81268 × 177.92387 | `0 0 199.81268 177.92387` | 1,12:1 | Emblema detalhado para fundo claro. Adequado a materiais em tamanho médio. P/C. |
| `Logo sem detalhamento.svg` | 104488 | 199.81268 × 177.92387 | `0 0 199.81268 177.92387` | 1,12:1 | Emblema mais simples em fundo claro. Melhor candidato ao header com o nome em HTML e à derivação quadrada de favicon. P/C para header, O/C para favicon. |

**Seleção técnica:** usar o emblema simplificado no header para preservar a leitura em largura reduzida e manter o nome acessível. Testar a derivação quadrada em 16/32 px e a versão branca no footer escuro. Para redes sociais, testar o emblema contornado com margem para recorte circular. Para peças institucionais claras, preferir a assinatura completa em tamanho suficiente. A equipe precisa homologar essas aplicações. A pasta oferece variantes e não indica uma assinatura principal aprovada.

## Organização e lacunas

Os dois Markdown e os dois JPEGs de `docs/Organogram/` são fontes internas, com nomes, metadados e conteúdo catalogados no [registro organizacional](../Organogram/organizational-structure.md). Para Sobre, aproveitar uma descrição revisada das áreas e o render isométrico como contexto até haver fotos reais autorizadas de equipe e oficina. Para patrocinadores, usar renders autorizados como apoio visual e obter separadamente nomes, marcas, links, contrapartidas e autorização. Permanecem pendentes fotos de equipe/competição, histórico verificável, resultados, contato oficial, identificação das montagens, créditos e direitos de uso. Derivados públicos devem seguir o [plano de integração](../architecture/official-materials-integration.md).
