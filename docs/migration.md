# Migração do visual aprovado

Base desta continuidade: `main` após o merge do PR #50 (`5aac495977e9a06acc6bb8569ee52d25a57af20c`).

## Homepage completa

A migração deixa de ser limitada à primeira dobra e passa a aplicar a experiência aprovada à homepage inteira, reutilizando a prévia `Cout Solutions | Presença que se sente` como fonte visual e de conteúdo.

- Abertura com portal, iluminação, textos laterais e movimento controlado.
- Soluções com quatro frentes: Estratégia, Experiências Web, Tecnologia e Automação e Performance.
- Cases com estudo conceitual claramente identificado e links para os cases documentados existentes.
- Sobre com composição da Terra, conexões animadas e acesso discreto à apresentação institucional.
- Insights com links para conteúdos já existentes.
- Contato e rodapé integrados ao novo visual.
- Navegação desktop/mobile e controle de movimento próprios da experiência aprovada.
- Cor institucional `#FD3661` e componente oficial de logotipo preservados.

As rotas internas, páginas, arquivos de SEO, integrações, logos de clientes e demais conteúdos do projeto permanecem no repositório. Os hashes legados `#home`, `#services`, `#about` e `#content` continuam resolvendo para os capítulos equivalentes da nova homepage.

## Contato e atribuição

Os CTAs continuam abrindo o formulário global existente em `#contact`. A query da visita é preservada, incluindo parâmetros UTM. O formulário continua enviando para `/api/contact` e mantém nome, telefone, e-mail, interesse, mensagem, consentimento, honeypot, tempo mínimo e metadados de origem/campanha.

A API aceita consentimento somente como booleano `true` e só retorna sucesso para uma submissão legítima após o transporte SMTP resolver com pelo menos um destinatário aceito. Destinatário, remetente e reply-to continuam definidos pela configuração existente.

## Validação de e-mail

`npm run test:contact` possui cobertura com transporte SMTP substituído/simulado para sucesso, espera da entrega, destinatário rejeitado, erro de transporte, campos obrigatórios, consentimento, antispam, configuração ausente e TLS.

Esses testes **não enviam e-mails reais e não comprovam recebimento na caixa real**. A configuração SMTP do ambiente publicado e o recebimento efetivo ainda precisam ser validados em um envio real autorizado. Nenhuma credencial deve ser adicionada ao Git.

## Publicação

Esta continuidade deve permanecer na branch de migração até revisão. Não publicar ou promover automaticamente a nova homepage para produção.
