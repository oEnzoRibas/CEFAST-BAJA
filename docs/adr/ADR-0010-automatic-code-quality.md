# ADR-0010 — Formatação e lint automáticos

- Data: 2026-11-13
- Status: implementado para revisão

## Plano e decisão

Solicitação explícita de Prettier e lint automático durante a correção de desempenho. Separar configuração e formatação em `chore/automatic-code-quality`, criada de staging e incorporando por fast-forward `perf/interactive-render-budget`; publicar como camada posterior da stack.

Prettier 3.10.1, Husky 9.1.7 e lint-staged 17.6.0 são ferramentas de desenvolvimento, com versões exatas no package.json/lock. Justificativa: estilo consistente, correções locais em arquivos staged e verificação reproduzível no CI. Nenhuma nova dependência de runtime.

Configuração do frontend: aspas duplas, ponto e vírgula, trailing commas, largura 90 e LF. Prettier ignora assets originais, binários, build, node_modules e lockfile. Aplicada formatação inicial ao frontend para a verificação partir de uma base consistente. ESLint passa a cobrir JS/MJS, incluindo scripts e testes, além de TypeScript/React, com zero warnings permitidos.

`npm install`/`npm ci` local instala hook por prepare. Pre-commit executa lint-staged no frontend: ESLint --fix seguido de Prettier para código, Prettier para dados/estilos/documentação do app. lint-staged preserva o fluxo de arquivos parcialmente staged. Erros não corrigíveis impedem o commit. CI continua necessário porque hooks locais podem ser desativados.

Configuração VS Code recomenda as extensões e habilita format-on-save e correções ESLint nas linguagens do frontend. A instalação das extensões cabe ao editor; não alegar que já estão instaladas.

Workflow Web quality executa npm ci, format:check, lint, build e testes Playwright em PRs relevantes e pushes para staging/main. Não inclui deploy. Node 24.12.0 acompanha o Dockerfile existente. CI e build Docker usam HUSKY=0; não tentam modificar Git ou carregar o instalador de hooks quando os scripts ainda não foram copiados à imagem. A instalação sem .git também é tolerada pelo instalador.

## Validação

`npm run prepare`, Prettier, lint e check local; o commit desta camada executa o hook real. A suíte de oito testes valida que a formatação não mudou o comportamento. Resultado remoto deve ser consultado no workflow, sem confundir checagem local com CI concluído.

Escopo atual é o frontend implementado. Não introduz formatter Java ou novos controles de backend nesta etapa. Ativação de proteção obrigatória de branch no GitHub permanece decisão administrativa separada.
