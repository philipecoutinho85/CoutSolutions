# Migração gradual do visual aprovado

Base: `main` em `ac5ea7f4437ede9fbed316617ab8999b8f6afbce`.

## Etapa 1 — abertura e contato

- Portal aprovado em componente React, imagem WebP local, textos laterais e iluminação ambiente. Rolagem normal, sem aproximação ou seção fixada.
- Cabeçalho da homepage com o símbolo oficial. Páginas internas, rotas, seções seguintes, logos de clientes e metadados SEO preservados.
- A abertura estática é renderizada pelos mesmos componentes para evitar conteúdo divergente antes de carregar o JavaScript.
- CTA abre o formulário existente em `#contact`, preservando a consulta da URL. O formulário continua enviando para `/api/contact` e conserva a captura de origem/campanha.
- Mensagem obrigatória declarada no próprio formulário. Consentimento aceito somente como booleano `true` na API.

## Validação da automação

`npm run test:contact` exercita a API real com o transporte SMTP substituído localmente: sucesso, espera da entrega, destinatário rejeitado, erro de transporte, campos obrigatórios, consentimento, antispam, configuração ausente e TLS.

Esses testes não enviam e-mails e não comprovam entrega na caixa real. A automação atual é envio de e-mail via Nodemailer; não há integração nova com CRM ou webhook nesta etapa.

Para validar o ambiente de publicação, conferir as variáveis no projeto Vercel correspondente, sem gravar seus valores no Git:

| Variável | Uso |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT` | Servidor e porta (587 padrão; 465 usa TLS direto) |
| `SMTP_USER`, `SMTP_PASS` | Autenticação do servidor |
| `CONTACT_FROM_EMAIL` | Remetente; usa `SMTP_USER` quando ausente |
| `CONTACT_TO_EMAIL` | Destinatário; mantém o fallback existente `coutsolutions@gmail.com` |

Após disponibilizar uma versão de teste com SMTP configurado, um envio real autorizado deve confirmar: resposta HTTP 200, recebimento no destinatário correto, reply-to do contato e origem/campanha no e-mail. Confirmar também o estado de erro quando o transporte falha. Não promover a migração completa com essa entrega real pendente.

## Próximas etapas

1. Migrar Soluções e Vamos conversar do protótipo aprovado, reutilizando o mesmo fluxo de contato.
2. Migrar Sobre com o planeta e as conexões sequenciais aprovadas; depois os cases e demais trechos aprovados.
3. Revisar a página completa, navegação, mobile, SEO e entrega real do formulário antes da publicação final.

Cada etapa deve ter diff e validação próprios. A branch desta etapa não altera `main` nem publica produção.
