# ADR 0002 · Publicação em https://juliomcdias.github.io/ com app-ads.txt na raiz

## Contexto

O AdMob exige o arquivo `app-ads.txt` na raiz do domínio informado como site do desenvolvedor na Play Console. O site estava configurado como projeto em `https://juliomcdias.github.io/site-games/`, o que colocaria o arquivo em um subdiretório.

## Decisão

Aprovada pelo dono em 25/12/2026 a Opção A do `ROADMAP.md`: publicar o site no repositório de usuário `JulioMCDias.github.io`, servido em `https://juliomcdias.github.io/`, com `base: '/'` no Vite e o `app-ads.txt` em `public/app-ads.txt`, servido na raiz do domínio.

## Alternativas

- Domínio próprio com `CNAME`: resolve a raiz, mas tem custo anual e configuração de DNS.
- Manter `/site-games/`: mais simples, porém com risco de o AdMob não encontrar o arquivo.

## Consequências

- O `base` do Vite passa de `/site-games/` para `/`.
- A URL do site do desenvolvedor na Play Console será `https://juliomcdias.github.io/`.
- A Etapa 2 do roadmap precisa definir se o repositório atual será renomeado para `JulioMCDias.github.io` ou se o deploy publicará nele.
- O deploy não será alterado nesta etapa sem nova confirmação operacional.
