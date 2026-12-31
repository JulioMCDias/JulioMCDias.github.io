# Project state

## Decisions

| ID | Decision | Rationale | Status | Date |
| --- | --- | --- | --- | --- |
| AD-001 | Desenvolvimento segue o tlc-spec-lean | decisão registrada em `docs/adr/0005-desenvolvimento-pelo-tlc-spec-lean.md` | active | 2026-12-25 |
| AD-002 | Site bilíngue pt-BR e en com i18n próprio | decisão registrada em `docs/adr/0003-i18n-proprio-bilingue.md` | active | 2026-12-25 |
| AD-003 | Rotas prefixadas por idioma (`/pt` e `/en`) | decisão registrada em `docs/adr/0004-rotas-por-idioma-e-estrutura-do-front.md` | active | 2026-12-25 |
| AD-004 | Testes ficam em `tests/` fora de `src/` | decisão registrada em `docs/adr/0006-testes-fora-de-src-e-check-unico.md` | active | 2026-12-25 |
| AD-005 | Publicação em `JulioMCDias.github.io` com `app-ads.txt` em `public/` | decisão registrada em `docs/adr/0002-publicacao-github-pages-app-ads.md` | active | 2026-12-25 |
| AD-006 | Slugs das páginas iguais nos dois idiomas, com caminhos localizados centralizados em `src/utils/routes.ts` | preserva a rota na troca de idioma e evita repetir regras de URL nas páginas | active | 2026-12-26 |
| AD-007 | Ícones oficiais dos jogos ficam em `src/assets/games` em WebP e são importados pelo Vite, com texto alternativo no i18n | reuso nas páginas dos jogos e carregamento otimizado | active | 2026-12-26 |
| AD-008 | Nome de exibição do desenvolvedor é `JLMCDeveloper`; ícones oficiais vêm da ficha da Play Store e ficam em `src/assets/games` | decisão registrada em `docs/adr/0007-identidade-e-assets-dos-jogos.md` | active | 2026-12-26 |
| AD-009 | Páginas dos jogos usam textos atuais do Google Sites adaptados e 4 capturas oficiais da Play Store por jogo e idioma em `src/assets/games/screenshots` | decisão registrada em `docs/adr/0008-conteudo-das-paginas-dos-jogos.md` | active | 2026-12-26 |
| AD-010 | Política de privacidade única cobre os dois apps, Google Play Services, AdMob, Firebase Analytics, consentimento e LGPD, com contato em `CONTACT_EMAIL` | decisão registrada em `docs/adr/0009-politica-de-privacidade-dos-dois-apps.md` | active | 2026-12-26 |
| AD-011 | Página de contato usa link `mailto:` direto para `CONTACT_EMAIL`, sem formulário nem serviço externo | decisão registrada em `docs/adr/0010-contato-por-email-direto.md` | active | 2026-12-27 |
| AD-012 | Etapa 8 (SEO, acessibilidade e performance) pulada por decisão do dono; itens ficam como melhoria futura | decisão registrada em `docs/adr/0011-etapa-8-pulada.md` | active | 2026-12-27 |
| AD-013 | Rotas públicas em pt-BR e en são pré-renderizadas no build com `StaticRouter` e hidratadas no cliente para evitar 404 do GitHub Pages em acessos diretos | decisão registrada em `docs/adr/0012-pre-renderizacao-das-rotas-publicas.md` | active | 2026-12-31 |
