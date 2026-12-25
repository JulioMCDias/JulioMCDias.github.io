import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

const TOKENS_FILE = 'src/theme/tokens.ts'
const COLOR_PATTERN = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/

function listVisualFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const fullPath = join(directory, entry)
    if (statSync(fullPath).isDirectory()) {
      return listVisualFiles(fullPath)
    }
    return /\.(ts|tsx|css|svg)$/.test(entry) ? [fullPath] : []
  })
}

describe('cores do design system', () => {
  it('não há cor solta fora de src/theme/tokens.ts', () => {
    const srcRoot = join(process.cwd(), 'src')
    const violations = listVisualFiles(srcRoot).flatMap((file) => {
      const relativePath = relative(process.cwd(), file)
      if (relativePath === TOKENS_FILE) {
        return []
      }

      const content = readFileSync(file, 'utf8')
      return COLOR_PATTERN.test(content) ? [relativePath] : []
    })

    expect(violations).toEqual([])
  })
})
