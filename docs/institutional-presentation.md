# Apresentação institucional isolada

Implementação baseada no HTML institucional v9 aprovado, mantendo seus parágrafos e títulos em português e inglês. Entrega para revisão, sem merge em main nem publicação em produção.

A homepage original da Cout Solutions não foi substituída.

## Rota e entrada

- Rota: `/apresentacao-institucional`, documento independente em `public/apresentacao-institucional/index.html`.
- Entrada: CTA já existente na seção Sobre, com “Apresentação institucional / Conheça a Cout Solutions”. Seu conteúdo e sua posição foram preservados; o botão passou a ser um link.
- Retorno: “Voltar ao site” e Escape. A entrada registra posição e restaura foco e scroll ao retornar, quando o navegador permite. Acesso direto retorna a `/#sobre`.
- CSS, cenas, listeners e renderização da apresentação pertencem ao documento separado. A homepage não importa seus módulos de animação ou texturas.

## Arquivos modificados

| Arquivo | Alteração |
| --- | --- |
| `src/content/astra-home/part04.js` | Link no CTA institucional existente |
| `src/lib/astraHomeRuntime.js` | Inicialização e limpeza do registro de retorno |
| `vercel.json` | Rewrite exclusivo da nova rota |
| `vite.config.ts` | Resolução da rota no desenvolvimento e host da revisão |

## Arquivos novos

- `public/apresentacao-institucional/index.html`: documento derivado do HTML aprovado.
- `public/apresentacao-institucional/experience.css`: composição e movimento isolados.
- `public/apresentacao-institucional/experience.js`: navegação, idioma, perguntas e pausa.
- `public/apresentacao-institucional/earthGlobe.js` e `earthGeometry.js`: renderer existente isolado, com conexões partindo do Brasil e limites de resolução.
- `src/lib/institutionalEntry.js`: registro e restauração da entrada.
- `tests/institutional.test.mjs` e `tests/fixtures/institutional-copy.json`: preservação da narrativa e comportamento de retorno.
- `scripts/export-institutional.mjs`: exportação de HTML único com assets incorporados.
- Este relatório.

## Assets e identidade

Reutilizados `public/logo.svg`, `portal-coutsolutions.webp`, `case-automotive-original.png`, `earth-fallback.webp` e as texturas diurna, noturna e de nuvens já usadas pelo globo do site. Nenhum logotipo foi redesenhado. Cor principal #FD3661; stack Apple nativa, Inter, system-ui, sans-serif. Não há download adicional de fontes.

O HTML portátil incorpora sete assets e o código necessário. A versão para hospedagem mantém arquivos separados e carregamento dinâmico do módulo WebGL ao chegar ao último ambiente. Imagens secundárias usam lazy loading.

## Direção de arte e animação

Oito ambientes preservam a narrativa: abertura centralizada com portal, fragmentação em planos, origem com 2015, caminho das seis etapas, perguntas interativas, galeria dos três cases, marketing e tecnologia convergindo e encerramento global. Automotive permanece identificado como estudo conceitual autoral. Os outros cases mantêm o caráter real anonimizado, sem métricas acrescentadas.

Transições de perspectiva e profundidade duram aproximadamente 850 a 1000 ms. Parallax depende de ponteiro preciso. Partículas discretas, luz e elementos conectados sustentam cada ambiente. As duas frases finais permanecem em linhas distintas. As conexões do globo representam mercados, sem escritórios inventados.

## Mobile e acessibilidade

Composição específica abaixo de 1000 e 600 px, galeria empilhada, texto com rolagem interna quando necessário e controles persistentes. Partículas reduzidas de 34 para 12; DPR limitado a 1,25 no mobile e 1,5 no desktop. Swipe horizontal avança; rolagem vertical permite ler conteúdo longo.

Navegação por teclado, foco visível, cenas inativas com inert e aria-hidden, botões de idioma, anterior/próximo e pausa. Prefers-reduced-motion remove movimento. Renderização pausa com aba oculta, saída da página, pausa manual ou cena WebGL inativa. Sem WebGL, a imagem da Terra permanece visível.

## Validação

| Verificação | Resultado |
| --- | --- |
| `npm run build` | Sucesso, exit 0, incluindo geração estática do site |
| `npm run lint` | Sucesso, exit 0; script existente executa TypeScript sem emissão |
| `node --import tsx --test tests/*.test.mjs` | 15 testes aprovados, zero falhas |
| Conteúdo aprovado | Todos os parágrafos e títulos da fixture preservados |
| Entrada e retorno no navegador | CTA abre documento independente; botão e Escape retornam ao site |
| Posição e foco | Escape restaurou scrollY 4154 e foco no CTA, iguais à posição de entrada |
| Contato existente | Formulário abre e fecha; testes SMTP usam simulação, sem envio real |
| Case automotivo existente | Conteúdo do case abre normalmente |
| Desktop, tablet e mobile | Abertura revisada em 1363, 768, 390 e 320 px; sem overflow horizontal nas larguras verificadas |
| Perguntas e PT/EN | Resposta interativa e alternância dos textos verificados |
| Movimento | Controle de pausa/resume verificado; suporte à preferência do sistema implementado |
| WebGL fallback | Imagem visível no navegador de revisão; renderização GPU não confirmada nesse ambiente |
| HTML portátil | Navegação para ambiente 2 funcional, sete imagens incorporadas carregadas, sem overflow horizontal |

Limites: revisão responsiva em viewports/iframes de navegador, sem teste em aparelhos físicos. Não foi feito envio real de contato. A renderização WebGL completa exige conferência em navegador com GPU disponível; o fallback foi conferido. Alguns rótulos compartilhados de perguntas e método já eram somente em português no HTML aprovado e foram preservados.

## Commit e publicação

Branch de entrega: `codex/institutional-isolated`. O commit que adiciona este documento é o commit final da implementação. Base de revisão: `dc7d6a6f133250462b115d5c22a3e0ac9fb62da6`, preservando também as atualizações recentes de cases, páginas internas e SEO. A lista de mudanças desta entrega deve conter apenas os quatro arquivos modificados e os dez arquivos novos descritos acima.

Nenhuma alteração de main, merge ou publicação em produção faz parte desta entrega. A rota e o CTA tornam-se públicos somente após uma publicação posterior da branch revisada.

Para gerar novamente a versão portátil: `node scripts/export-institutional.mjs /caminho/cout-solutions-institucional.html`.
