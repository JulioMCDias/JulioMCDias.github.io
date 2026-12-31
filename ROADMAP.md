# Roadmap de estruturação · site-games

Atualizado em 31/12/2026.

O `site-games` é o site de divulgação dos dois games Android do desenvolvedor JLMCDeveloper: **Tic Tac Toe 3D** e **Lamps**. Além de apresentar os jogos e levar o visitante à Google Play, o site precisa publicar o `app-ads.txt` do Google AdMob, exigido para monetização dos apps.

O repositório parte do template React + Vite + TypeScript + styled-components, já com deploy em GitHub Pages via `gh-pages`. O site atual, hospedado no Google Sites em `https://sites.google.com/view/jlmcdeveloper-en`, serve apenas como referência de conteúdo (textos dos jogos, política de privacidade e contato) e não será mantido.

O objetivo é ter um site estático, próprio, rápido e fácil de atualizar, em português e inglês, com uma página para cada jogo, página de política de privacidade, contato e o `app-ads.txt` servido na raiz de `https://juliomcdias.github.io/`.

## 1. O que já está definido

| Item | Definição |
|---|---|
| Arquitetura | Site estático (SPA) em React, sem backend e sem banco de dados |
| Idioma do código | Inglês em nomes de arquivos, componentes e rotas; português em comentários, documentação e commits |
| Front | React 19 + TypeScript + Vite 7 + styled-components 6 (já instalados no repositório) |
| Idioma do site | Bilíngue: português (pt-BR) e inglês (en), com seletor de idioma |
| i18n | Tradução própria no repositório (dicionários tipados por idioma e contexto React), sem biblioteca externa de i18n |
| API | Não se aplica |
| Pipeline de dados | Não se aplica |
| Banco | Não se aplica |
| Autenticação | Não se aplica |
| Nuvem e infraestrutura como código | GitHub Pages, servido na raiz do domínio `https://juliomcdias.github.io/` (Opção A aprovada em 25/12/2026) |
| Repositório e CI/CD | Desenvolvimento em `github.com/JulioMCDias/site-games`, branch principal `main`, sem CI configurada; publicação no repositório de usuário `JulioMCDias.github.io` |
| Jogos divulgados | Tic Tac Toe 3D (`com.julio.jogodavelha`) e Lamps |
| Conteúdo de referência | Site atual no Google Sites (`/tic-tac-toe-3d`, `/lamps`, `/privacy-policy`, `/contato`) |
| Privacidade | Página de política de privacidade cobrindo os dois apps e os serviços de terceiros (Google Play Services, AdMob, Firebase Analytics) |

## 2. Decisões em aberto

### Decidido: Opção A · Domínio e local do `app-ads.txt` (25/12/2026)

O AdMob exige o `app-ads.txt` na **raiz do domínio** informado como site do desenvolvedor na Play Console. Ficou decidido publicar o site no repositório de usuário `JulioMCDias.github.io`, servido em `https://juliomcdias.github.io/`, com `app-ads.txt` na raiz do domínio. O `base` do Vite muda de `/site-games/` para `/` e a URL do site do desenvolvedor na Play Console passa a ser `https://juliomcdias.github.io/`.

Operação decidida em 25/12/2026: renomear o repositório atual `JulioMCDias/site-games` para `JulioMCDias/JulioMCDias.github.io` e manter o deploy pela branch `gh-pages`. A execução no GitHub depende de credencial com permissão de administração no repositório.

### Conteúdo do `app-ads.txt`

Precisa do Publisher ID do AdMob (formato `pub-XXXXXXXXXXXXXXXX`) e das linhas de vendedores autorizados. O arquivo só pode ser gerado depois da confirmação do dono.

Quem decide: dono do projeto (dados da conta AdMob).

### Decidido: Idioma do site e i18n (25/12/2026)

O site será bilíngue, português (pt-BR) e inglês (en), com seletor de idioma no cabeçalho. A tradução será feita com i18n próprio no repositório (dicionários tipados em `src/i18n/`, contexto React e preferência salva no navegador), sem biblioteca externa de i18n. Todo texto visível ao visitante fica nos dicionários, nada fixo direto no JSX. Registrar a decisão em ADR na Etapa 1.

