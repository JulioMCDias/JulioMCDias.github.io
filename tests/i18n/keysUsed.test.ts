import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import en from '../../src/i18n/locales/en/common.json'
import ptBR from '../../src/i18n/locales/pt-BR/common.json'

function listSourceFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const fullPath = join(directory, entry)
    if (statSync(fullPath).isDirectory()) {
      return listSourceFiles(fullPath)
    }
    return /\.(ts|tsx)$/.test(entry) ? [fullPath] : []
  })
}

describe('chaves de tradução usadas no código', () => {
  it('existem em pt-BR e en', () => {
    const sourceFiles = listSourceFiles(join(process.cwd(), 'src'))
    const usedKeys = new Set<string>()
    const pattern = /\bt\(\s*['"]([^'"]+)['"]\s*\)/g

    for (const file of sourceFiles) {
      const content = readFileSync(file, 'utf8')
      for (const match of content.matchAll(pattern)) {
        usedKeys.add(match[1])
      }
    }

    const ptKeys = new Set(Object.keys(ptBR))
    const enKeys = new Set(Object.keys(en))

    for (const key of usedKeys) {
      expect(ptKeys.has(key), `chave ausente em pt-BR: ${key}`).toBe(true)
      expect(enKeys.has(key), `chave ausente em en: ${key}`).toBe(true)
    }
  })
})
