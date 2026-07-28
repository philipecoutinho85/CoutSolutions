# Visibilidade da página de autor

A rota `/autor/philipe-coutinho` permanece disponível somente para acesso direto.

Proteções aplicadas:

- removida do sitemap;
- removida do `llms.txt`;
- removida dos links internos e da navegação;
- `meta robots` com `noindex, nofollow, noarchive, nosnippet, noimageindex`;
- cabeçalho HTTP `X-Robots-Tag` equivalente;
- sem JSON-LD próprio na página.

A identificação de Philipe Coutinho como fundador permanece como entidade interna no schema da página inicial, sob o identificador `https://www.coutsolutions.com.br/#philipe-coutinho`, sem depender da rota oculta.
