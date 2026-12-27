verified_sha: 0c1e98ae33ace3bf5921f4714be61e44f1b897ea

# Revisão · e6-politica-de-privacidade

Veredito: a Etapa 6 atende ao pedido, às respostas do usuário, à decisão da Etapa 6 do `ROADMAP.md`, ao `AGENTS.md` e ao ADR 0009. A política única cobre os dois jogos (Tic Tac Toe 3D e Lamps), Google Play Services, AdMob e Firebase Analytics, consentimento para anúncios personalizados e analytics, LGPD (Lei nº 13.709/2018) com controlador JLMCDeveloper e transferência internacional, data de atualização 26/12/2026, e-mail `juliomarquesdeveloper@gmail.com`, e todos os temas exigidos pelo ADR, nos dois idiomas, com links seguros, boa acessibilidade e boa responsividade.

Sem achados confirmados; nenhuma linha `differs` e nenhum stub de rede necessário.

## Verificação executada

- `yarn run check` passou (lint, typecheck, 15 arquivos / 34 testes e `repo-checks`); `yarn build` passou; commits das duas alterações da etapa (`77e2d1f` e `0c1e98a`) passam no `check_commit.py`.
- App de produção (`yarn preview --host 127.0.0.1 --port 4173`) aberto via CDP Chromium headless em `/pt/privacy-policy` e `/en/privacy-policy`, em 1280x800, 375x812 e 320x640: sem overflow horizontal nem elemento fora da viewport em nenhuma combinação; o link de e-mail cabe em uma linha em 320px (`251px` de largura, início em `x=16`).
- Conteúdo conferido seção por seção: introdução, coleta e uso, serviços de terceiros, consentimento e anúncios, dados de log, cookies e dados do site, provedores de serviço, segurança, links para outros sites, privacidade das crianças, direitos da LGPD, alterações e contato. Os dois jogos e os três serviços são citados nominalmente; a LGPD traz Lei nº 13.709/2018, controlador JLMCDeveloper, direitos listados e transferência internacional; a declaração de que o site não coleta dados pessoais corresponde à realidade (o único item em `localStorage` é `site-games.locale`, confirmado em navegador).
- Título `h1` ("Política de Privacidade" / "Privacy Policy") e data `Última atualização: 26 de dezembro de 2026` / `Last updated: December 26, 2026` corretos nos dois idiomas; troca de idioma pelo seletor no cabeçalho preserva a rota (`/pt/privacy-policy` → `/en/privacy-policy`) e atualiza todo o texto.
- Links externos no DOM: Google Play Services (`https://policies.google.com/privacy`), AdMob (`https://support.google.com/admob/answer/6128543`) e Firebase Analytics (`https://firebase.google.com/support/privacy`), todos com `target="_blank"` e `rel="noopener noreferrer"`, e as três URLs respondem HTTP 200. O link de contato é `mailto:juliomarquesdeveloper@gmail.com`, vindo de `CONTACT_EMAIL` em `src/constants.ts`.
- Acessibilidade: um `h1` e doze `h2` em ordem, doze `section` nomeadas por `aria-labelledby` com IDs únicos (sem IDs duplicados), `focus-visible` com contorno azul de 2px alcançável por Tab nos links externos e no `mailto`, links com sublinhado e contraste adequado.
- Textos pt-BR e en equivalentes chave por chave, revisados em comparação; nenhuma chave faltando e nenhum texto visível fixo no JSX; cores apenas pelos tokens; teste em `tests/pages/PrivacyPolicy/PrivacyPolicyPage.test.tsx`, fora de `src/`.
- Documentação atualizada: `ROADMAP.md` (decisão, Etapa 6 concluída, risco e pendências), `docs/adr/0009-politica-de-privacidade-dos-dois-apps.md`, `docs/adr/README.md` e `.specs/STATE.md` (AD-010).

## Findings

Nenhum achado confirmado; nenhuma linha `differs`.

## Notes

- `document.documentElement.lang` permanece `pt-BR` em `/en/privacy-policy`; já anotado nas Etapas 3, 4 e 5 e previsto para a Etapa 8.
- `document.title` permanece `JLMCDeveloper` nas duas rotas/idiomas; já anotado e previsto para a Etapa 8.
- Os links externos abrem em nova aba sem aviso explícito para leitores de tela, seguindo o mesmo padrão dos links da Play Store já existentes.
- O texto de consentimento diz que o consentimento pode ser dado, recusado ou alterado nas configurações de anúncios do dispositivo e da Conta do Google; confirmar na revisão do dono se isso reflete o fluxo real de consentimento dos apps (por exemplo, diálogo de consentimento do AdMob) quando houver.
- O link do AdMob aponta para a página oficial "AdMob policies and restrictions" e o de Google Play Services para a Política de Privacidade geral do Google; ambos são oficiais e respondem 200, mas vale o dono confirmar se são as páginas desejadas.
- A política entra em revisão final do dono a cada mudança de serviços ou obrigação legal, conforme a decisão registrada no `ROADMAP.md` e no ADR 0009.
