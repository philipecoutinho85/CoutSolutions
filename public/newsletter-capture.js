(() => {
  const FORM_ID = 'cout-newsletter-capture';
  const INSERT_AFTER_ID = 'direct-answer-title';

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function isInsightArticle() {
    return window.location.pathname.startsWith('/insights/') && window.location.pathname !== '/insights/';
  }

  function getArticleTitle() {
    return document.querySelector('article h1')?.textContent?.trim() || 'Insight Cout Solutions';
  }

  function buildForm() {
    const title = getArticleTitle();
    const wrapper = document.createElement('section');
    wrapper.id = FORM_ID;
    wrapper.setAttribute('aria-labelledby', `${FORM_ID}-title`);
    wrapper.style.cssText = [
      'margin-top:32px',
      'border:1px solid rgba(253,54,97,.28)',
      'background:linear-gradient(135deg,#020617 0%,#0f172a 58%,#111827 100%)',
      'border-radius:24px',
      'padding:28px',
      'color:#fff',
      'box-shadow:0 24px 70px rgba(15,23,42,.16)'
    ].join(';');

    wrapper.innerHTML = `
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
          <input type="hidden" name="sourcePath" value="${escapeHtml(window.location.pathname)}" />
          <button type="submit" style="border:0;border-radius:14px;background:#fd3661;color:#fff;padding:15px 18px;font:inherit;font-weight:900;cursor:pointer;transition:filter .2s ease">Entrar na lista</button>
          <p data-newsletter-status role="status" aria-live="polite" style="min-height:20px;margin:0;color:#cbd5e1;font-size:13px;line-height:1.45"></p>
        </form>
      </div>
    `;

    const form = wrapper.querySelector('[data-newsletter-form]');
    const status = wrapper.querySelector('[data-newsletter-status]');
    const button = wrapper.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const payload = {
        name: formData.get('name') || '',
        email: formData.get('email') || '',
        articleTitle: formData.get('articleTitle') || getArticleTitle(),
        sourcePath: formData.get('sourcePath') || window.location.pathname,
        consent: formData.get('consent') === 'on'
      };

      if (!payload.name || !payload.email || !payload.consent) {
        status.textContent = 'Informe seu nome, e-mail e confirme o consentimento para continuar.';
        status.style.color = '#fecaca';
        return;
      }

      button.disabled = true;
      button.style.filter = 'grayscale(.25)';
      status.textContent = 'Enviando cadastro...';
      status.style.color = '#cbd5e1';

      try {
        const response = await fetch('/api/newsletter/subscribe', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await response.json().catch(() => ({}));

        if (!response.ok || !data.ok) {
          throw new Error(data.message || 'Não foi possível concluir o cadastro agora.');
        }

        form.reset();
        status.textContent = 'Cadastro realizado. Você entrou na lista de conteúdos da Cout Solutions.';
        status.style.color = '#bbf7d0';

        if (window.gtag) {
          window.gtag('event', 'newsletter_signup', {
            event_category: 'lead',
            event_label: window.location.pathname
          });
        }
      } catch (error) {
        status.textContent = error.message || 'Não foi possível concluir o cadastro agora.';
        status.style.color = '#fecaca';
      } finally {
        button.disabled = false;
        button.style.filter = 'none';
      }
    });

    return wrapper;
  }

  function findFallbackInsertionTarget(article) {
    const header = article.querySelector('header');
    if (header) return header;

    const h1 = article.querySelector('h1');
    if (!h1) return null;

    let target = h1;
    let current = h1.nextElementSibling;

    while (current) {
      const tagName = current.tagName.toLowerCase();
      if (tagName === 'p') target = current;
      if (tagName === 'div' || tagName === 'section') break;
      current = current.nextElementSibling;
    }

    return target;
  }

  function insertCapture() {
    if (!isInsightArticle() || document.getElementById(FORM_ID)) return;

    const article = document.querySelector('article');
    if (!article) return;

    const directAnswerTitle = document.getElementById(INSERT_AFTER_ID);
    const directAnswerSection = directAnswerTitle?.closest('section');
    const insertionTarget = directAnswerSection || findFallbackInsertionTarget(article);

    if (!insertionTarget) return;

    insertionTarget.insertAdjacentElement('afterend', buildForm());
  }

  function scheduleInsert() {
    window.setTimeout(insertCapture, 250);
    window.setTimeout(insertCapture, 900);
    window.setTimeout(insertCapture, 1800);
  }

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function pushStateProxy(...args) {
    const result = originalPushState.apply(this, args);
    scheduleInsert();
    return result;
  };

  history.replaceState = function replaceStateProxy(...args) {
    const result = originalReplaceState.apply(this, args);
    scheduleInsert();
    return result;
  };

  window.addEventListener('popstate', scheduleInsert);
  window.addEventListener('DOMContentLoaded', scheduleInsert);
  window.addEventListener('load', scheduleInsert);
  scheduleInsert();
})();
