verified_sha: a9c76d13bff90d43a7bbf550828b222698065b15

# Revisão · e7-pagina-de-contato

Veredito: a Etapa 7 atende ao pedido, à resposta do usuário sobre o e-mail (`juliomarquesdeveloper@gmail.com`), à Etapa 7 e às decisões da `ROADMAP.md` (Forma de contato, 26/12/2026), ao `AGENTS.md` e ao ADR 0010, frase por frase. A página `/pt/contact` e `/en/contact` apresenta o e-mail em destaque, com link `mailto:juliomarquesdeveloper@gmail.com` vindo de `CONTACT_EMAIL` (o mesmo usado na política de privacidade), observação de que não há formulário e de que o app de e-mail do dispositivo será aberto, sem formulário nem serviço externo. Títulos, textos, região nomeada, nome acessível do link, foco de teclado e responsividade estão corretos nas duas rotas e nos três viewports testados.

Sem achados confirmados; nenhuma linha `differs` e nenhum stub de rede necessário.

## Verificação executada

- `yarn run check` passou (lint, typecheck, 16 arquivos / 36 testes e `repo-checks`); `yarn build` passou; os dois commits da etapa (`1dcf736` e `a9c76d1`) passam no `check_commit.py --allow-trailers`. Branch `feature/e7-pagina-de-contato` e escopos `web`/`roadmap` conforme o fluxo de Git.
- App de produção servido por `yarn preview` e aberto via CDP Chromium headless em `/pt/contact` e `/en/contact`, em 1280x800, 375x812 e 320x640: sem overflow horizontal (`scrollWidth` igual a `innerWidth` em todas as combinações), nenhum elemento fora da viewport, sem erros de console e sem `form`/`input`/`textarea`/`select`/botão de envio. O botão de e-mail mede `237.9px` de largura e cabe em uma linha em 320px (`x=33` a `x=270.9`).
- Conteúdo conferido nos dois idiomas: `h1` "Contato" / "Contact"; descrição "Fale com JLMCDeveloper por e-mail." / "Get in touch with JLMCDeveloper by email."; `h2` "E-mail" / "Email"; introdução pedindo mensagem para dúvidas, sugestões ou solicitações relacionadas aos jogos e à privacidade; endereço `juliomarquesdeveloper@gmail.com`; observação de ausência de formulário e abertura do app de e-mail. Equivalência verificada chave por chave nos dicionários (`contact.title`, `contact.description`, `contact.emailTitle`, `contact.emailIntro`, `contact.note`), com a chave `contact.placeholder` removida dos dois idiomas e sem referências restantes.
- Link: único link do `main` é o do e-mail, com `href="mailto:juliomarquesdeveloper@gmail.com"`, texto e nome acessível `juliomarquesdeveloper@gmail.com`, sem `target="_blank"`. O endereço vem de `CONTACT_EMAIL` em `src/constants.ts`, o mesmo importado por `PrivacyPolicyPage.tsx`, centralizando o valor nas duas páginas; o prefixo `mailto:` segue o mesmo padrão já usado na política.
- Acessibilidade: um `h1` e um `h2` em ordem, `section` nomeada por `aria-labelledby` com `useId()` (ID único, rótulo resolvido), link de e-mail alcançável por Tab e com `outline` visível de `2px solid rgb(56, 189, 248)`, com contraste adequado (texto escuro sobre azul-claro). Navegação por teclado percorre cabeçalho, seletor de idioma, link de e-mail e rodapé.
- Navegação: o link "Contato" do menu a partir de `/pt/` leva a `/pt/contact`; o seletor de idioma em `/pt/contact` leva a `/en/contact` mantendo a rota e atualizando título e textos.
- Regras do repositório: nenhum texto visível fixo no JSX (textos via `t()` e props), nenhuma cor solta (apenas tokens de `src/theme/tokens.ts`), teste em `tests/pages/Contact/ContactPage.test.tsx` espelhando `src/pages/Contact/ContactPage.tsx`, fora de `src/`. `ContactCard` em `src/components/sections/ContactCard/` com `index.ts`.
- Documentação alinhada: `ROADMAP.md` (Forma de contato decidida em 26/12/2026, Etapa 7 concluída em 27/12/2026, risco atualizado), `docs/adr/0010-contato-por-email-direto.md`, `docs/adr/README.md` e `.specs/STATE.md` (AD-011). A proteção contra spam condicionada ao uso de formulário não se aplica, já que o ADR 0010 descarta formulário.

## Findings

Nenhum achado confirmado; nenhuma linha `differs`.

## Notes

- `document.documentElement.lang` permanece `pt-BR` em `/en/contact`; já anotado nas etapas anteriores e previsto para a Etapa 8.
- `document.title` permanece `JLMCDeveloper` nas duas rotas/idiomas; já anotado e previsto para a Etapa 8.
- O contorno de foco customizado em azul aparece no link de e-mail e no seletor de idioma; os links do cabeçalho e do rodapé ainda usam o contorno padrão do navegador, já existente e previsto para a Etapa 8.
- O prefixo `mailto:` é montado no ponto de uso (`ContactCard` e `PrivacyPolicyPage`), enquanto só o endereço está em `CONTACT_EMAIL`; comportamento correto e coerente com a política, mas o esquema poderia ficar em `constants.ts` se o time quiser centralizar também o prefixo.
- Não há `plan.md` em `.specs/features/e7-pagina-de-contato/`; a etapa foi conduzida sem plano, conforme informado no pedido, e apenas esta revisão foi registrada.
- A porta 4173 já estava ocupada por um `vite preview` iniciado antes desta revisão; usei a porta 4174 para o meu servidor de preview e encerrei apenas o meu processo.
