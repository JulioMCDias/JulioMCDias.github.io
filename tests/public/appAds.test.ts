import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const APP_ADS_PATH = join(process.cwd(), 'public', 'app-ads.txt')
const GOOGLE_ADMOB_LINE = /^google\.com,\s*pub-\d{16},\s*DIRECT,\s*f08c47fec0942fa0$/

describe('app-ads.txt', () => {
  it('está em public/ com a linha do Google AdMob', () => {
    const lines = readFileSync(APP_ADS_PATH, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)

    expect(lines.some((line) => GOOGLE_ADMOB_LINE.test(line))).toBe(true)
  })
})
