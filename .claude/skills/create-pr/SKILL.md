---
name: create-pr
description: 'Abre uma Pull Request no Azure DevOps da branch atual para a branch alvo (ex.: `create-pr master`), depois de uma análise feita por subagentes em paralelo — ferramentas novas e similares já existentes, code review com veredito que cobre código, aderência à spec e casos de teste removidos/invertidos (bloqueia a PR até tudo ser resolvido), e diagrama do fluxo com classificação de risco — e gera a descrição da PR em português a partir disso. Use sempre que o usuário pedir para abrir/criar/subir uma PR ou MR, "mandar pra master", "abrir pull request", "open a PR", "gerar descrição da PR", "revisar antes de abrir PR", ou terminar uma tarefa e quiser levá-la para revisão — mesmo que não cite Azure DevOps.'
---

# create-pr

Abre uma PR **branch atual → branch alvo** no Azure DevOps. Antes, até 3 subagentes analisam a mudança em paralelo; a descrição da PR é montada com o que eles encontram.

Por que esse formato: o revisor humano gasta a maior parte do tempo descobrindo _onde_ olhar e _quanto_ se preocupar. Os subagentes respondem isso antes (o que entrou de ferramenta, o que quebrou regra, quais fluxos são tocados, qual o risco, se está na spec, se algum teste foi afrouxado), e o code review barra problemas quando ainda custam só um commit.

Converse com o usuário e escreva tudo **em português**.

## Argumentos

- **Branch alvo** (obrigatória): ex.: `create-pr master`. Se não vier, pergunte — não assuma; PR para a branch errada leva código não homologado adiante.
- **`--dry-run`** (opcional): faz toda a análise e monta título/descrição, mas não faz push nem cria a PR.

Abaixo, `<alvo>` é a branch alvo, `<skill>` é o diretório desta skill e `<ctx>` é um diretório novo no scratchpad da sessão (ex.: `<scratchpad>/pr-ctx`).

## Fluxo

### 1. Pré-checagens

```bash
git rev-parse --abbrev-ref HEAD
git status --porcelain
git fetch origin <alvo>
git rev-parse --verify origin/<alvo>
git log --no-merges --oneline origin/<alvo>..HEAD
```

- Branch atual = alvo → pare e avise. (Se o usuário está na branch padrão com commits locais, ofereça criar uma branch a partir dela antes de seguir.)
- `origin/<alvo>` não existe → mostre branches remotas parecidas e pergunte.
- Nenhum commit novo → pare: não há o que levar.
- Mudanças não commitadas → avise que elas **não** entram na PR nem na análise e pergunte se quer commitá-las antes (seguindo a convenção de commits do repo) ou seguir sem elas.
- Commits que parecem de outra tarefa → mostre e confirme antes de seguir.

### 2. Coletar o contexto (uma vez para todos)

```bash
bash <skill>/scripts/collect_context.sh "<repo>" origin/<alvo> <ctx>
```

Gera em `<ctx>`: `commits.txt`, `files.txt`, `stat.txt`, `diff.patch`, `base-log.txt`, `manifests.patch`, `removed-tests.txt`, `added-tests.txt`. Os subagentes leem daqui em vez de cada um refazer os mesmos `git diff` — economiza tempo e garante que todos analisem exatamente o mesmo recorte.

Se o diff for gigante (centenas de arquivos), confirme com o usuário se a base está certa antes de gastar os subagentes nele.

### 3. Disparar os subagentes em paralelo

**Pule o subagente 1 quando `<ctx>/tools-candidates.txt` estiver vazio** (o script também avisa "nenhuma candidata — pular subagente 1"): sem manifesto alterado e sem arquivo novo em pasta/config de ferramenta, não há ferramenta nova para avaliar, e o subagente custaria ~35 mil tokens só para responder `Nenhuma.`. Nesse caso trate a resposta dele como `Nenhuma.` (seção omitida da PR) e dispare só os outros dois.

Na **mesma mensagem**, chame a ferramenta `Agent` três vezes (ou duas, sem o subagente 1) (`subagent_type: "general-purpose"`, em background). O `model` de cada um é parte da especificação desta skill — passe sempre:

| #   | description                                | model    | Instruções                             |
| --- | ------------------------------------------ | -------- | -------------------------------------- |
| 1   | Ferramentas adicionadas                    | `haiku`  | `references/agent-1-ferramentas.md`    |
| 2   | Code review pré-PR (código, spec e testes) | `haiku`  | `references/agent-2-code-review.md`    |
| 3   | Diagrama e risco                           | `sonnet` | `references/agent-3-diagrama-risco.md` |

