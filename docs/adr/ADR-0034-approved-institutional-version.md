# ADR-0034 — Versão institucional aprovada para revisão

- Data: 2026-11-14
- Estado: aprovada para abertura de PR
- Responsável pelo desenvolvimento: Enzo Ribas

## Decisão e plano de publicação

O responsável aprovou a versão após a correção do giro livre da roda e autorizou sua documentação e abertura de PR. Publicar as mudanças acumuladas em uma stack nativa do GitHub com base em staging.

1. Portal consolidado na branch feat/cefast-unified-organization. Inclui a reconstrução da experiência, tipografia, fotografia responsiva, protótipo integrado à página, organograma único com GSAP e Lenis, marcas ilustrativas em quatro cotas, Blog oculto, crédito de desenvolvimento e ambiente local na porta 5180.
2. Interação final na branch fix/cefast-free-wheel. O arraste acumula voltas nos dois sentidos sem alterar o scroll ou o enquadramento. A rolagem acrescenta giro e controla a apresentação da seção. O fundo usa a fotografia panorâmica registrada na ADR-0033.

O fluxo utiliza gh stack para vincular os PRs. A aprovação desta revisão autoriza a publicação das branches e dos PRs. A integração será avaliada no GitHub após as verificações.

## Estado da entrega

O frontend continua independente, com dados institucionais estáticos. As 12 marcas e seus níveis são exemplos identificados na página. Nomes e retratos do organograma ainda dependem dos dados dos titulares. As divergências entre gerências e assessorias permanecem indicadas junto à estrutura.

As imagens editoriais são referências visuais, com fontes registradas nas ADRs 0027 e 0033. A galeria e o modelo 3D apresentam o protótipo CEFAST. As decisões anteriores permanecem no histórico das ADRs e as revisões mais recentes descrevem o comportamento atual.

## Validação para revisão

Executar npm run check e npm test na versão publicada. Os testes abrangem as rotas visíveis, o Blog oculto, a hierarquia de cotas, os logotipos, o organograma por teclado, as duas cenas 3D e os gestos da roda em desktop e celular. O giro livre tem regressão com mais de três voltas em cada sentido e verificação da posição da página.

O CI Web quality valida cada camada da stack. A validação automatizada usa Chromium e viewports de celular.

Na revisão publicada, o runner concluiu dez testes e excedeu a espera de dez segundos na inicialização do CAD. A espera por esse canvas passa a trinta segundos para acomodar o WebGL por software do CI.

## Material de design

Incluir no PR o [wireframe em PSD criado por Enzo Ribas](../Design/Wireframing/README.md), por solicitação do autor. O arquivo original foi registrado com seu hash e dimensões na pasta de design.
