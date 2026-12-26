# AGENTS.md

## O que é o projeto

`site-games` é o site de divulgação dos dois games Android do desenvolvedor JLMCDeveloper: **Tic Tac Toe 3D** e **Lamps**. O site apresentará os jogos, uma página de política de privacidade, contato e o arquivo `app-ads.txt` do Google AdMob.

O roadmap aprovado fica em `ROADMAP.md`. Toda decisão de produto ou arquitetura precisa estar alinhada com ele. Decisões estruturais ficam registradas em `docs/adr/` e o log de decisões para o desenvolvimento fica em `.specs/STATE.md`.

## Organização do repositório

- `ROADMAP.md`: etapas, decisões e pendências do projeto.
- `docs/adr/`: decisões arquiteturais (ADR), uma por decisão.
- `.specs/`: planos de funcionalidades e `STATE.md` com decisões que vinculam trabalhos futuros.
- `src/`: código do site. Componentes em `components/base` e `components/sections`, telas em `pages`, moldura em `layouts`, traduções em `i18n`, tokens visuais em `theme`, constantes em `constants.ts`.
- `tests/`: testes espelhando o caminho de `src/`. Nenhum teste dentro de `src/`.
- `tools/repo-checks/`: regras automáticas do repositório e seus testes.
- `public/`: arquivos estáticos servidos na raiz, incluindo `404.html` e, quando liberado, `app-ads.txt`.

## Stack

- React 19, TypeScript 5.9, Vite 7 e styled-components 6.
- Roteamento com `react-router-dom`.
- Testes com Vitest, Testing Library e jsdom.
- Deploy estático no GitHub Pages.
- Gerência de dependências com Yarn (arquivo `yarn.lock`).

## Regras de domínio

- O site é estático: não há backend, banco de dados nem autenticação.
- Os jogos divulgados são Tic Tac Toe 3D (`com.julio.jogodavelha`) e Lamps.
- O link da Play Store do Tic Tac Toe 3D é `https://play.google.com/store/apps/details?id=com.julio.jogodavelha`.
- O site é bilíngue: português do Brasil (`pt-BR`) e inglês (`en`). Todo texto visível usa os dicionários de `src/i18n/locales/`.
- O site será publicado em `https://juliomcdias.github.io/` e o `app-ads.txt` precisa ficar na raiz desse domínio.
- O conteúdo de referência é o site atual no Google Sites, usado apenas como fonte de textos, não como sistema a manter.

## Segurança e dados pessoais

- Não versionar segredos, tokens ou credenciais.
- O Publisher ID do AdMob é público e pode ficar no repositório, mas só entra no `app-ads.txt` depois de confirmado pelo dono.
- Formulários e serviços de terceiros só entram com aprovação do dono e com política de privacidade atualizada.
- A página de política de privacidade deve cobrir os dois apps e os serviços de terceiros usados (Google Play Services, AdMob e Firebase Analytics).
- Não coletar dados pessoais no site sem necessidade declarada.

## Convenções de código

- Nomes de arquivos, componentes, rotas, funções e variáveis em inglês. Comentários, documentação, textos do site e commits em português.
- Um arquivo de constantes por pacote (`src/constants.ts`). Valores fixos como URLs, idiomas, chaves de armazenamento e rotas ficam lá, nunca soltos na lógica.
- Texto visível, `aria-label` e `title` ficam no i18n, nunca fixos no JSX. O lint reprova texto solto.
- Cores, fontes e espaçamentos vêm dos tokens de `src/theme/tokens.ts`. Um teste reprova cor solta fora dos tokens.
- Componentes base ficam em `src/components/base/<Componente>/`, com pasta própria e `index.ts`.
- Blocos de tela ficam em `src/components/sections/<Componente>/`.
- Ícones são arquivos `.svg` em `src/assets/icons/`, usando `currentColor`, carregados pelo componente `Icon`.
- Testes ficam em `tests/`, espelhando o caminho de `src/`. Teste dentro de `src/` reprova o `check`.
- Toda chave de tradução precisa existir nos dois idiomas. Um teste compara os dicionários.
- Erros e mensagens técnicas para desenvolvedores podem ficar em português nos testes e scripts.

