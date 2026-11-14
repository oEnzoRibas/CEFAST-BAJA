# ADR-0007 — Estúdio CAD, catálogo de veículos e seleção de subsistemas

- **Status:** Implementação local em validação; PR depende de autorização explícita.
- **Data:** 2026-11-13

## Contexto e plano

O responsável solicitou prioridade para qualidade visual, desempenho e resíduos de animação, seguida de seleção de subsistemas, troca de CAD por dados e organograma independente. Vista explodida permanece posterior e desativada. A branch `feat/cad-studio-subsystems` foi criada de `origin/staging` e recebeu por fast-forward a implementação prévia de `feat/cefast-cad-publication`, necessária para esta revisão. Não abrir PR, fazer push ou publicar esta entrega antes da revisão local solicitada.

Sequência: auditar ciclo de renderização e camadas; preparar derivado simplificado; revisar estúdio; extrair catálogo e manifesto; mapear somente peças identificáveis; validar organograma, teclado, movimento reduzido e telas pequenas; entregar evidências para avaliação.

## Auditoria e decisões

- O renderer anterior já desenhava sob demanda. Não foi encontrado loop contínuo de WebGL no código anterior. Havia um ticker global de Lenis e uma imagem de fallback animada mesmo atrás do canvas. Removemos esse ticker da experiência e a animação da imagem; o fallback agora é desmontado quando o CAD fica pronto e remontado em falha. Não se trata de esconder resíduos com CSS.
- O palco agora coalesce pedidos em um RAF, suspende desenhos fora de visibilidade ou com documento oculto e cancela o RAF na desmontagem. O cleanup desconecta observers, aborta download, descarta geometrias, materiais, texturas, sombra e renderer e libera contexto. GSAP permanece restrito ao contexto da seção e é revertido na desmontagem e na mudança de preferência de movimento.
- Estúdio com key/fill/rim, hemisphere, ACES tone mapping, exposição controlada e piso que recebe sombra. Uma shadow map de 1024 é calculada após carregamento; a montagem permanece rígida. A futura vista explodida exigirá invalidar essa sombra. Não acrescentamos AO, bloom ou passes de pós-processamento.
- As cores do CAD são preservadas; roughness e metalness são parâmetros editoriais da apresentação, não identificação de materiais físicos. Sem documentação suficiente, não classificamos peças genéricas como aço, borracha ou pintura por suposição.
- `vehicle-assets/catalog.json` seleciona a revisão; o manifesto versionado mantém proveniência, autorização, câmera, orientação e componentes. A configuração compartilhada descreve subsistemas. O identificador `assembly-v3` evita inventar ano/safra. A descoberta de manifestos ocorre no build Vite. Trocar o catálogo exige rebuild, mas não reescrever o viewer.
- Índice glTF e nome original são verificados juntos, evitando confusão com os nomes sanitizados pelo loader. Cubos e mangas têm nomes explícitos no CAD e permitem destaque parcial de Suspensão e Direção. A maioria das peças usa nomes `Part`; não há associação confiável para chassi, freios, powertrain, eletrônica ou ergonomia. Selecioná-los apresenta descrição e informa a pendência, mantendo o carro completo. Transmissão permanece incluída em Powertrain segundo as fontes institucionais.
- Seleção calcula enquadramento a partir das peças mapeadas, destaca seus materiais e escurece o restante sem transparência custosa. As peças selecionadas são desenhadas através das superfícies ocultantes (inspeção tipo raio X), sem alterar sua posição. `Carro completo` restaura cores e câmera da narrativa. Offsets futuros já são admitidos pelo contrato; não há transformação explodida ativa.
- Organograma continua independente do CAD, baseado nas fontes auditadas, com expansão, busca sem acentos e painel. A busca considera funções e nomes quando houver perfis. Não foram fornecidos titulares ou retratos identificados; não preencher com pessoas fictícias nem inventar vínculos de autoridade.

## Derivado de apresentação

A fonte STEP e o GLB anterior são preservados. Derivado local: glTF Transform CLI 4.2.1, `simplify --ratio 0.4 --error 0.001 --lock-border true`, depois `meshopt --level medium`. Erro é uma fração do raio da malha, não tolerância certificada em milímetros. Triângulos: 972.441 → 453.569. Arquivo: aproximadamente 4,42 → 2,22 MB. A lista ordenada de nomes dos 107 nós foi comparada e preservada. Hash do novo derivado está no manifesto. A revisão visual verifica apresentação, não validade para fabricação.

## Validação e limites

O [relatório e as capturas](../validation/cad-studio/README.md) complementam esta ADR. Seis testes automatizados, lint e build passaram. A validação usa Chromium com SwiftShader e não substitui perfil em GPU real ou celular. O orçamento de draw calls e triângulos continua relevante. A validação visual/funcional do responsável é necessária antes de autorizar PR para staging. R2, Docker, API e implantação não são alterados nesta revisão.
