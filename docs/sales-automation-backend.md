# Automação Comercial: Backend, D1 e Telegram

## Objetivo

Criar uma base segura para o atendimento comercial da Cout Solutions, saindo gradualmente do armazenamento local do navegador para uma arquitetura com backend, banco de dados e alertas operacionais.

Nesta fase, o React e o CRM atual continuam funcionando com `localStorage`. O Worker é criado de forma isolada para validação antes da conexão com o front-end.

## Arquitetura proposta

```text
Site / Chat React
↓
Cloudflare Worker
↓
Cloudflare D1
↓
Telegram Bot opcional
↓
Painel de Atendimento
↓
Cout CRM
```

## Stack

- Cloudflare Workers para API/backend.
- Cloudflare D1 para banco SQL serverless.
- Telegram Bot API para alertas comerciais.
- React atual para site, chat, painel e CRM.

## Regras de segurança

- Nenhum token do Telegram no front-end.
- Nenhum token da Cloudflare no código.
- Nenhum segredo versionado no Git.
- O React não acessa o D1 diretamente.
- O D1 é acessado apenas pelo Worker via binding.
- Rotas administrativas devem exigir token no backend.
- O Telegram é opcional: se não estiver configurado, o fluxo principal continua funcionando.

## Configuração real no Cloudflare

### 1. Criar banco D1

No painel da Cloudflare, crie um banco D1 com o nome:

```text
cout-sales-db
```

Também é possível criar via Wrangler:

```bash
npx wrangler d1 create cout-sales-db
```

### 2. Configurar `wrangler.toml`

O Worker usa o binding:

```toml
[[d1_databases]]
binding = "D1_DATABASE"
database_name = "cout-sales-db"
database_id = "df53f1d7-c8a1-4f7b-98a6-cc40def556d3"
```

Importante: não trocar `binding = "D1_DATABASE"`, porque o código acessa o banco por `env.D1_DATABASE`.

### 3. Aplicar migration local

```bash
cd workers/sales-api
npx wrangler d1 migrations apply cout-sales-db --local
```

### 4. Aplicar migration remota

```bash
cd workers/sales-api
npx wrangler d1 migrations apply cout-sales-db --remote
```

Em ambiente não interativo, o Wrangler pode exigir `CLOUDFLARE_API_TOKEN`. Esse token deve ser configurado fora do repositório, nunca em arquivo versionado.

### 5. Rodar Worker local

```bash
cd workers/sales-api
npx wrangler dev
```

## Secrets do Telegram

Configurar apenas no Cloudflare/ambiente do Worker:

```bash
cd workers/sales-api
npx wrangler secret put SALES_ADMIN_TOKEN
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET
```

Sem esses secrets, os endpoints continuam funcionando e retornam:

```json
{
  "telegram": {
    "attempted": false,
    "sent": false
  }
}
```

## Telegram real com botoes operacionais

O Worker envia alerta real ao Telegram quando `TELEGRAM_BOT_TOKEN` e `TELEGRAM_CHAT_ID` existem no ambiente. Esses valores devem ser configurados como secrets do Wrangler e nunca devem ser salvos no repositorio.

Comandos de configuracao:

```bash
cd workers/sales-api
npx wrangler secret put SALES_ADMIN_TOKEN
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET
```

O alerta e enviado pela Telegram Bot API em `sendMessage`, sem `parse_mode` nesta fase. A mensagem contem origem, interesse, contato, mensagem inicial e `Conversation ID`.

Os botoes inline usam o `conversationId` real:

- `assume:<conversationId>`: assume atendimento, muda status para `human_active` e registra auditoria com `actor = telegram`.
- `finish:<conversationId>`: encerra atendimento, cria card CRM se ainda nao existir e registra auditoria com `actor = telegram`.
- `details:<conversationId>`: registra auditoria de consulta. O webhook nao expoe lead completo nesta fase.

Endpoint do webhook:

```text
POST /api/sales/telegram/webhook
```

Se `TELEGRAM_WEBHOOK_SECRET` estiver configurado, o webhook exige:

```text
X-Telegram-Webhook-Secret: <valor_configurado_no_Cloudflare>
```

Sem esse header, ou com valor incorreto, o Worker retorna `401`. Se o secret nao estiver configurado, o endpoint aceita a chamada, mas isso nao e ideal para producao.

