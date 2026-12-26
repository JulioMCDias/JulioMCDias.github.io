verified_sha: f7ed7c25a95f91ee4668e46a2f0876a9798890c1
fix_pass_sha: e9e072b1e25cb6a00cbf723bb12338bb98de7fb1

# Revisão · e4-home-vitrine

Veredito: um achado confirmado por sonda (registro da decisão do nome de exibição ainda pendente no ROADMAP e no AGENTS). A vitrine da Home e o restante da Etapa 4 estão implementados e verificados.

Sem capturas fornecidas pelo usuário; nenhuma linha `differs`. Nenhum stub de rede foi necessário.

## Verificação executada

- `yarn run check` passou (lint, typecheck, 12 arquivos / 28 testes e repo-checks).
- `yarn build` passou; `dist/` inclui `assets/tic-tac-toe-3d-DeB_bSYn.webp` (23,21 kB) e `lamps.webp` (3,18 kB) incorporado como data URI WebP pelo Vite.
- App de produção (`yarn preview --host 127.0.0.1 --port 4173`) aberto via CDP Chromium headless em `/pt` e `/en` com 1280x800, 375x812 e 320x568: sem overflow horizontal (`scrollWidth === innerWidth`), hierarquia h1/h2/h3, dois cards em duas colunas no desktop e uma no mobile, ícones 256x256 carregados e exibidos em 72px, resumos e links traduzidos, foco/teclado percorrendo cabeçalho, seletor de idioma, Play Store e rodapé, troca PT/EN preservando a rota e gravando `site-games.locale`.
- Hrefs exatos conferidos no DOM: TTT `https://play.google.com/store/apps/details?id=com.julio.jogodavelha` e Lamps `https://play.google.com/store/apps/details?id=com.jlmcdeveloper.lamps`, ambos com `target="_blank"` e `rel="noopener noreferrer"`; as duas URLs responderam 200 e os títulos das fichas da Play Store são "Tic Tac Toe 3D" e "Lamps".
- Ícones baixados das fichas atuais da Play Store conferem visualmente com `src/assets/games/tic-tac-toe-3d.webp` e `src/assets/games/lamps.webp`; ambos são WebP 256x256.
- Regras do repositório: nenhum teste em `src/`, chaves de tradução presentes e usadas nos dois idiomas, nenhuma cor solta fora de `src/theme/tokens.ts` (check passou); textos visíveis, `aria-label` e `alt` vêm do i18n.

## Findings

### 1. Decisão do nome de exibição continua pendente no ROADMAP e no AGENTS

- Exigência: resposta do usuário `Nome de exibição do desenvolvedor: "JLMCDeveloper (Recomendado)"`; o AGENTS.md manda atualizar `ROADMAP.md`, ADR e `.specs/STATE.md` quando uma decisão muda e ainda afirma que o nome e os assets oficiais dependem de confirmação do dono.
- Sonda: `grep -nE 'Definir o nome|Decidir nome|dependem de confirmação' ROADMAP.md AGENTS.md` (executada na raiz) retornou:
  ```
  ROADMAP.md:62:Decidir nome de exibição do desenvolvedor (`JLMCDeveloper` ou `Julio Marques`), e fornecer ícones, screenshots e textos finais dos dois jogos, além do link da Play Store do Lamps (o link do Tic Tac Toe 3D já é conhecido).
  ROADMAP.md:216:- [ ] Definir o nome de exibição do desenvolvedor (JLMCDeveloper ou Julio Marques).
  AGENTS.md:85:- Nome de exibição do desenvolvedor e assets oficiais ainda dependem de confirmação do dono; não inventar logos ou textos comerciais.
  ```
  Enquanto isso, o app já publica `JLMCDeveloper` em `site.name`, `home.subtitle` e `footer.copyright`, e a linha 213 do ROADMAP já marca os ícones oficiais como obtidos.
- Efeito: o repositório mantém em aberto uma decisão já tomada pelo usuário e uma regra do AGENTS desatualizada, contrariando o fluxo de atualização do próprio AGENTS. Corrigir as linhas indicadas e registrar a decisão no STATE/ROADMAP.

## Notes

- `ROADMAP.md` segue com "Atualizado em 25/12/2026" no topo e a pendência "Fornecer screenshots e textos finais dos dois jogos" em aberto, coerente com a Etapa 5.
- `docs/adr/0004-rotas-por-idioma-e-estrutura-do-front.md` só cita `src/assets/icons/`; `src/assets/games/` está registrado apenas em `.specs/STATE.md` (AD-007) e no README.
- `aria-label` dos links da Play Store ("Ver Tic Tac Toe 3D na Play Store" / "Ver Lamps na Play Store") não contém o texto visível "Ver na Play Store" de forma contígua (possível atrito com WCAG 2.5.3 para controle por voz); os nomes acessíveis são distintos.
- Links da Play Store abrem em nova aba sem aviso explícito para leitores de tela.
- `document.documentElement.lang` permanece `pt-BR` em `/en` e `document.title` permanece "JLMCDeveloper" em todas as rotas/idiomas (já anotado na Etapa 3; previsto para a Etapa 8).
- Console registra 404 de `favicon.ico` (já anotado na Etapa 3; previsto para a Etapa 8).
- A apresentação do desenvolvedor se resume à marca JLMCDeveloper no cabeçalho/rodapé e ao texto do hero ("Conheça os jogos de JLMCDeveloper..."); não há bloco biográfico dedicado, coerente com a ausência de textos comerciais aprovados.
- `lamps.webp` (3.180 bytes) é incorporado pelo Vite como data URI em vez de arquivo em `dist/assets`; `tic-tac-toe-3d.webp` sai como asset de 23,21 kB, ambos WebP 256x256.
