# ADR 0009 · Política de privacidade dos dois aplicativos

## Contexto

A Etapa 6 precisa atualizar a política de privacidade do site antigo no Google Sites, que citava apenas o antigo Jogo da Velha 3D, estava datada de 2019 e não mencionava consentimento nem a LGPD. Os dois apps usam Google Play Services, AdMob e Firebase Analytics, e o site estático guarda apenas a preferência de idioma no navegador.

## Decisão

- Manter uma política única em pt-BR e en, no dicionário do site, cobrindo Tic Tac Toe 3D e Lamps.
- Citar Google Play Services, AdMob e Firebase Analytics com links para as políticas oficiais em `THIRD_PARTY_PRIVACY_URLS`.
- Explicar consentimento para anúncios personalizados e analytics, dados de log, cookies, provedores de serviço, segurança, links externos, privacidade de crianças e alterações da política.
- Incluir seção de direitos da LGPD (Lei nº 13.709/2018), informar o controlador JLMCDeveloper e mencionar a possibilidade de transferência internacional de dados pelos serviços do Google.
- Declarar que o site não coleta dados pessoais e usa armazenamento local apenas para a preferência de idioma.
- Usar o e-mail `juliomarquesdeveloper@gmail.com` como contato, centralizado em `CONTACT_EMAIL`, e a data de atualização de 26/12/2026 nos dicionários.

## Alternativas

- Manter o texto atual sem adaptação: descartado por citar só um app e omitir LGPD e consentimento.
- Copiar o texto do Google Sites sem revisar os serviços atuais: descartado para manter o conteúdo alinhado ao site e aos apps.
- Usar formulário de contato: descartado pelo dono, que escolheu o e-mail direto.

## Consequências

- A política precisa ser revisada quando os apps mudarem de SDKs, serviços ou canais de contato.
- A página de contato da Etapa 7 deve reutilizar `CONTACT_EMAIL`.
- A data de atualização fica nos dicionários e deve mudar junto com o texto em cada alteração.
