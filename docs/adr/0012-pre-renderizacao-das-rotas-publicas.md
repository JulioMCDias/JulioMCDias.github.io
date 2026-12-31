# ADR 0012 · Pré-renderização das rotas públicas

## Contexto

O site é uma SPA publicada no GitHub Pages. Rotas diretas como `https://juliomcdias.github.io/en/privacy-policy` caíam no `404.html`, que respondia com status HTTP 404 e só recuperava a página via JavaScript. A Play Console validou a URL da Política de Privacidade e a rejeitou como "Página não encontrada", porque o verificador recebia 404 antes de qualquer execução de script.

## Decisão

- Extrair as rotas para `AppRoutes`, permitindo renderização no servidor com `StaticRouter` e no cliente com `BrowserRouter`.
- Gerar no build, para cada rota pública em pt-BR e en, uma pasta com `index.html` contendo o HTML já renderizado, os estilos do styled-components e os scripts do bundle.
- Hidratar a aplicação no navegador com `hydrateRoot` quando a página já vier preenchida, mantendo `createRoot` no servidor de desenvolvimento.
- Manter `public/404.html` apenas para rotas realmente inexistentes.
- Fazer o build executar um build SSR temporário em `dist-ssr` e o script `tools/prerender.mjs`; a pasta temporária é removida ao fim.

## Alternativas

- Trocar a política de privacidade para uma página HTML estática separada: descartado por duplicar conteúdo e manter duas fontes de texto.
- Usar apenas o redirecionamento do `404.html`: descartado porque mantém o status HTTP 404 e já foi rejeitado pela Play Console.
- Adotar um framework de SSR completo: descartado por ser desnecessário para um site estático de poucas rotas.

## Consequências

- As rotas diretas passam a responder com status 200 após o redirecionamento de barra final do GitHub Pages (`/en/privacy-policy` → `/en/privacy-policy/`).
- O conteúdo das páginas fica disponível no HTML mesmo sem JavaScript, inclusive para verificadores da Play Store e mecanismos de busca.
- O build passa a ter uma etapa SSR e os testes de renderização precisam cobrir as rotas públicas.
- A hidratação precisa continuar sem divergências entre o HTML gerado e o render no cliente.
