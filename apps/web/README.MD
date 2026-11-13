# CEFAST institutional frontend

React + TypeScript + Vite, with plain CSS and feature-based static content.

See the [root README](../../README.MD) for Docker/direct execution, validation commands and content replacement instructions. See [ADR-0003](../../docs/adr/ADR-0003-master-development-roadmap.md) for milestone scope and validation status.

No backend is required in Phase 1. Existing Three.js/React Three Fiber/GSAP dependencies are reserved for future milestones and are not imported by this frontend.

## Immersive Home checks

From this directory, run npm ci, npx playwright install chromium, npm test, npm run lint and npm run build. The test runner opens a temporary loopback Vite server and closes it after the suite. Its glTF fixture is synthetic and injected only into the test browser.

## Qualidade automática do código

Execute os comandos em `apps/web`:

- `npm run format`: formata o código com Prettier.
- `npm run format:check`: verifica formatação sem alterar arquivos.
- `npm run lint`: verifica ESLint sem tolerar warnings.
- `npm run lint:fix`: aplica correções automáticas disponíveis.
- `npm run check`: formatação, lint e build/TypeScript.
- `npm test`: testes de navegação e WebGL.

`npm install` ou `npm ci` instala o pre-commit Husky local; `npm run prepare` reinstala o hook. O hook usa lint-staged para corrigir/verificar arquivos staged do frontend. VS Code pode formatar ao salvar com as extensões recomendadas no repositório. Assets oficiais não passam pelo formatter.

O workflow Web quality repete as verificações nos PRs e em staging/main. CI e builds Docker usam `HUSKY=0`; hooks não são instalados na imagem. Ver ADR-0010 para plano e decisões.
