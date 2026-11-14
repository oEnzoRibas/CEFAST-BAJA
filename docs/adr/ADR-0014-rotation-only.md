# ADR-0014 — Protótipo com rotação direta

## Plano

Usar a abertura do [SerenX](https://serenx.com/) como referência de composição. Separar a navegação da mídia, dar escala ao veículo e substituir o console CAD da Home e de Carros por uma cena interativa compartilhada. A branch parte de staging e incorpora a direção anterior até 693b487.

## Decisão

A abertura usa o render oficial em tela cheia, sob cabeçalho claro e título editorial. O capítulo da roda permanece como conteúdo da página. No capítulo do protótipo e na página Carros, o canvas responde ao arraste horizontal no toque, ao arraste com mouse e às setas quando recebe foco. A rolagem da página não movimenta a câmera. O visor apresenta somente o modelo. A decisão substitui os controles de inspeção, vistas predefinidas, isolamento e desmontagem expostos nas ADRs 0012 e 0013.

O GLB leve autorizado carrega quando a cena se aproxima da viewport. A imagem oficial ocupa o espaço durante o carregamento ou na falha de WebGL. O enquadramento usa os limites da montagem e é recalculado no resize. A sombra é calculada uma vez. O renderer limita resolução a 1100 px, agenda frames sob demanda e ajusta o intervalo pelo custo observado. Os contratos, arquivos CAD e derivados continuam disponíveis no repositório.

## Verificação

Validar arraste, setas, toque horizontal, rolagem vertical, ausência de controles, falhas de download e contexto WebGL, navegação e movimento reduzido. Registrar capturas desktop e mobile. A abertura de PR depende de autorização explícita.
