# Tipografia do portal CEFAST Baja

| Família | Peso | Uso |
| --- | --- | --- |
| **Barlow Condensed Black** | 900 | Títulos principais, subtítulos, nomes das frentes do organograma e rótulos da roda. |
| **Arial** | 400 por padrão | Parágrafos, descrições, navegação e controles que herdam a fonte base. |
| **Monoespaçada do sistema** | Herda o peso do elemento | Sobretítulos, rótulos técnicos e numeração em elementos como os tópicos da roda. |

## Aplicação

- Os títulos de primeiro e segundo nível usam caixa alta no CSS, espaçamento entre letras de `-0.02em` e altura de linha de `0.95` como base. O tamanho se adapta à largura da tela e algumas seções ajustam o tamanho e a altura de linha.
- No organograma, os nomes das frentes usam Barlow Condensed Black com a capitalização original. As descrições usam Arial.
- A família definida para títulos em `--display-font` usa Impact, Arial Narrow, Arial e a fonte sem serifa do sistema como alternativas. O texto corrido usa Helvetica e a fonte sem serifa do sistema como alternativas.

## Arquivos

A Barlow Condensed é distribuída localmente em formato WOFF2, apenas no peso 900. A declaração usa `font-display: swap` para que o texto fique visível enquanto a fonte carrega.

- [CSS base](../../apps/web/src/design/system.css)
- [Ajustes por seção](../../apps/web/src/design/editorial.css)
- [Barlow Condensed Black em WOFF2](../../apps/web/src/assets/fonts/barlow-condensed-black.woff2)
- [Licença SIL Open Font License](../../apps/web/public/OFL-Barlow-Condensed.txt)
- [ADR-0017](../adr/ADR-0017-display-typography.md)
