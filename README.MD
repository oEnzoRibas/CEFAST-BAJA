# CEFAST Platform

A plataforma evolui de um site institucional independente para uma plataforma interna de gestão. O roteiro oficial está na [ADR-0003](docs/adr/ADR-0003-master-development-roadmap.md). A entrega atual implementa somente a base institucional (1.1), com conteúdo estático provisório.

## Autoria do portal

Desenvolvido por Enzo Ribas. [Site pessoal](https://oenzoribas.com/pt) · [GitHub](https://github.com/oEnzoRibas)

## Executar com Docker

Pré-requisito: Docker Engine/Desktop com Compose e containers Linux.

Na raiz do repositório:

```sh
docker compose up --build
```

Abra http://localhost:5180. A execução direta do Vite também usa a porta 5180. Somente o serviço `web` é iniciado, com acesso pela interface local. Alterações em `src/`, `public/` e `index.html` são refletidas pelo Vite. Mudanças em dependências, Dockerfile ou configuração exigem rebuild. As dependências ficam na imagem, sem compartilhar `node_modules` do Windows. Para encerrar, execute `docker compose down`.

A configuração é de desenvolvimento. O frontend de produção será um build estático no Cloudflare Pages (marco 1.4); não use o servidor Vite como hospedagem de produção. API e PostgreSQL não são necessários nesta fase.

## Executar diretamente

Use Node.js 24.12.0 (a mesma versão da imagem) e npm:

```sh
cd apps/web
npm ci
npm run dev
```

Para verificar:

```sh
npm run lint
npm run build
```

O build executa TypeScript e gera `apps/web/dist/`. Não existe suíte de testes frontend configurada. Evite executar o servidor local e o Docker na mesma porta simultaneamente.

## Conteúdo e estrutura

- `apps/web/src/features/institutional/`: página, conteúdo e ilustração conceitual.
- `apps/web/src/components/`: componentes compartilháveis.
- `apps/web/src/styles/`: estilos globais; `App.css` contém o layout institucional.
- `docs/adr/`: decisões, roteiro, planos e resultados de validação.

Edite `content.ts` para inserir somente histórico, patrocinadores, conquistas e contato aprovados pela equipe. Coleções vazias exibem avisos honestos de conteúdo em preparação. Não há formulário de contato, autenticação, backend, CMS ou visualizador 3D. A identidade visual e a ilustração são provisórias; a ilustração não representa o veículo real. Fotografias, dados técnicos e identidade oficial precisam de aprovação antes da publicação.

Docker é obrigatório conforme ADR-0002, com implementação progressiva definida na ADR-0003. Não há secrets necessários ao frontend atual; nunca inclua credenciais em variáveis públicas do Vite ou em arquivos versionados.

Novas branches devem partir de `staging`, com PR de retorno para `staging`. Nunca faça force-push nem commits de tarefa diretamente em `main`/`staging`.
