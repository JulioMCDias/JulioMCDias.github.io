import { describe, expect, it } from 'vitest'
import { isTestFile, testsInsideSrc } from '../rules.mjs'

describe('regras do repositório', () => {
  it('reconhece arquivos de teste do front, de API e de pipeline', () => {
    expect(isTestFile('tests/App.test.tsx')).toBe(true)
    expect(isTestFile('src/foo.spec.ts')).toBe(true)
    expect(isTestFile('pipeline/test_rules.py')).toBe(true)
    expect(isTestFile('src/App.tsx')).toBe(false)
  })

  it('reprova teste dentro de src/', () => {
    const files = [
      'src/App.tsx',
      'src/App.test.tsx',
      'tests/App.test.tsx',
      'src/pages/Home/test_home.py',
    ]

    expect(testsInsideSrc(files)).toEqual([
      'src/App.test.tsx',
      'src/pages/Home/test_home.py',
    ])
  })

  it('aceita testes fora de src/', () => {
    const files = ['tests/App.test.tsx', 'tools/repo-checks/tests/rules.test.mjs']

    expect(testsInsideSrc(files)).toEqual([])
  })
})
