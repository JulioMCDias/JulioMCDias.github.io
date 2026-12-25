import { describe, expect, it } from 'vitest'
import en from '../../src/i18n/locales/en/common.json'
import ptBR from '../../src/i18n/locales/pt-BR/common.json'

describe('dicionários de tradução', () => {
  it('têm exatamente as mesmas chaves em pt-BR e en', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(ptBR).sort())
  })

  it('não têm textos vazios', () => {
    const allValues = [...Object.values(en), ...Object.values(ptBR)]

    for (const value of allValues) {
      expect(value.trim().length).toBeGreaterThan(0)
    }
  })
})
