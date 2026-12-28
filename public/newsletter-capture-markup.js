const FORM_ID = 'cout-newsletter-capture';
// Shared verbatim markup: build-time HTML and existing newsletter runtime.
  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

export function newsletterMarkup(title, sourcePath) {
  return `
      <div style="display:grid;gap:22px;grid-template-columns:1fr">
        <div>
          <p style="margin:0 0 10px;color:#ff6685;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase">Conteúdo estratégico</p>
          <h2 id="${FORM_ID}-title" style="margin:0;color:#fff;font-size:clamp(24px,4vw,32px);line-height:1.12;font-weight:900;letter-spacing:-.04em">Receba análises e checklists para transformar leads em oportunidades reais.</h2>
          <p style="margin:14px 0 0;color:#cbd5e1;font-size:16px;line-height:1.65">Entre na lista da Cout Solutions para receber conteúdos práticos sobre geração, qualificação, conversão e mensuração de leads.</p>
        </div>
        <form data-newsletter-form style="display:grid;gap:12px" novalidate>
          <input name="name" type="text" autocomplete="name" placeholder="Seu nome" required style="width:100%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;border-radius:14px;padding:14px 16px;font:inherit;outline:none" />
          <input name="email" type="email" autocomplete="email" placeholder="Seu melhor e-mail" required style="width:100%;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:#fff;border-radius:14px;padding:14px 16px;font:inherit;outline:none" />
          <label style="display:flex;gap:10px;align-items:flex-start;color:#cbd5e1;font-size:13px;line-height:1.5">
            <input name="consent" type="checkbox" required style="margin-top:3px;accent-color:#fd3661" />
            <span>Li e autorizo, nos termos da LGPD, que a Cout Solutions utilize meu nome e e-mail para enviar conteúdos, análises e comunicações sobre marketing, tecnologia, leads e conversão. Posso solicitar descadastro a qualquer momento.</span>
          </label>
          <p style="margin:-2px 0 0;color:#94a3b8;font-size:12px;line-height:1.55">Coletamos apenas nome e e-mail para envio de conteúdo e relacionamento. Para mais detalhes, consulte a <a href="/privacy" style="color:#ff6685;text-decoration:underline;text-underline-offset:3px">Política de Privacidade</a>.</p>
          <input type="hidden" name="articleTitle" value="${escapeHtml(title)}" />
          <input type="hidden" name="sourcePath" value="${escapeHtml(sourcePath)}" />
          <button type="submit" style="border:0;border-radius:14px;background:#fd3661;color:#fff;padding:15px 18px;font:inherit;font-weight:900;cursor:pointer;transition:filter .2s ease">Entrar na lista</button>
          <p data-newsletter-status role="status" aria-live="polite" style="min-height:20px;margin:0;color:#cbd5e1;font-size:13px;line-height:1.45"></p>
        </form>
      </div>
    `;
}
