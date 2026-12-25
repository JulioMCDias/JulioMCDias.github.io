#!/usr/bin/env bash
# Coleta, uma única vez, o contexto da mudança que os subagentes da skill create-pr leem.
# Uso: collect_context.sh <repo> <base-ref> <dir-saida>
# Exemplo: collect_context.sh /workspaces/app origin/master /tmp/pr-ctx
set -euo pipefail

REPO="${1:?informe o repositório}"
BASE="${2:?informe a ref base (ex.: origin/master)}"
OUT="${3:?informe o diretório de saída}"

mkdir -p "$OUT"
cd "$REPO"

git log --no-merges --format='%h %s%n%b' "$BASE"..HEAD > "$OUT/commits.txt"
git diff --stat "$BASE"...HEAD > "$OUT/stat.txt"
git diff --name-status "$BASE"...HEAD > "$OUT/files.txt"
git diff "$BASE"...HEAD > "$OUT/diff.patch"
git log --no-merges --format=%s -50 "$BASE" > "$OUT/base-log.txt"

# Manifestos de dependências alterados (insumo do subagente de ferramentas)
: > "$OUT/manifests.patch"
for f in package.json yarn.lock package-lock.json pnpm-lock.yaml requirements*.txt pyproject.toml go.mod Cargo.toml; do
  git diff "$BASE"...HEAD -- "$f" 2>/dev/null | grep -v '^index ' >> "$OUT/manifests.patch" || true
done

# Candidatos a ferramenta nova: manifesto alterado, ou arquivo adicionado em pastas/configs de
# ferramenta. Vazio = o fluxo principal pula o subagente de ferramentas.
: > "$OUT/tools-candidates.txt"
[ -s "$OUT/manifests.patch" ] && echo "manifesto alterado" >> "$OUT/tools-candidates.txt"
grep -E '^A[[:space:]]' "$OUT/files.txt" | cut -f2 \
  | grep -E '^(scripts|tools|bin|monitoring|\.github|\.azuredevops)/|(^|/)(Dockerfile|docker-compose[^/]*\.ya?ml|azure-pipelines[^/]*\.ya?ml|\.gitlab-ci\.yml)$|(^|/)[^/]*\.config\.[cm]?[jt]s$|(^|/)\.[^/]*rc(\.[a-z]+)?$' \
  >> "$OUT/tools-candidates.txt" || true

# Casos de teste removidos ou renomeados (linhas '-' com it/test/describe em arquivos de teste)
git diff -U0 "$BASE"...HEAD -- '*.test.*' '*.spec.*' '**/__tests__/**' '*_test.*' \
  | awk '/^\+\+\+ /{file=substr($0,7)} /^--- /{if($2!="/dev/null")file=substr($0,7)}
         /^-[[:space:]]*(it|test|describe)(\.(only|skip|each|todo))?[[:space:]]*\(/{print file ": " substr($0,2)}' \
  > "$OUT/removed-tests.txt" || true
git diff -U0 "$BASE"...HEAD -- '*.test.*' '*.spec.*' '**/__tests__/**' '*_test.*' \
  | awk '/^\+\+\+ /{file=substr($0,7)}
         /^\+[[:space:]]*(it|test|describe)(\.(only|skip|each|todo))?[[:space:]]*\(/{print file ": " substr($0,2)}' \
  > "$OUT/added-tests.txt" || true

echo "commits:        $(grep -c '^[0-9a-f]\{7,\} ' "$OUT/commits.txt" || true)"
echo "arquivos:       $(wc -l < "$OUT/files.txt")"
echo "testes -/+:     $(wc -l < "$OUT/removed-tests.txt") / $(wc -l < "$OUT/added-tests.txt")"
echo "manifestos:     $( [ -s "$OUT/manifests.patch" ] && echo alterados || echo sem alteração)"
echo "ferramentas:    $( [ -s "$OUT/tools-candidates.txt" ] && echo "candidatas ($(wc -l < "$OUT/tools-candidates.txt"))" || echo "nenhuma candidata — pular subagente 1")"
echo "saída:          $OUT"
