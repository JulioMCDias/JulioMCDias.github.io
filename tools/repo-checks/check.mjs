import { execFileSync } from 'node:child_process'
import { testsInsideSrc } from './rules.mjs'

function listRepoFiles() {
  const output = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard'],
    { encoding: 'utf8' },
  )

  return output.split('\n').filter(Boolean)
}

function main() {
  const files = listRepoFiles()
  const violations = testsInsideSrc(files)

  if (violations.length > 0) {
    console.error('Arquivo de teste encontrado dentro de src/:')
    for (const file of violations) {
      console.error(`  ${file}`)
    }
    console.error('Mova o teste para tests/, espelhando o caminho de src/.')
    process.exitCode = 1
    return
  }

  console.log('repo-checks: nenhuma violação encontrada')
}

main()
