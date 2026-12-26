verified_sha: e43e05bb45f01cf9b01871d74eaeec2aa044830d
fix_pass_sha: 356491690ce8f4b9c2f0768526b3b7abac7dccba

# Revisão · e5-paginas-dos-jogos

Veredito: dois achados confirmados em textos alternativos das capturas do Lamps que não descrevem o conteúdo real das imagens. O restante da Etapa 5 está implementado e verificado: páginas dos dois jogos nos dois idiomas, textos adaptados do Google Sites, características/regras/campanha, galerias WebP retrato/paisagem, botão da Play Store no topo e responsividade.

Sem capturas fornecidas pelo usuário; nenhuma linha `differs`. Nenhum stub de rede foi necessário.

## Verificação executada

- `yarn run check` passou (lint, typecheck, 14 arquivos / 32 testes e `repo-checks`).
- `yarn build` passou; as capturas da galeria saem em `dist/assets/` (o Vite deduplica as três capturas idênticas do Lamps entre pt-BR e en, resultando em 13 assets de captura gerados a partir das 16 fontes), e os ícones continuam em `src/assets/games/` (o do Lamps é embutido como data URI WebP pelo Vite, comportamento já existente).
- App de produção (`yarn preview --host 127.0.0.1 --port 4173`) aberto via CDP Chromium headless em `/pt/tic-tac-toe-3d`, `/en/tic-tac-toe-3d`, `/pt/lamps` e `/en/lamps`, em 1280x800, 375x812 e 320x640: sem overflow horizontal em nenhuma combinação, hierarquia com um `h1` e `h2` por seção (`Sobre o jogo`/`Características`/`Capturas de tela` ou `Regras`/`Campanha`), regiões nomeadas por `aria-labelledby`, imagens da galeria com `loading="lazy"` e todas carregadas (`complete === true` e `naturalWidth > 0`) ao rolar até elas.
- Galerias responsivas: Tic Tac Toe 3D em 4 colunas no desktop e 2 no mobile; Lamps em 2 colunas no desktop e 1 no mobile; proporções 9:16 e 16:9 conferem com as dimensões intrínsecas (480x853 e 960x536) sem distorção perceptível.
- Textos conferidos contra as páginas atuais do Google Sites (`/tic-tac-toe-3d` e `/lamps`): descrição, características, níveis de dificuldade, tabuleiros, multiplayer, regras e campanha estão adaptados nos dois idiomas, com termos técnicos e números corretos (mais de 100 níveis / mais de 70 níveis, 7 tabuleiros, 5 níveis de IA, 3 cores, Bluetooth).
- Links externos no DOM: `https://play.google.com/store/apps/details?id=com.julio.jogodavelha` e `https://play.google.com/store/apps/details?id=com.jlmcdeveloper.lamps`, ambos com `target="_blank"` e `rel="noopener noreferrer"`, nomes acessíveis específicos por jogo e URLs respondendo 200.
- Imagens: 16 capturas WebP presentes nas pastas `src/assets/games/screenshots/<jogo>/<locale>/` (4 por jogo e idioma), entre 6,08 kB e 62,25 kB; ícones reutilizados de `src/assets/games/` (WebP 256x256).
- Regras do repositório: nenhum teste em `src/`, nenhuma cor solta fora de `src/theme/tokens.ts`, textos visíveis e `alt` vindos dos dicionários pt-BR/en, `ROADMAP.md`/`docs/adr/0008-conteudo-das-paginas-dos-jogos.md`/`.specs/STATE.md`/`README.md` atualizados com a decisão e a conclusão da Etapa 5.

## Findings

### 1. Texto alternativo em inglês da primeira captura do Lamps descreve outro circuito

- Exigência: ADR 0008 (`texto alternativo em cada idioma`) e Etapa 5 do ROADMAP (`imagens otimizadas e texto alternativo`); o `alt` deve descrever a imagem exibida em cada idioma.
- Sonda: em `/en/lamps` no preview, o `alt` da primeira imagem da galeria é `Lamps screen with a simple circuit containing one switch and one lamp`, apontando para `src/assets/games/screenshots/lamps/en/01.webp` (960x536). Abrindo esse arquivo (e confirmando na tela), a imagem mostra um circuito com dois interruptores e duas lâmpadas de 6 W ligadas a uma fonte de 12 V. Já `lamps/pt-BR/01.webp` tem um interruptor e uma lâmpada de 6 W, coerente com o `alt` em português `Tela do Lamps com um circuito simples de uma chave e uma lâmpada`.
- Efeito: leitores de tela em inglês recebem uma descrição incorreta do circuito mostrado. Corrigir `lamps.screenshots.1` no dicionário `en` (dois interruptores e duas lâmpadas), mantendo o texto pt-BR, ou alinhar a captura caso a intenção fosse mostrar a mesma cena nos dois idiomas.

### 2. Texto alternativo da última captura do Lamps diz que os primeiros níveis estão bloqueados, mas o nível 1 está disponível

- Exigência: mesma exigência de texto alternativo descritivo em cada idioma (ADR 0008 e Etapa 5).
- Sonda: em `/pt/lamps` e `/en/lamps`, o `alt` da quarta imagem é `Tela de seleção de níveis do Lamps com os primeiros níveis bloqueados` / `Lamps level selection screen with the first levels locked`, apontando para `src/assets/games/screenshots/lamps/pt-BR/04.webp` e `.../en/04.webp` (960x536). Abrindo as imagens e conferindo na tela, o nível 1 aparece claro e disponível (`1`), enquanto os níveis 2 a 12 aparecem com cadeado.
- Efeito: a descrição afirma o oposto do estado do primeiro nível. Ajustar `lamps.screenshots.4` nos dois idiomas para indicar que apenas o nível 1 está liberado e os demais estão bloqueados (ou que os níveis seguintes estão bloqueados).

## Notes

- `document.documentElement.lang` permanece `pt-BR` nas rotas `/en`; já anotado nas Etapas 3 e 4 e previsto para a Etapa 8.
- `document.title` permanece `JLMCDeveloper` em todas as rotas/idiomas e o console registra 404 de `favicon.ico`; já anotados e previstos para a Etapa 8.
- `aria-label` dos botões da Play Store ("Ver Tic Tac Toe 3D na Play Store" / "Ver Lamps na Play Store") não contém o texto visível "Ver na Play Store" de forma contígua (possível atrito com WCAG 2.5.3); o padrão já existe na home.
- Os links da Play Store abrem em nova aba sem aviso explícito para leitores de tela.
- O botão da Play Store está no topo da página do jogo, mas visualmente usa o mesmo estilo secundário discreto dos cards da home; o ADR 0008 pede destaque no topo e o posicionamento foi atendido.
- Texto pt-BR `ticTacToe3D.about.2` tem concordância "podem ser jogados sozinho" (mais natural "sozinhos"); ajuste editorial sem impacto funcional.