Prompt de cada um (os subagentes não veem esta conversa, então tudo que precisam vai aqui):

```
Leia <skill>/references/<arquivo do subagente> e siga as instruções dele.

REPO: <caminho absoluto do repositório>
BASE: origin/<alvo>
CTX: <ctx>
TAREFA: <ID/nome da tarefa se identificável pela branch, commits ou conversa; senão "desconhecida">
```

Para o subagente 2, acrescente também:

```
RODADA: <n>
ANTERIORES: <apontamentos da rodada anterior; "nenhum" na 1ª>
INSTRUCOES_USUARIO: <preferências do usuário que afetam código/commits, de CLAUDE.md/memória; "nenhuma" se não houver>
DESCARTADOS: <apontamentos que o usuário mandou ignorar, com motivo; "nenhum" na 1ª>
```

Enquanto rodam, adiante o passo 5 (entender o motivo da mudança). Não publique nada antes de todos voltarem.

### 4. Tratar o code review (subagente 2)

O veredito do subagente 2 é o portão da PR. Ele cobre o código (correção, segurança, restrições, commits, verificadores) **e** a aderência à spec e as alterações em casos de teste existentes — um teste invertido ou removido passa no CI sem ninguém notar, e é exatamente o tipo de regressão que só uma decisão explícita do autor segura.

**`APROVADO`** → siga.

**`REPROVADO`** → mostre ao usuário **todos** os apontamentos, do mais grave ao menos, com local (link `arquivo:linha`), regra/fonte, evidência e sugestão — sem resumir a ponto de esconder a evidência, porque é com ela que o usuário decide. Pergunte (com `AskUserQuestion`) o que fazer com cada um:

- **Corrigir e commitar** — você aplica a sugestão e commita seguindo a convenção do repo.
- **Eu mesmo corrijo** — pause até o usuário avisar.
- **Ignorar** — falso positivo ou risco aceito; registre o motivo.
- **Cancelar a PR** — encerre.

Até 4 apontamentos: uma pergunta por apontamento. Mais que isso: pergunte primeiro se quer a mesma decisão para todos.

Depois:

- Se algo foi corrigido, rode `collect_context.sh` de novo e uma nova rodada do subagente 2, com `RODADA` + 1, `ANTERIORES` preenchido e os ignorados em `DESCARTADOS`. Se a correção mudou código de produção de forma relevante, rode de novo também o subagente 3: o diagrama e o risco descritos na PR precisam bater com o diff final.
- Se todos foram ignorados, não precisa de nova rodada.
- Se um apontamento voltar após tentativa de correção, não entre em loop: mostre o que foi tentado e peça nova decisão.

Não abra a PR com apontamento em aberto, mesmo com pressa do usuário — ofereça "Ignorar" para a decisão ficar explícita.

### 5. Entender o motivo da mudança

Junte: mensagens de commit, nome da branch (costuma trazer o ID da tarefa/work item), diff, specs encontradas pelo subagente 2 e a conversa atual. Para **Problema** e **Causa raiz**, pergunte-se se consegue afirmar com evidência ou se está deduzindo. Um "porquê" inventado engana o revisor e fica no histórico — se não estiver claro, pergunte ao usuário de forma específica (cite o que viu no diff). Se ele não souber, omita a seção em vez de preencher com suposição.

### 6. Título e descrição

**Título**: siga a convenção de commits do repo (o subagente 2 a levantou), texto em português. Com vários commits, resuma a mudança como um todo.

**Descrição** — limite do Azure DevOps: **4000 caracteres**. Tudo fica na descrição, **menos o diagrama**, que vai sozinho num comentário da PR (passo 8): é o bloco mais longo e o que mais estoura o limite, e o revisor o consulta à parte. Use o diff final, não o da primeira rodada.

```markdown
## Problema

<1–3 frases; omita se desconhecido>

## Causa raiz

<1–3 frases; omita se desconhecida>

## Solução

<1–3 frases>

## Alterações

- <2–6 itens agrupados por assunto>

## Risco: <Alto|Médio|Baixo>

<1–2 frases do subagente 3: fluxos impactados (n de total) e criticidade>

Diagrama do fluxo: ver comentário da PR.

## Ferramentas adicionadas

<tabela do subagente 1; omita a seção inteira se ele respondeu "Nenhuma.">

## Pontos de atenção

- ⚠️ <ferramenta nova que JÁ EXISTE no projeto (subagente 1)>
- ⚠️ <apontamento R ignorado pelo usuário: título + motivo dele>
- ⚠️ <ponto de atenção do subagente 3, ex.: mudança na distribuição de carga>
  (omita a seção se não houver nada)

## Code review automático

<APROVADO na rodada N> · <n> corrigidos · <n> ignorados · spec e testes: <alterações em teste existente aceitas, se houver>

<tabelas de aderência à spec e de alterações em testes do subagente 2, enxutas>

Work item: #<id>
```

