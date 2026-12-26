verified_sha: 16933bdf966fc9d5e819fe5bd2f1d15712825a11
fix_pass_sha: e1ae1b979f960a1a617569e9bc4003dc2b3e3d17

# Revisão · e3-layout-navegacao

Veredito: um achado confirmado por sonda (redirecionamento da raiz ignora o idioma detectado do navegador em inglês). O restante da Etapa 3 está implementado e verificado.

Sem capturas fornecidas pelo usuário; nenhuma linha `differs`.

## Verificação executada

- `yarn run check` passou (lint, typecheck, 9 arquivos / 19 testes e repo-checks).
- `yarn build` passou; `dist/` contém `index.html`, `404.html`, `.nojekyll`, `app-ads.txt` e `assets/`.
- App de produção (`yarn preview --host 127.0.0.1 --port 4173`) aberto em desktop (1280x800) e mobile (375x812; também 320px, 768px e pontos da quebra de 640px): sem overflow horizontal (`scrollWidth === innerWidth`), cabeçalho/nav/idioma/rodapé visíveis, navegação por links do menu, links do rodapé e botões PT/EN funcionando nos dois tamanhos.
- Rotas diretas testadas em `/pt`, `/en`, `/pt/tic-tac-toe-3d`, `/en/tic-tac-toe-3d`, `/pt/lamps`, `/en/lamps`, `/pt/privacy-policy`, `/en/privacy-policy`, `/pt/contact`, `/en/contact`; títulos e `aria-current` corretos; troca de idioma preserva caminho, query e hash e grava `site-games.locale`; raiz com preferência salva redireciona ao idioma correspondente.
- 404 testado em `/pt/rota-inexistente` e `/en/rota-inexistente`, com troca de idioma preservando a rota e botão voltando para a home localizada.
- Fallback do GitHub Pages testado com um servidor descartável em `/tmp/opencode/ghpages_server.py` servindo `dist/` e devolvendo `404.html` com status 404 para arquivos ausentes (o `vite preview` tem fallback SPA próprio e não exercita o `404.html`): `/pt`, `/en/lamps?x=1#frag`, `/en/tic-tac-toe-3d` e `/pt/rota-inexistente` chegaram ao app no caminho original com o conteúdo correto.

## Findings

### 1. Raiz ignora o idioma detectado do navegador em inglês

- Exigência: ADR 0004 e README dizem que a raiz `/` redireciona para o idioma preferido salvo no navegador ou para o idioma detectado, com português como padrão; o ROADMAP fala em idioma preferido ou inglês; a Etapa 3 inclui o redirecionamento da raiz.
- Sonda: Chromium headless com perfil novo e sem `localStorage`, `LANG=en_US.UTF-8 chromium --headless --lang=en-US --user-data-dir=/tmp/opencode/chrome-en --virtual-time-budget=3000 --dump-dom http://127.0.0.1:4174/` (em uma data URL, o mesmo perfil retornou `navigator.language === 'en-US'`). Resultado: a página terminou em `/pt` com `<h1>Site em construção</h1>`, em vez de `/en` com o conteúdo em inglês.
- Causa: em `src/i18n/context.ts`, `resolveInitialLocale()` só testa `navigator.language` iniciando por `pt` e devolve `DEFAULT_LOCALE`, que também é `'pt-BR'`; qualquer navegador em inglês cai em português. O comportamento já vinha da Etapa 1, mas a Etapa 3 o mantém ao declarar o redirecionamento da raiz concluído e o README/ADR prometem a detecção.

## Notes

- `document.documentElement.lang` permanece `pt-BR` em rotas `/en` (carga direta e após trocar o idioma); considerar ajustar junto com a semântica/SEO da Etapa 8.
- `document.title` permanece "JLMCDeveloper" em todas as rotas e idiomas, também previsto para a Etapa 8.
- Em URL inexistente aninhada sob um slug válido (ex.: `/pt/privacy-policy/extra`), a página 404 aparece mas o menu marca "Privacidade" com `aria-current="page"`, porque o `NavLink` aceita correspondência por prefixo nas rotas que não são a home.
- O console acusa dois 404 de `favicon.ico` (sem favicon até a Etapa 8).
- A página 404 não tem link próprio no menu/rodapé, apenas a rota catch-all; esperado para a etapa.
