# ADR 0010 · Contato por e-mail direto

## Contexto

A Etapa 7 precisa de uma página de contato nos dois idiomas. O site antigo usava um Google Forms, mas o site novo é estático e não tem backend. O dono já havia escolhido `juliomarquesdeveloper@gmail.com` como e-mail de contato na política de privacidade.

## Decisão

- Usar um link `mailto:` direto para `juliomarquesdeveloper@gmail.com`, reutilizando a constante `CONTACT_EMAIL` já usada na política de privacidade.
- Exibir o endereço em destaque na página de contato, com uma observação de que o site não usa formulário e que o aplicativo de e-mail do dispositivo será aberto.
- Não adicionar formulário, serviço externo nem proteção contra spam, já que não há envio pelo site.

## Alternativas

- Manter o Google Forms atual: descartado para não depender de serviço externo e reduzir coleta de dados.
- Usar formulário sem backend (Formspree/EmailJS): descartado pelo dono, que preferiu o e-mail direto.
- Formulário próprio com backend: descartado por contrariar o site estático e exigir manutenção.

## Consequências

- A página de contato não coleta nem armazena dados.
- O endereço de contato fica centralizado em `CONTACT_EMAIL`, mudando de uma vez na página de contato e na política de privacidade.