- `Pontos de atenção` é a seção mais importante para o revisor: tudo que os subagentes marcaram com ⚠️ aparece aqui, mesmo que pareça pequeno.
- Linha `Work item` só com ID identificável.
- Se passar de 4000 caracteres, enxugue nesta ordem: tabelas do code review (resuma em contagens), `Alterações` — nunca corte `Pontos de atenção` nem mova outra seção para o comentário.

**Comentário do diagrama** (vai como comentário na PR, e só ele): título `## Diagrama do fluxo` seguido do diagrama do subagente 3, que é texto dentro de um bloco de código — copie como está, sem converter. O Azure DevOps não renderiza Mermaid em PR, então nunca troque o diagrama por Mermaid ou por imagem de serviço externo (isso mandaria a estrutura do projeto para terceiros).

Salve os dois em UTF-8 em `<ctx>/pr_description.md` e `<ctx>/pr_diagram.md`.

### 7. Publicar a branch

Pule em `--dry-run`.

```bash
git rev-parse --abbrev-ref --symbolic-full-name @{u}
git status -sb
```

Sem upstream ou com commits não enviados: `git push -u origin HEAD`. Nunca use `--force`; se o push for rejeitado, pare e explique — reescrever histórico remoto é decisão do usuário.

### 8. Criar a PR no Azure DevOps

Extraia `org`, `project` e `repo` do remote: `https://<user>@dev.azure.com/<org>/<project>/_git/<repo>` (ou `git@ssh.dev.azure.com:v3/<org>/<project>/<repo>`).

Antes de criar, verifique se já existe PR ativa da branch para o alvo (`mcp__azure-devops__repo_pull_request`, `action: "list"`, `sourceRefName`/`targetRefName`). Se existir, não crie outra: mostre o link e pergunte se quer atualizar título/descrição (`action: "update"`).

Escolha o método nesta ordem:

1. **MCP do Azure DevOps disponível** → `mcp__azure-devops__repo_pull_request_write` com `action: "create"`, `project`, `repositoryId: <repo>`, `sourceRefName: "refs/heads/<branch>"`, `targetRefName: "refs/heads/<alvo>"`, `title`, `description`, `workItems` (se houver ID). Depois publique `<ctx>/pr_diagram.md` como comentário com `mcp__azure-devops__repo_pull_request_thread_write` (carregue o schema via ToolSearch).
2. **`az` CLI com extensão azure-devops autenticada** (`az account show` funciona) → `az repos pr create --org https://dev.azure.com/<org> --project <project> --repository <repo> --source-branch <branch> --target-branch <alvo> --title "<título>" --description "$(cat <ctx>/pr_description.md)"`; o diagrama vai como comentário pela API (`az devops invoke` na área `git`, recurso `pullRequestThreads`), ou entregue o arquivo ao usuário para colar.
3. **Nenhum** → gere a URL `https://dev.azure.com/<org>/<project>/_git/<repo>/pullrequestcreate?sourceRef=<branch>&targetRef=<alvo>` e deixe claro que a PR **ainda não foi criada**: o usuário cola título/descrição (mostre os caminhos dos arquivos) e clica em _Create_.

Não adicione revisores, não marque como draft e não configure auto-complete, a menos que o usuário peça.

Em `--dry-run`, só mostre o que seria enviado.

### 9. Resposta final (em português)

Curta:

- link da PR (ou URL do formulário, ou "simulação" em `--dry-run`);
- veredito do code review: em quantas rodadas aprovou, o que foi corrigido e o que foi ignorado (com motivo);
- risco e os ⚠️ de `Pontos de atenção`;
- o **diagrama do fluxo** do subagente 3, no próprio chat, em bloco de código (como está no comentário) — o usuário vê o impacto sem abrir a PR; mostre também em `--dry-run`;
- título e descrição usados, para conferência;
- o que ficou pendente com o usuário (mudanças não commitadas fora da PR, comentário do diagrama que ele precisa colar etc.).
