# ADR 0001 · Site estático em React, Vite, TypeScript e styled-components

## Contexto

O repositório nasceu do template React + TypeScript + Vite já configurado com styled-components. O site precisa apenas divulgar dois games, publicar textos e um arquivo estático, sem lógica de servidor.

## Decisão

Manter a stack já presente no repositório: React 19, TypeScript, Vite 7 e styled-components 6. O site é uma aplicação estática, sem backend, banco ou autenticação.

## Alternativas

- Next.js: traria renderização no servidor e rotas de arquivo, mas adiciona complexidade e dependência de plataforma para um site pequeno.
- HTML/CSS puro: simples, porém o repositório já parte de React e a manutenção de traduções e componentes fica mais trabalhosa.

## Consequências

- O build gera arquivos estáticos em `dist/`, fáceis de publicar no GitHub Pages.
- O conteúdo depende de JavaScript no navegador, o que exige cuidado com SEO e metadados nas etapas seguintes.
