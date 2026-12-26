# ADR 0007 · Identidade e assets dos jogos

## Contexto

A Etapa 4 precisava dos ícones oficiais dos dois jogos e do link do Lamps na Play Store para montar a vitrine da home. O nome de exibição do desenvolvedor também ainda estava em aberto no roadmap.

## Decisão

- Nome de exibição do desenvolvedor: `JLMCDeveloper`.
- Ícones oficiais dos dois jogos obtidos das fichas de cada app na Google Play, convertidos para WebP 256x256 e guardados em `src/assets/games/`.
- Link do Lamps na Play Store: `https://play.google.com/store/apps/details?id=com.jlmcdeveloper.lamps`.
- Screenshots e textos finais dos dois jogos ainda dependem do dono antes da Etapa 5.

## Alternativas

- Usar o nome pessoal do desenvolvedor: descartado pelo dono em 26/12/2026.
- Criar ícones provisórios: descartado para não inventar identidade visual dos jogos.

## Consequências

- O cabeçalho, o rodapé e os textos do site usam `JLMCDeveloper`.
- As páginas dos jogos devem reutilizar os ícones de `src/assets/games/`.
- Novos assets oficiais, como screenshots, entram somente depois de fornecidos pelo dono.
