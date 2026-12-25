# ADR 0003 · Site bilíngue pt-BR e en com i18n próprio

## Contexto

O site atual está só em inglês. O dono decidiu em 25/12/2026 que o novo site deve atender português do Brasil e inglês, sem depender de biblioteca externa de i18n.

## Decisão

Implementar i18n próprio no repositório:

- Dicionários JSON em `src/i18n/locales/pt-BR/common.json` e `src/i18n/locales/en/common.json`, com as mesmas chaves.
- Contexto React em `src/i18n/` com o hook `useTranslation`, fornecendo `t`, `locale` e `setLocale`.
- Preferência de idioma persistida no navegador por chave definida em `src/constants.ts`.
- Um teste compara as chaves dos dois idiomas e outro confere que chaves usadas com `t('...')` existem.

## Alternativas

- `react-i18next`: maduro e com recursos extras, mas adiciona dependência e configuração que o site não precisa.
- Textos fixos em constantes TypeScript: simples, porém não prepara tradução e permite texto solto no JSX.

## Consequências

- Toda alteração de texto precisa ser feita nos dois dicionários.
- Texto visível fora do i18n é reprovado pelo lint e pelos testes.
- Recursos avançados como pluralização e interpolação ficam sob responsabilidade do código do projeto quando forem necessários.
