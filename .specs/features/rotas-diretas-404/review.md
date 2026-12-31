verified_sha: 3061b192e8edecf40c528dec7faff90b9e5381e3

# Revisão · rotas-diretas-404

Veredito: a correção resolve o erro relatado pela Play Console. `/en/privacy-policy` e `/pt/privacy-policy` respondem com redirecionamento 301 para a barra final e HTTP 200 com a política completa no HTML estático, com CSS do styled-components e sem `dist-ssr` residual; a hidratação no navegador não gera erros e o restante do site não regrediu. Nenhum problema confirmado por sonda.

Sem capturas fornecidas pelo usuário; nenhuma linha `differs`.

## Verificação executada

- `yarn run check` passou (lint, typecheck, 17 arquivos / 39 testes e repo-checks).
- `yarn build` passou e removeu `dist-ssr`; gerou `dist/index.html`, `dist/404.html`, `dist/app-ads.txt`, `dist/.nojekyll`, assets e as dez rotas públicas em pastas com `index.html` (`/pt` e `/en` para home, jogos, política e contato).
- `dist/en/privacy-policy/index.html` (18.169 bytes) e `dist/pt/privacy-policy/index.html` (18.823 bytes) contêm o `<div id="root">` preenchido, uma tag `<style data-styled="true">` com o CSS do styled-components (incluindo o `GlobalStyle`, conferido por `box-sizing:border-box`, `background:#0f172a` e `font-family:system-ui,sans-serif`) e as 45 chaves `privacy.*` do dicionário do idioma correspondente, incluindo LGPD, Google Play Services, AdMob, Firebase Analytics e `mailto:juliomarquesdeveloper@gmail.com`. Todos os `href`/`src` locais dos HTMLs gerados apontam para arquivos existentes em `dist/`.
- Servidor estático `python3 -m http.server` em `dist/`: `/en/privacy-policy` e `/pt/privacy-policy` devolveram 301 para a versão com barra final e, seguindo o redirect, 200 com o HTML completo no idioma certo; o mesmo valeu para `/en`, `/pt`, `/en/lamps`, `/pt/lamps`, `/en/tic-tac-toe-3d`, `/pt/tic-tac-toe-3d`, `/en/contact`, `/pt/contact`. A raiz `/` devolveu 200 com o `index.html` da SPA.
- Servidor descartável em `/tmp/opencode/ghp-server.py` simulando o GitHub Pages (directory index e `404.html` com status 404 para arquivos ausentes): `/en/unknown` recebeu 404 com `404.html`, o script redirecionou para `/?/en/unknown` e o app terminou na URL original mostrando a página "Page not found" sem erro de hidratação.
- Conteúdo sem JavaScript conferido por `curl` e por Chromium headless com execução de scripts desabilitada em `/en/privacy-policy/`: política completa em inglês, `mailto:` correto, fundo `rgb(15, 23, 42)`, `margin: 0px` e sem overflow.
- Chromium headless/CDP em `/en/privacy-policy` (1280x800 e 375x812) e `/pt/privacy-policy` (1280x800): nenhum erro de console relevante (só `/favicon.ico` 404 em uma carga), `scrollWidth <= innerWidth`, troca de idioma navegando de `/en/privacy-policy/` para `/pt/privacy-policy/` e vice-versa com `h1` e botões `aria-pressed` corretos, link `mailto:` presente.
- Demais rotas carregadas em desktop (`/`, `/en`, `/pt`, jogos e contato nos dois idiomas, `/en/unknown`) e mobile 375x812 (`/en`, `/pt/lamps`, `/en/tic-tac-toe-3d`, `/en/contact`): `h1` correto, sem overflow, imagens dos jogos carregadas (`naturalWidth > 0`), links internos e `mailto:` corretos, sem erros de console além do favicon e do 404 esperado da rota inexistente. Navegação cliente por menu de privacidade para contato, Lamps e home funcionou sem recarregar a página e sem erros.
- `yarn dev` em porta livre devolveu 200 para `/en/privacy-policy` com `<div id="root">` vazio, preservando o caminho `createRoot`; `dist/404.html` e `dist/app-ads.txt` seguem presentes.

## Findings

Nenhum problema confirmado por sonda. Sem capturas fornecidas pelo usuário; nenhuma linha `differs`.

## Notes

- `document.title` segue "JLMCDeveloper" e `<html lang>` segue `pt-BR` também nas rotas `/en`; a Etapa 8 foi pulada por decisão do dono (ADR 0011), não é regressão desta correção.
- Não há favicon até a Etapa 8; o único 404 de console observado nas rotas válidas foi `/favicon.ico`.
- O README não cita `src/entry-server.tsx` nem `tools/prerender.mjs` na árvore de estrutura, embora descreva o build com pré-renderização no comando `yarn build`.
- A raiz `/` continua servida pelo `index.html` sem conteúdo pré-renderizado e depende de JavaScript para redirecionar ao idioma; não afeta a URL da política e já era o comportamento anterior.
- O `python3 -m http.server` devolve sua própria página de erro para rotas inexistentes; o uso real de `404.html` pelo GitHub Pages precisou do servidor descartável citado acima.
- O `rmSync` de `dist-ssr` em `tools/prerender.mjs` só roda ao final do script; se a pré-renderização lançar erro, a pasta temporária pode sobrar (não ocorreu no build validado).