### Roteamento

Recomendação: usar `react-router-dom` com rotas prefixadas por idioma (`/en`, `/pt`, `/en/tic-tac-toe-3d`, `/pt/tic-tac-toe-3d`, `/en/lamps`, `/pt/lamps`, `/en/privacy-policy`, `/pt/privacy-policy`, `/en/contact`, `/pt/contact`), com a raiz redirecionando para o idioma preferido ou para inglês, e mantendo o truque do `404.html` para o GitHub Pages. Alternativa: rotas únicas sem prefixo de idioma, trocando o texto pelo seletor.

Quem decide: dono do projeto.

### Decidido: Forma de contato (26/12/2026)

O contato do site será por e-mail direto, usando `mailto:juliomarquesdeveloper@gmail.com`, sem formulário nem serviço externo. A página de contato e a política de privacidade usam o mesmo endereço, centralizado em `CONTACT_EMAIL`, o que elimina a necessidade de proteção contra spam em formulário.

### Decidido: Identidade e assets (26/12/2026)

O nome de exibição do desenvolvedor é `JLMCDeveloper`. Os ícones oficiais dos dois jogos foram obtidos das fichas da Play Store e o link do Lamps é `https://play.google.com/store/apps/details?id=com.jlmcdeveloper.lamps`. Screenshots e textos finais dos dois jogos ainda dependem do dono.

Quem decide: dono do projeto.

### Decidido: Conteúdo das páginas dos jogos (26/12/2026)

As páginas dos jogos usam os textos atuais do Google Sites adaptados para pt-BR e en e quatro capturas de tela oficiais da Play Store por jogo em cada idioma, otimizadas em WebP. Textos finais e capturas definitivas continuam sujeitos à revisão do dono.

Quem decide: dono do projeto.

### Decidido: Política de privacidade (26/12/2026)

A política de privacidade cobre os dois jogos, Tic Tac Toe 3D e Lamps, e os serviços Google Play Services, AdMob e Firebase Analytics, com menção a consentimento para anúncios e analytics e aos direitos da LGPD (Lei nº 13.709/2018). O e-mail de contato é `juliomarquesdeveloper@gmail.com` e a data de atualização inicial é 26/12/2026. O texto entra em revisão final do dono antes de cada mudança de serviços ou obrigação legal.

Quem decide: dono do projeto.

### Decidido: Etapa 8 pulada (27/12/2026)

O dono decidiu pular a Etapa 8 (SEO, acessibilidade e performance) e seguir para a Etapa 9. O site publicado não recebe, nesta entrega, `title` e metadados por página, favicon, `lang` dinâmico, `hreflang`, `robots.txt`, `sitemap.xml` nem revisão de notas do Lighthouse. Os itens ficam registrados como melhoria futura.

Quem decide: dono do projeto.

### Decidido: Pré-renderização das rotas públicas (31/12/2026)

A Play Console recusou a URL `https://juliomcdias.github.io/en/privacy-policy` porque o GitHub Pages respondia HTTP 404 para rotas diretas, usando apenas o redirecionamento JavaScript do `404.html`. O build passou a gerar HTML estático com conteúdo e estilos para todas as rotas públicas em pastas com `index.html` e a hidratar a aplicação no navegador. O `404.html` continua apenas para rotas inexistentes. Assim, `/en/privacy-policy` redireciona para `/en/privacy-policy/` e responde 200 com a política completa.

Quem decide: dono do projeto.

## 3. Arquitetura

Árvore prevista do repositório:

