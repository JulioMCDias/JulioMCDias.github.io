# ADR 0008 · Conteúdo das páginas dos jogos

## Contexto

A Etapa 5 precisa publicar as páginas do Tic Tac Toe 3D e do Lamps com textos bilíngues e screenshots, mas os textos finais e as capturas definitivas ainda dependem do dono. O site atual no Google Sites e as fichas dos apps na Play Store já reúnem conteúdo oficial dos dois jogos.

## Decisão

- Usar os textos atuais do Google Sites como referência para as páginas dos jogos, adaptados para pt-BR e en nos dicionários.
- Usar quatro capturas de tela oficiais da ficha de cada jogo na Play Store por idioma, otimizadas em WebP e guardadas em `src/assets/games/screenshots/<jogo>/<locale>/`.
- Manter as imagens da galeria com `loading="lazy"` e texto alternativo em cada idioma, com galerias em retrato para o Tic Tac Toe 3D e em paisagem para o Lamps.
- Destacar o botão da Play Store no topo de cada página do jogo, com atributos de segurança para abertura em nova aba.

## Alternativas

- Aguardar textos e screenshots finais antes de implementar: descartado pelo dono em 26/12/2026 para não atrasar as páginas.
- Montar as páginas sem screenshots: descartado pelo dono, que autorizou usar as capturas oficiais atuais.

## Consequências

- Os textos das páginas dos jogos podem ser revisados futuramente sem mudar a estrutura dos componentes.
- Novas capturas oficiais entram apenas na pasta do idioma correspondente e nos dicionários.
- As páginas dos jogos reutilizam os ícones de `src/assets/games/`.