## Ambientes

- Local: `yarn dev`, servindo em `http://localhost:5173/`.
- Produção: GitHub Pages em `https://juliomcdias.github.io/`, publicado a partir de `dist/`.
- Não há variáveis de ambiente obrigatórias nesta etapa.

## Fluxo de desenvolvimento

O desenvolvimento segue a skill `tlc-spec-lean`: plano aprovado antes de implementar, fatias verticais com um commit cada, revisão por subagente e uma passagem de correção. Planos ficam em `.specs/features/<nome>/plan.md` e as revisões em `review.md`. Decisões que afetam trabalhos futuros vão para `.specs/STATE.md`.

O pull request sai pela skill `create-pr`, com review por subagente e descrição em português. Sem remoto autorizado, a skill entrega título e descrição no chat para o merge local.

## Fluxo de Git

- Branch principal: `main`. Só recebe merge, nunca commit ou push direto.
- Toda implementação parte da `main` atualizada em uma branch própria: `feature/`, `bugfix/`, `hotfix/` ou `release/`.
- Nome da branch em português e kebab-case, igual ao nome da pasta em `.specs/features/` quando houver plano.
- Commits atômicos em Conventional Commits, tipo em inglês e descrição em português, no imperativo, sem ponto final e sem travessão.
- Escopos permitidos: `roadmap`, `agents`, `adr`, `specs`, `web`, `i18n`, `repo-checks`, `infra`.
- Antes de cada commit, rodar `python3 .agents/skills/tlc-spec-lean/scripts/check_commit.py --message "<mensagem>" --allow-trailers`.
- O `check` precisa passar antes do commit.
- `git push` e deploy exigem autorização explícita do dono.

## Texto e identidade visual

- Idioma padrão do site equilibrado entre português e inglês, com seletor no cabeçalho.
- Tom direto e descritivo, focado em apresentar os jogos e levar o visitante à Google Play.
- Identidade visual inicial: tema escuro, fundo `#0f172a`, superfícies em `#1e293b`, texto claro e destaque em azul-claro, definidos em `src/theme/tokens.ts`.
- Nome de exibição do desenvolvedor: `JLMCDeveloper`. Ícones oficiais dos jogos ficam em `src/assets/games/`. Screenshots e textos finais ainda dependem de confirmação do dono; não inventar logos ou textos comerciais.

## Antes de entregar uma alteração

- Rodar `yarn run check` (no Yarn 1, `yarn check` é o comando interno de verificação do lockfile).
- Confirmar que nenhum teste ficou dentro de `src/`.
- Confirmar que textos novos estão nos dois dicionários e que não há cor solta fora dos tokens.
- Verificar a tela no navegador quando houver mudança visual.
- Atualizar `ROADMAP.md`, ADR e `.specs/STATE.md` quando uma decisão mudar.
- Fazer commit na branch da feature, sem push e sem deploy sem autorização.

## Comandos

| Comando | O que faz |
|---|---|
| `yarn dev` | Sobe o servidor de desenvolvimento |
| `yarn build` | Gera a versão de produção em `dist/` |
| `yarn preview` | Pré-visualiza o build |
| `yarn lint` | Roda o ESLint |
| `yarn typecheck` | Confere os tipos TypeScript |
| `yarn test` | Roda os testes uma vez |
| `yarn check:repo` | Roda as regras automáticas do repositório |
| `yarn run check` | Roda lint, tipos, testes e regras do repositório (`yarn check` é o comando interno do Yarn 1) |
| `yarn deploy` | Publica `dist/` no GitHub Pages, somente com autorização |