Exemplo de formato para configurar o webhook no Telegram, sem salvar tokens no repositorio:

```bash
curl -X POST "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://<worker-url>/api/sales/telegram/webhook",
    "secret_token": "<TELEGRAM_WEBHOOK_SECRET>"
  }'
```

Falhas do Telegram nao derrubam os endpoints principais. Sem secrets, o Worker retorna `attempted: false` e `sent: false`. Com erro na API do Telegram, retorna `attempted: true` e `sent: false`.

O React ainda nao esta conectado ao backend nesta etapa.

## Endpoints públicos implementados

### `POST /api/sales/conversations/start`

Cria uma conversa comercial, registra lead opcional, registra mensagem inicial opcional e tenta enviar alerta Telegram somente se os secrets existirem.

Payload exemplo:

```json
{
  "visitorId": "visitor-test-001",
  "source": "site",
  "pageUrl": "http://localhost:3000/",
  "initialMessage": "Quero um site",
  "lead": {
    "name": "Cliente Teste",
    "whatsapp": "17999999999",
    "email": "cliente@teste.com",
    "interest": "Site ou landing page"
  }
}
```

Resposta esperada:

```json
{
  "ok": true,
  "conversationId": "sales_conv_...",
  "leadId": "sales_lead_...",
  "status": "bot_active",
  "telegram": {
    "attempted": false,
    "sent": false
  }
}
```

### `POST /api/sales/conversations/message`

Registra nova mensagem em uma conversa existente.

Payload exemplo:

```json
{
  "conversationId": "sales_conv_...",
  "sender": "lead",
  "message": "Ainda não sei quando quero começar",
  "metadata": {}
}
```

Resposta esperada:

```json
{
  "ok": true,
  "messageId": "sales_msg_...",
  "conversationId": "sales_conv_...",
  "telegram": {
    "attempted": false,
    "sent": false
  }
}
```

## Testes com curl

### START

```bash
curl -X POST http://localhost:8787/api/sales/conversations/start \
  -H "Content-Type: application/json" \
  -d '{
    "visitorId": "visitor-test-001",
    "source": "site",
    "pageUrl": "http://localhost:3000/",
    "initialMessage": "Quero um site",
    "lead": {
      "name": "Cliente Teste",
      "whatsapp": "17999999999",
      "email": "cliente@teste.com",
      "interest": "Site ou landing page"
    }
  }'
```

### MESSAGE

```bash
curl -X POST http://localhost:8787/api/sales/conversations/message \
  -H "Content-Type: application/json" \
  -d '{
    "conversationId": "COLE_AQUI_O_ID_RETORNADO",
    "sender": "lead",
    "message": "Ainda não sei quando quero começar"
  }'
```

### Validação

```bash
curl -X POST http://localhost:8787/api/sales/conversations/start \
  -H "Content-Type: application/json" \
  -d '{}'
```

Resposta esperada:

```json
{
  "ok": false,
  "error": "visitorId é obrigatório"
}
```

## Tabelas D1

- `sales_conversations`
- `sales_messages`
- `sales_leads`
- `sales_crm_cards`
- `sales_audit_logs`

## Plano de migração do front-end

1. Validar Worker com D1 local.
2. Aplicar migration remota no Cloudflare.
3. Validar Worker com D1 real.
4. Configurar Telegram opcional.
5. Criar cliente de API no React.
6. Conectar `SalesChat` ao backend com fallback em `localStorage`.
7. Depois conectar CRM e painel administrativo.

## Não fazer nesta fase

- Não remover `localStorage` do CRM atual.
- Não conectar React antes do D1 remoto estar validado.
- Não criar dependência de Telegram para o fluxo principal.
- Não usar n8n.
- Não usar Gemini.

## Status operacional validado em 2026-06-26