```
.
├── public/                  # Arquivos servidos na raiz: app-ads.txt, favicon, imagens estáticas, 404.html
├── src/
│   ├── assets/              # Ícones SVG e imagens importadas pelo código
│   ├── components/
│   │   ├── base/            # Componentes reutilizáveis (Button, Card, Header, Footer, Icon, LanguageSwitcher)
│   │   └── sections/        # Blocos de página (Hero, GameCard, FeaturesList, etc.)
│   ├── i18n/                # Dicionários pt-BR e en, contexto e hook de tradução
│   ├── layouts/             # Estrutura comum das páginas (SiteLayout)
│   ├── pages/               # Home, TicTacToe3D, Lamps, PrivacyPolicy, Contact, NotFound
│   ├── constants.ts         # URLs, links da Play Store, idiomas e configurações fixas
│   ├── global-styles.tsx    # Reset e estilos globais
│   └── main.tsx             # Bootstrap da aplicação e rotas
├── tests/                   # Testes espelhando src/
├── docs/adr/                # Decisões arquiteturais registradas
└── ROADMAP.md
```

Divisão de responsabilidades: todo o conteúdo é estático e vive no front. Os textos ficam em `src/i18n/` (um dicionário por idioma, com as mesmas chaves nos dois), a página de privacidade e o `app-ads.txt` são arquivos versionados no repositório. O deploy é feito localmente com `yarn deploy` para a branch `gh-pages` do repositório de usuário `JulioMCDias.github.io`, servido na raiz do domínio.

Rodar local: `yarn install` e `yarn dev` (porta padrão do Vite, 5173). Não há serviços externos obrigatórios; contato por e-mail ou formulário externo é opcional.

Custo estimado: zero. O GitHub Pages e o domínio `juliomcdias.github.io` não têm custo; eventual formulário externo pode usar o plano gratuito.

## 4. Sequência das etapas

| Etapa | Entrega | Estimativa | Portão para seguir |
|---|---|---|---|
| 1 | Estrutura do projeto e base técnica | 1 dia | `check` passa e `yarn dev` sobe o site sem o conteúdo de demonstração |
| 2 | Domínio e `app-ads.txt` | 0,5 a 1 dia | `app-ads.txt` acessível na raiz do domínio e AdMob reconhece o arquivo |
| 3 | Layout base, navegação e rotas | 1 a 2 dias | Navegação entre páginas testada em desktop e mobile; `check` passa |
| 4 | Home com vitrine dos dois games | 1 dia | Cards com os dois jogos e links da Play Store funcionando |
| 5 | Páginas dos games (Tic Tac Toe 3D e Lamps) | 1 a 2 dias | Conteúdo, imagens e botão da Play Store revisados pelo dono |
| 6 | Política de privacidade | 0,5 dia | Texto cobrindo os dois apps e parceiros aprovado pelo dono |
| 7 | Contato | 0,5 dia | Canal de contato escolhido funcionando |
| 8 | SEO, acessibilidade e performance | 1 dia | Títulos, metadados, favicon, sitemap e Lighthouse com boas notas |
| 9 | Deploy final e configuração nas lojas | 0,5 dia | Site público na URL final, `app-ads.txt` validado e link atualizado na Play Console e no AdMob |
| 10 | Manutenção e evolução | contínuo | Processo simples de atualização documentado no README |

### Etapa 1 · Estrutura do projeto

- `AGENTS.md`, `CLAUDE.md`, `README.md` do projeto.
- ADRs das decisões do roadmap em `docs/adr/`.
- Skills `tlc-spec-lean` e `create-pr` instaladas, `.specs/` iniciado.
- Estrutura de pastas da seção 3, arquivo de constantes e testes fora de `src/` com comando `check` (lint, tipos, testes).
- Base de i18n próprio em `src/i18n/` com dicionários pt-BR e en, contexto, hook de tradução e persistência da preferência.
- Remover a demo atual do template, ajustar `base` do Vite para `/` e configurar roteamento e layout mínimo.
- `package.json` com scripts de `dev`, `build`, `lint`, `test`, `check` e `deploy`.

### Etapa 2 · Domínio e `app-ads.txt`

- Renomear o repositório atual para `JulioMCDias.github.io` no GitHub e ajustar o remote local.
- Manter `public/app-ads.txt` com o Publisher ID do AdMob e vendedores autorizados, coberto por teste, e publicar com `public/.nojekyll`.
- Validar o acesso à URL `https://juliomcdias.github.io/app-ads.txt` e a verificação no AdMob.

