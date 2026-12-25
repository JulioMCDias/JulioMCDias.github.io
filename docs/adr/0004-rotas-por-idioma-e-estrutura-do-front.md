# ADR 0004 · Rotas prefixadas por idioma e estrutura do front

## Contexto

O site é bilíngue e precisa de URLs que indiquem o idioma para SEO e compartilhamento. O front também precisa de uma organização simples que comporte as páginas dos dois jogos, privacidade e contato nas etapas seguintes.

## Decisão

- Usar `react-router-dom` com rotas prefixadas por idioma: `/pt` e `/en`, com o restante do caminho depois do prefixo.
- A raiz `/` redireciona para o idioma preferido salvo no navegador, ou para o idioma detectado, com português como padrão.
- Trocar o idioma preserva o restante da rota atual.
- Organizar o front em:
  - `src/components/base/<Componente>/` para componentes reutilizáveis;
  - `src/components/sections/<Componente>/` para blocos de tela;
  - `src/layouts/<Layout>/` para a moldura das páginas;
  - `src/pages/<Pagina>/` para as telas;
  - `src/theme/tokens.ts` para cores, fontes e espaçamentos;
  - `src/assets/icons/` para ícones SVG com `currentColor`.
- Os componentes usam styled-components e importam valores fixos de `src/constants.ts` e tokens de `src/theme/tokens.ts`.

## Alternativas

- Rotas únicas sem prefixo de idioma: mais simples, mas pior para SEO e para compartilhar um link em um idioma específico.
- Vite com múltiplas páginas HTML: dispensa o roteador, porém aumenta a duplicação de layout e traduções.

## Consequências

- O `public/404.html` precisa redirecionar rotas do GitHub Pages para o `index.html` preservando o caminho.
- O layout base e o seletor de idioma vivem na moldura comum às rotas.
- Cores e tamanhos fixos ficam centralizados nos tokens, verificados por teste.