- `git pull` retornou `Already up to date`.
- O Worker esta configurado com `binding = "D1_DATABASE"` e acessa o banco por `env.D1_DATABASE`.
- As migrations locais `0001_sales_schema.sql` e `0002_sales_crm_pipeline.sql` foram aplicadas com sucesso no D1 local.
- A migration remota foi tentada com `npx wrangler d1 migrations apply cout-sales-db --remote`, mas o Wrangler bloqueou por falta de `CLOUDFLARE_API_TOKEN` em ambiente nao interativo.
- Nenhum token real foi salvo no repositorio.
- O Worker local foi validado em `http://127.0.0.1:8787`.
- `POST /api/sales/conversations/start` cria conversa, lead e mensagem inicial.
- `POST /api/sales/conversations/message` cria novas mensagens enquanto a conversa nao esta encerrada.
- Conversas com `status = "finished"` rejeitam novas mensagens com `409` e retornam `status: "finished"`.
- Endpoints administrativos retornam `401` sem `Authorization: Bearer ...`.
- `POST /api/sales/conversations/:id/assume` muda conversas abertas para `human_active`.
- Conversas encerradas nao podem ser reassumidas; o endpoint retorna `409`.
- `POST /api/sales/conversations/:id/finish` encerra a conversa e cria card no CRM.
- `GET /api/sales/conversations/:id` retorna conversa, lead, mensagens e `auditLogs`.
- `GET /api/sales/crm/cards` e `GET /api/sales/crm/kanban` retornam cards e colunas do kanban.
- `PATCH /api/sales/crm/cards/:id/stage` move cards entre etapas.
- Ao mover para `ganho`, `wonAt` e preenchido e `lostReason` e limpo.
- Ao mover para `perdido`, `lostReason` e preenchido e `wonAt` e limpo.
- O webhook fake do Telegram em `POST /api/sales/telegram/webhook` processou callback `assume:*` localmente com secret de teste via `--var`.

## Producao Cloudflare

Para concluir a configuracao real, exporte `CLOUDFLARE_API_TOKEN` apenas no ambiente da maquina ou do CI, nunca no repositorio:

```bash
cd workers/sales-api
npx wrangler d1 migrations apply cout-sales-db --remote
npx wrangler secret put SALES_ADMIN_TOKEN
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET
npx wrangler deploy
```

Depois do deploy, salve a URL publica do Worker e teste `START`, `MESSAGE`, endpoints administrativos e webhook real do Telegram antes de conectar o React.

## Deploy via GitHub Actions

O deploy real do Worker deve ser feito pelo GitHub Web usando o workflow manual `Deploy Sales Worker`.

Secrets necessarios em **Settings > Secrets and variables > Actions**:

- `CLOUDFLARE_API_TOKEN`
- `SALES_ADMIN_TOKEN`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `TELEGRAM_WEBHOOK_SECRET`

Nenhum desses valores deve ser colocado no codigo, em `.env`, em `wrangler.toml`, na documentacao ou no React.

Para rodar pelo GitHub Web:

1. Abra a aba **Actions** do repositorio.
2. Selecione **Deploy Sales Worker**.
3. Clique em **Run workflow**.
4. Na primeira execucao, deixe `worker_url` vazio, `run_public_tests` desativado e `configure_telegram_webhook` desativado.
5. Aguarde o workflow aplicar as migrations remotas, configurar os secrets do Worker e publicar o Worker.
6. Copie a URL publica do Worker pelos logs do deploy ou pelo painel da Cloudflare.
7. Rode o workflow novamente com `worker_url` preenchida.
8. Ative `run_public_tests` para testar o endpoint publico `START` e a protecao administrativa.
9. Ative `configure_telegram_webhook` para apontar o webhook real do Telegram para `${worker_url}/api/sales/telegram/webhook`.

O workflow roda `npm run build` e `npm run lint` antes de aplicar migrations e publicar. Ele valida que todos os secrets obrigatorios existem, sem imprimir os valores. Os smoke tests publicos registram apenas o status e campos seguros da resposta.

O React continua desconectado do backend ate que a URL publica do Worker esteja validada. O fallback em `localStorage` deve permanecer ativo.

## React e fallback localStorage

O React deve usar `VITE_SALES_API_URL` somente depois que o Worker publicado estiver validado:

```text
VITE_SALES_API_URL=https://URL_DO_WORKER
```

Enquanto `VITE_SALES_API_URL` nao existir, ou se o backend falhar, o chat deve continuar usando o fallback atual em `localStorage`.

Regras para a conexao do front-end:

- Nao expor `SALES_ADMIN_TOKEN` no React.
- Nao expor tokens do Telegram no React.
- Nao chamar endpoints administrativos na Home.
- Chamar o backend publico apenas apos interacao do usuario.
- Se o backend retornar `status: "finished"`, mostrar mensagem de atendimento encerrado e permitir iniciar novo atendimento.
