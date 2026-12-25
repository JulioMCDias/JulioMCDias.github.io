# ADR 0006 · Testes fora de src/ e comando único check

## Contexto

O template do Vite não traz testes nem verificação automática de regras do repositório. O projeto precisa impedir que testes fiquem misturados ao código de produção e garantir uma checagem única antes de cada commit.

## Decisão

- Testes ficam em `tests/`, espelhando o caminho do arquivo testado em `src/`.
- Usar Vitest com ambiente jsdom, Testing Library e `@testing-library/jest-dom`.
- Criar `tools/repo-checks/` com regras puras e testes próprios em `tools/repo-checks/tests/`.
- A primeira regra do `repo-checks` reprova arquivo de teste dentro de `src/`, conferindo arquivos versionados e não ignorados do repositório.
- O comando `yarn run check` roda, em sequência: lint, tipos, testes e regras do repositório. No Yarn 1, `yarn check` sem `run` executa o comando interno de verificação do lockfile, por isso a documentação usa a forma explícita.
- Testes de regras visuais e de tradução ficam em `tests/` na raiz, espelhando o que verificam.

## Alternativas

- Testes dentro de `src/`: padrão comum no ecossistema, mas mistura o que vai para o build com o que só serve para conferir.
- Rodar só o build como checagem: não pega regras como teste dentro de `src/` nem tradução ausente.

## Consequências

- Todo arquivo novo de teste precisa respeitar a pasta `tests/`.
- O `check` depende de Git disponível para listar os arquivos do repositório.
- Scripts e regras do repositório precisam de teste próprio quando mudarem.