### Etapa 3 · Layout base, navegação e rotas

- `SiteLayout` com cabeçalho, menu, seletor de idioma, rodapé e área de conteúdo, responsivo.
- Rotas com prefixo de idioma (`/en` e `/pt`) para home, jogos, privacidade, contato e página 404, com redirecionamento da raiz.
- Troca de idioma preservando a página atual e preferência salva no navegador.
- Tema (cores, tipografia, espaçamentos) e componentes base `Button`, `Card`, `Icon`, `LanguageSwitcher`.
- Fallback do GitHub Pages para rotas diretas.

Concluída em 26/12/2026.

### Etapa 4 · Home com vitrine dos dois games

- Seção de apresentação do desenvolvedor.
- Cards dos dois jogos com ícone, resumo e botão "Ver na Play Store", nos dois idiomas.
- Rodapé com links institucionais e política de privacidade.

Concluída em 26/12/2026.

### Etapa 5 · Páginas dos games

- Tic Tac Toe 3D: descrição, características, nível de dificuldade, tabuleiros, multiplayer, screenshots e link da Play Store.
- Lamps: descrição, regras, campanha, screenshots e link da Play Store.
- Todo o texto nos dicionários pt-BR e en, com imagens otimizadas e texto alternativo.

Concluída em 26/12/2026.

### Etapa 6 · Política de privacidade

- Atualizar o texto atual para citar os dois jogos e os serviços atualmente usados, nos dois idiomas.
- Data de última atualização e e-mail de contato.
- Revisar necessidade de menção a consentimento (AdMob/GA) e à LGPD.

Concluída em 26/12/2026.

### Etapa 7 · Contato

- Página de contato com e-mail e/ou formulário escolhido, nos dois idiomas.
- Proteção básica contra spam se usar formulário.

Concluída em 27/12/2026.

### Etapa 8 · SEO, acessibilidade e performance

- `title`, meta description, Open Graph e favicon por página e por idioma.
- `hreflang` entre pt-BR e en, `robots.txt` e `sitemap.xml`.
- Contraste, foco de teclado, semântica e textos alternativos.
- Otimização de imagens e verificação de notas do Lighthouse.

Pulada em 27/12/2026 por decisão do dono, sem bloquear a Etapa 9. Os itens ficam registrados como melhoria futura.

### Etapa 9 · Deploy final e configuração nas lojas

- Deploy para `https://juliomcdias.github.io/` e testes no ambiente público, incluindo os dois idiomas.
- Conferir `https://juliomcdias.github.io/app-ads.txt` e remover o site antigo do Google Sites quando aprovado.
- Atualizar a URL do site do desenvolvedor na Play Console e aguardar a verificação do AdMob.

Parte do site concluída em 27/12/2026: as rotas `/pt` e `/en` da home, dos dois jogos, da política de privacidade e do contato respondem com o conteúdo certo, a rota inexistente mostra a página 404 e `https://juliomcdias.github.io/app-ads.txt` permanece válido. Em 31/12/2026 as rotas públicas passaram a ser pré-renderizadas no build para responder com HTML estático e status 200 no GitHub Pages, corrigindo a validação da política de privacidade na Play Console. Permanecem com o dono: reenviar a verificação do `app-ads.txt` no AdMob e confirmar a validação da política de privacidade na Play Console.

### Etapa 10 · Manutenção e evolução

- Documentar no README como adicionar um novo jogo e como atualizar textos/imagens.
- Rotina de atualização de dependências e revisão da política de privacidade.

## 5. Fluxo de deploy

- Ambiente local: `yarn dev` (Vite).
- Build: `yarn build` gera `dist/` com `base: '/'`, incluindo `app-ads.txt` na raiz.
- Publicação: `yarn deploy` envia `dist/` para a branch `gh-pages` do repositório de usuário `JulioMCDias.github.io`, que o GitHub Pages serve em `https://juliomcdias.github.io/`.
- Não há segredos no repositório. O Publisher ID do AdMob é público por natureza.
- Aprovação: qualquer alteração de conteúdo ou deploy passa pelo dono do projeto.
- Evolução possível: GitHub Actions para rodar `check` e publicar automaticamente, se o dono desejar.

