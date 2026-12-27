# ADR 0011 · Etapa 8 pulada

## Contexto

A Etapa 8 do roadmap previa `title`, meta description, Open Graph e favicon por página e idioma, `hreflang`, `robots.txt`, `sitemap.xml`, revisão de acessibilidade e verificação de notas do Lighthouse. As etapas 1 a 7 já entregaram o site funcional, bilíngue e publicado, e o dono pediu para pular a Etapa 8 e seguir para a Etapa 9.

## Decisão

- Pular a Etapa 8 por decisão do dono em 27/12/2026, sem bloquear a Etapa 9.
- Não alterar, nesta entrega, os metadados, o favicon, `lang` dinâmico, `hreflang`, `robots.txt`, `sitemap.xml` nem a revisão de acessibilidade e performance.
- Registrar os itens como melhoria futura no `ROADMAP.md`.

## Alternativas

- Implementar a Etapa 8 antes da Etapa 9: descartado pelo dono para encurtar a entrega.
- Implementar só parte da Etapa 8: descartado para não criar escopo parcial sem pedido.

## Consequências

- `document.title` segue `JLMCDeveloper` em todas as rotas e o atributo `lang` segue `pt-BR` também nas rotas em inglês.
- O site continua publicado e funcional, com `app-ads.txt` válido na raiz e rotas respondendo em ambos os idiomas.
- As melhorias de SEO, acessibilidade e performance podem ser retomadas depois sem mudar a arquitetura do site.
