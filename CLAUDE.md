# CLAUDE.md

Leia primeiro o `ROADMAP.md` (etapas, decisões e pendências) e siga o `AGENTS.md`.

@AGENTS.md

## Exclusivo do Claude Code

- Planos e revisões seguem a skill `tlc-spec-lean` instalada em `.claude/skills/tlc-spec-lean`.
- Pull requests seguem a skill `create-pr` em `.claude/skills/create-pr`.
- Antes de cada commit, valide a mensagem com `python3 .agents/skills/tlc-spec-lean/scripts/check_commit.py --message "<mensagem>" --allow-trailers`.
- Não faça `git push` nem deploy sem pedido explícito do dono.