## 6. Riscos

| Risco | Efeito | Mitigação |
|---|---|---|
| `app-ads.txt` fora da raiz do domínio | AdMob não verifica o arquivo e o app pode perder receita | Publicar no repositório de usuário com `base: '/'` e validar o arquivo em `https://juliomcdias.github.io/app-ads.txt` |
| Tradução divergente entre pt-BR e en | Texto faltando ou desatualizado em um idioma | Dicionários com as mesmas chaves tipadas e teste que compara as chaves dos dois idiomas |
| Publisher ID incorreto no `app-ads.txt` | Vendedores não reconhecidos | Copiar o Publisher ID direto do painel do AdMob e revisar antes do deploy |
| Atraso na atualização do cache do AdMob | Verificação demora dias | Publicar o arquivo o mais cedo possível e reenviar a verificação |
| Textos e capturas ainda no Google Sites e na Play Store | Retrabalho e imagens de baixa qualidade | Usar ícones, capturas oficiais otimizadas e textos atuais adaptados, revisando o conteúdo final com o dono |
| Link do Lamps na Play Store desconhecido | Botão de download quebrado | Confirmar o ID do app na Play Console antes da Etapa 5 |
| Política de privacidade desatualizada | Exigência das lojas e risco legal | Política atualizada na Etapa 6 cobre os dois apps, AdMob, Firebase Analytics, consentimento e LGPD; revisar a cada mudança de serviços ou obrigação legal |
| Rotas quebradas em recarregamento no GitHub Pages | Páginas 404 em links diretos ou na validação da política de privacidade pela Play Console | Rotas públicas pré-renderizadas no build com `index.html` por rota, hidratação no navegador e `404.html` apenas para rotas inexistentes |
| Dependência de serviços externos (Google Sites/Forms) | Falta de controle e privacidade | Conteúdo migrado para o repositório e contato por e-mail direto, sem formulário externo |

## 7. Pendências com o cliente

- [x] Aprovar este roadmap, 25/12/2026.
- [x] Domínio e URL final: Opção A, `https://juliomcdias.github.io/`, 25/12/2026.
- [x] Idioma do site: português e inglês com i18n próprio no repositório, 25/12/2026.
- [x] Operação do repositório: renomear o atual para `JulioMCDias.github.io`, decidido em 25/12/2026.
- [x] Renomear o repositório para `JulioMCDias/JulioMCDias.github.io` e ajustar o remote local, 26/12/2026.
- [x] Informar o Publisher ID do AdMob e a linha autorizada do `app-ads.txt`, 25/12/2026.
- [x] Publicar e validar `https://juliomcdias.github.io/app-ads.txt` no GitHub Pages, 26/12/2026.
- [x] Pular a Etapa 8 (SEO, acessibilidade e performance) por decisão do dono, 27/12/2026.
- [ ] Reenviar a verificação do `app-ads.txt` no AdMob e atualizar a URL do site na Play Console.
- [x] Informar o link/ID do app Lamps na Google Play, 26/12/2026.
- [x] Ícones oficiais dos dois jogos obtidos da ficha da Play Store, 26/12/2026.
- [ ] Revisar textos finais e capturas definitivas dos dois jogos (a Etapa 5 usa o conteúdo atual do Google Sites e capturas oficiais da Play Store).
- [x] Definir a forma de contato: e-mail juliomarquesdeveloper@gmail.com, 26/12/2026.
- [x] Definir o nome de exibição do desenvolvedor: JLMCDeveloper, 26/12/2026.
- [x] Aprovar o texto atualizado da política de privacidade com os dois jogos, consentimento e LGPD, 26/12/2026.
- [ ] Confirmar se o site antigo do Google Sites deve ser desativado após a migração.
