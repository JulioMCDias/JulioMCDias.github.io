# ADR 0005 · Desenvolvimento pelo tlc-spec-lean

## Contexto

O projeto será desenvolvido com apoio de agentes de IA e precisa de um fluxo que evite decisões não registradas, testes fracos e entregas sem revisão. A skill `tlc-spec-lean` já é usada como referência pelo dono do projeto.

## Decisão

Adotar a skill `tlc-spec-lean` instalada em `.agents/skills/tlc-spec-lean`, com link em `.claude/skills/tlc-spec-lean`:

- Funcionalidades com plano aprovado em `.specs/features/<feature>/plan.md`.
- Implementação em fatias verticais, um commit por fatia, cada uma com teste e tela funcionando quando houver tela.
- Revisão por subagente fresco ao final, seguida de uma passagem de correção.
- Decisões que vinculam trabalhos futuros registradas em `.specs/STATE.md`.
- Pull requests gerados pela skill `create-pr`, versionada em `.claude/skills/create-pr`.

## Alternativas

- Desenvolvimento direto sem plano: mais rápido no início, mas com maior chance de retrabalho e decisões perdidas.
- Outro fluxo spec-driven: válido, porém exigiria nova instalação e treinamento do time.

## Consequências

- Mudanças maiores passam por plano aprovado antes do código.
- O `STATE.md` e os ADRs precisam ser mantidos junto com as mudanças que tomam decisões.
- O repositório versiona as skills e o `skills-lock.json` junto com o código.
