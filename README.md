# site-games

Site de divulgação dos games Android **Tic Tac Toe 3D** e **Lamps**, em português do Brasil e inglês. Inclui páginas dos jogos, política de privacidade, contato e o arquivo `app-ads.txt` do Google AdMob.

## Stack

- React 19 + TypeScript + Vite 7
- styled-components 6
- react-router-dom
- Vitest + Testing Library
- GitHub Pages

## Como rodar

Requer Node 24 e Yarn 1.

```bash
yarn install
yarn dev
```

O site fica disponível em `http://localhost:5173/`.

## Comandos

| Comando | Descrição |
|---|---|
| `yarn dev` | Sobe o servidor de desenvolvimento |
| `yarn build` | Gera o build de produção em `dist/` com as rotas públicas pré-renderizadas |
| `yarn preview` | Pré-visualiza o build |
| `yarn lint` | Roda o ESLint |
| `yarn typecheck` | Confere os tipos TypeScript |
| `yarn test` | Roda os testes |
| `yarn check:repo` | Roda as regras automáticas do repositório |
| `yarn run check` | Roda lint, tipos, testes e regras do repositório (`yarn check` é o comando interno do Yarn 1) |
| `yarn deploy` | Publica `dist/` no GitHub Pages, somente com autorização |

## Estrutura

```
.
├── public/                  # Arquivos servidos na raiz, incluindo 404.html e app-ads.txt
├── src/
│   ├── assets/
│   │   ├── games/           # Ícones oficiais e screenshots dos jogos em WebP
│   │   └── icons/           # Ícones SVG com currentColor
│   ├── components/
│   │   ├── base/            # Componentes reutilizáveis
│   │   └── sections/        # Blocos de página
│   ├── i18n/                # Dicionários pt-BR e en, contexto e hook de tradução
│   ├── layouts/             # Moldura das páginas
│   ├── pages/               # Telas
│   ├── theme/               # Tokens de cores, fontes e espaçamentos
│   ├── constants.ts         # Constantes do site
│   ├── global-styles.tsx    # Reset e estilos globais
│   └── main.tsx             # Bootstrap da aplicação
├── tests/                   # Testes espelhando src/
├── tools/repo-checks/       # Regras automáticas do repositório e seus testes
├── docs/adr/                # Decisões arquiteturais
├── .specs/                  # Planos e estado das decisões de desenvolvimento
├── ROADMAP.md               # Etapas e pendências do projeto
└── AGENTS.md                # Regras para pessoas e agentes de IA
```

## Idiomas

O site tem rotas prefixadas por idioma:

- `/pt` e `/pt/...` para português do Brasil
- `/en` e `/en/...` para inglês

Páginas disponíveis nos dois idiomas:

- `/pt` e `/en`: início
- `/pt/tic-tac-toe-3d` e `/en/tic-tac-toe-3d`: página do jogo Tic Tac Toe 3D
- `/pt/lamps` e `/en/lamps`: página do jogo Lamps
- `/pt/privacy-policy` e `/en/privacy-policy`: política de privacidade
- `/pt/contact` e `/en/contact`: contato

A raiz `/` redireciona para o idioma preferido salvo no navegador ou para o idioma detectado do navegador, com português como padrão.

## Publicação

O build usa `base: '/'` e será publicado em `https://juliomcdias.github.io/` no repositório de usuário `JulioMCDias.github.io`, para que o `app-ads.txt` fique na raiz do domínio. O arquivo fica em `public/app-ads.txt` e o `public/.nojekyll` evita o processamento do GitHub Pages pelo Jekyll. A renomeação do repositório atual para `JulioMCDias.github.io` depende de credencial com permissão de administração no GitHub.

## Documentação

- `ROADMAP.md`: etapas, decisões abertas e pendências.
- `AGENTS.md`: regras de código, testes, i18n e Git.
- `docs/adr/`: decisões arquiteturais registradas.
